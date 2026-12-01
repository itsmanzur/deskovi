<?php
/**
 * Ticket bridge business logic.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Tickets;

defined( 'ABSPATH' ) || exit;

use Itsdesk\Admin\Capabilities;
use Itsdesk\Auth\GuestSession;
use Itsdesk\Diagnostics\ActivityLogger;
use Itsdesk\Orders\OrderActions;
use Itsdesk\Orders\OrderContext;

/**
 * Create / reply / status with ownership + idempotency.
 */
final class TicketService {

	private TicketRepository $repo;
	private ActivityLogger $logger;

	/**
	 * Constructor.
	 */
	public function __construct( ?TicketRepository $repo = null ) {
		$this->repo   = $repo ?? new TicketRepository();
		$this->logger = new ActivityLogger();
	}

	/**
	 * Message id body (after "msg_"): millisecond timestamp in fixed-width hex, then random
	 * hex. Same 36 characters as the UUID it replaces (the column is 40 wide), but ids sort
	 * in creation order, so two messages stored in the same second (created_at has second
	 * resolution) keep their order instead of being shuffled by a random tie-break.
	 */
	private static function new_message_id(): string {
		return sprintf( '%012x', (int) floor( microtime( true ) * 1000 ) ) . '-' . substr( wp_generate_uuid4(), 0, 23 );
	}

	/**
	 * List all (admin), paginated + filtered.
	 *
	 * @param array{page?: int, per_page?: int, search?: string, assignee?: string} $args
	 * @return array{items: array<int, array<string, mixed>>, total: int, page: int, per_page: int}
	 */
	public function list_all( array $args = array() ): array {
		$page     = max( 1, (int) ( $args['page'] ?? 1 ) );
		$per_page = min( 100, max( 1, (int) ( $args['per_page'] ?? 20 ) ) );
		$filters  = ListFilters::normalize( $args );

		$result = $this->repo->paginated(
			array(
				'page'     => $page,
				'per_page' => $per_page,
			) + $this->repo_filters( $filters )
		);

		$items = array_map( array( $this, 'add_agent_name' ), $result['items'] );

		/**
		 * Filters the tickets of one page of the admin list, so an add-on can add data to each (for example tags).
		 *
		 * @param array<int, array<string, mixed>> $items   Tickets of the page.
		 * @param array<string, mixed>             $filters The list filters.
		 */
		$items = (array) apply_filters( 'itsdesk_ticket_list_items', $items, $filters );

		return array(
			'items'    => $items,
			'total'    => $result['total'],
			'page'     => $page,
			'per_page' => $per_page,
		);
	}

	/**
	 * List for customer (WP user).
	 *
	 * @return array<int, array<string, mixed>>
	 */
	public function list_for_user( int $user_id ): array {
		$tickets = $this->repo->for_user( $user_id );
		return $this->sort_and_decorate( $tickets );
	}

	/**
	 * List for guest session email/order.
	 *
	 * @param array{email: string, order_id: int} $guest Guest session.
	 * @return array<int, array<string, mixed>>
	 */
	public function list_for_guest( array $guest ): array {
		$email    = (string) ( $guest['email'] ?? '' );
		$order_id = (int) ( $guest['order_id'] ?? 0 );
		$tickets  = $this->repo->for_guest_email( $email, $order_id > 0 ? $order_id : null );
		return $this->sort_and_decorate( $tickets );
	}

	/**
	 * Light ticket rows for reports (add-ons): created in [from, to), with the first visible agent reply time.
	 *
	 * @param string $from ISO 8601 UTC, inclusive.
	 * @param string $to   ISO 8601 UTC, exclusive.
	 * @return array<int, array<string, mixed>>
	 */
	public function report_rows( string $from, string $to ): array {
		return $this->repo->report_rows( $from, $to );
	}

	/**
	 * Light rows of open and pending tickets for reports (add-ons).
	 *
	 * @return array<int, array<string, mixed>>
	 */
	public function open_rows(): array {
		return $this->repo->open_rows();
	}

	/**
	 * Ids of tickets last updated before a date, in the given statuses (add-ons: data retention).
	 *
	 * @param string             $before   ISO 8601 UTC.
	 * @param array<int, string> $statuses Statuses.
	 * @param int                $limit    Max ids (cap 1,000).
	 * @return array<int, string>
	 */
	public function ids_older_than( string $before, array $statuses, int $limit = 100 ): array {
		return $this->repo->ids_older_than( $before, $statuses, $limit );
	}

	/**
	 * Tickets linked to a WooCommerce order (used by add-ons for order-event automation).
	 *
	 * @param int $order_id Order id.
	 * @return array<int, array<string, mixed>>
	 */
	public function list_for_order( int $order_id ): array {
		return $order_id > 0 ? $this->repo->for_order( $order_id ) : array();
	}

	/**
	 * Unread count for current customer context.
	 */
	public function unread_count_for_user( int $user_id ): int {
		$count = 0;
		foreach ( $this->list_for_user( $user_id ) as $ticket ) {
			if ( ! empty( $ticket['unread'] ) ) {
				++$count;
			}
		}
		return $count;
	}

	/**
	 * Unread count for guest.
	 *
	 * @param array{email: string, order_id: int} $guest Guest.
	 */
	public function unread_count_for_guest( array $guest ): int {
		$count = 0;
		foreach ( $this->list_for_guest( $guest ) as $ticket ) {
			if ( ! empty( $ticket['unread'] ) ) {
				++$count;
			}
		}
		return $count;
	}

	/**
	 * Get ticket if allowed.
	 *
	 * Does not apply Capabilities::can_access_ticket(); callers acting for an agent must check it (the REST routes do).
	 *
	 * @param array{email: string, order_id: int}|null $guest Guest session.
	 * @return array<string, mixed>|\WP_Error
	 */
	public function get( string $id, ?int $user_id = null, bool $is_admin = false, ?array $guest = null ) {
		$ticket = $this->repo->find( $id );
		if ( null === $ticket ) {
			return new \WP_Error(
				'itsdesk_ticket_not_found',
				__( 'Ticket not found.', 'deskovi' ),
				array( 'status' => 404 )
			);
		}

		if ( ! $is_admin ) {
			$allowed = false;
			if ( null !== $user_id && $user_id > 0 && (int) ( $ticket['customer_user_id'] ?? 0 ) === $user_id ) {
				$allowed = true;
			}
			if ( ! $allowed && is_array( $guest ) ) {
				$g_email = strtolower( (string) ( $guest['email'] ?? '' ) );
				$t_email = strtolower( (string) ( $ticket['customer_email'] ?? '' ) );
				$g_order = (int) ( $guest['order_id'] ?? 0 );
				$t_order = (int) ( $ticket['order_id'] ?? $ticket['guest_order_id'] ?? 0 );
				if ( $g_email && $g_email === $t_email && ( $g_order <= 0 || $g_order === $t_order ) ) {
					$allowed = true;
				}
			}
			if ( ! $allowed ) {
				return new \WP_Error(
					'itsdesk_ticket_forbidden',
					__( 'You cannot access this ticket.', 'deskovi' ),
					array( 'status' => 403 )
				);
			}
		}

		return $this->decorate_ticket( $ticket );
	}

	/**
	 * Mark ticket read for customer.
	 *
	 * @return array<string, mixed>|\WP_Error
	 */
	public function mark_read( string $id, ?int $user_id, ?array $guest = null ) {
		$ticket = $this->get( $id, $user_id, false, $guest );
		if ( is_wp_error( $ticket ) ) {
			return $ticket;
		}
		$ticket['customer_last_read_at'] = gmdate( 'c' );
		$ticket['updated_at']            = $ticket['updated_at'] ?? gmdate( 'c' );
		$this->repo->save( $ticket );
		return $this->decorate_ticket( $ticket );
	}

	/**
	 * Create ticket.
	 *
	 * @param array<string, mixed> $input Input.
	 * @return array<string, mixed>|\WP_Error
	 */
	public function create( array $input, bool $is_admin = false ) {
		$idempotency = isset( $input['idempotency_key'] ) ? sanitize_text_field( (string) $input['idempotency_key'] ) : '';
		if ( '' !== $idempotency ) {
			$existing = $this->repo->find_by_idempotency( $idempotency );
			if ( null !== $existing ) {
				return $existing;
			}
		} else {
			$idempotency = 'idem_' . wp_generate_uuid4();
		}

		// Column widths: subject VARCHAR(255). Cut instead of letting the insert fail.
		$subject  = isset( $input['subject'] ) ? mb_substr( sanitize_text_field( (string) $input['subject'] ), 0, 255 ) : '';
		$body     = isset( $input['body'] ) ? sanitize_textarea_field( (string) $input['body'] ) : '';
		$category = isset( $input['category'] ) ? sanitize_key( (string) $input['category'] ) : 'other';

		if ( '' === $subject || '' === $body ) {
			return new \WP_Error(
				'itsdesk_ticket_invalid',
				__( 'Subject and message are required.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		if ( ! Categories::is_valid( $category ) ) {
			return new \WP_Error(
				'itsdesk_ticket_category',
				__( 'Invalid ticket category.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		// Agents and add-ons (email, API) may open a ticket without the customer's answers.
		$answers = FormFields::answers( isset( $input['fields'] ) && is_array( $input['fields'] ) ? $input['fields'] : array(), ! $is_admin );
		if ( is_wp_error( $answers ) ) {
			return $answers;
		}

		$user_id = isset( $input['customer_user_id'] ) ? (int) $input['customer_user_id'] : 0;
		$email   = isset( $input['customer_email'] ) ? sanitize_email( (string) $input['customer_email'] ) : '';
		$name    = isset( $input['customer_name'] ) ? mb_substr( sanitize_text_field( (string) $input['customer_name'] ), 0, 190 ) : '';

		if ( strlen( $email ) > 190 ) {
			return new \WP_Error(
				'itsdesk_ticket_invalid',
				__( 'The email address is too long.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		$guest_order_id = null;
		if ( ! $is_admin && $user_id <= 0 ) {
			$guest = ( new GuestSession() )->current();
			if ( null === $guest ) {
				return new \WP_Error(
					'itsdesk_ticket_auth',
					__( 'Login or guest verification required to open a ticket.', 'deskovi' ),
					array( 'status' => 401 )
				);
			}
			$email          = (string) $guest['email'];
			$guest_order_id = (int) $guest['order_id'];
			$user_id        = 0;
			if ( '' === $name ) {
				$name = __( 'Guest', 'deskovi' );
			}
		}

		if ( $user_id > 0 ) {
			$user = get_userdata( $user_id );
			if ( $user ) {
				$email = $email ? $email : $user->user_email;
				$name  = $name ? $name : $user->display_name;
			}
		}

		$order_id = isset( $input['order_id'] ) ? absint( $input['order_id'] ) : 0;
		if ( $order_id <= 0 && $guest_order_id ) {
			$order_id = $guest_order_id;
		}
		if ( $order_id > 0 ) {
			$order_check = $this->validate_order( $order_id, $user_id, $is_admin, $email );
			if ( is_wp_error( $order_check ) ) {
				return $order_check;
			}
		}

		$now        = gmdate( 'c' );
		$message_id = 'msg_' . self::new_message_id();
		$ticket_id  = 'tkt_' . wp_generate_uuid4();

		$order_snapshot = null;
		if ( $order_id > 0 ) {
			$snap = ( new OrderContext() )->get_compact_snapshot( $order_id, $user_id > 0 ? $user_id : null, $is_admin || null !== $guest_order_id );
			if ( ! is_wp_error( $snap ) ) {
				$order_snapshot = $snap;
			}
		}

		$ticket = array(
			'id'                     => $ticket_id,
			'status'                 => 'open',
			'category'               => $category,
			'subject'                => $subject,
			'order_id'               => $order_id > 0 ? $order_id : null,
			'guest_order_id'         => $guest_order_id,
			'order_snapshot'         => $order_snapshot,
			'form_answers'           => $answers,
			'customer_user_id'       => $user_id,
			'customer_email'         => $email,
			'customer_name'          => $name,
			'idempotency_key'        => $idempotency,
			'customer_last_read_at'  => $now,
			'agent_last_reply_at'    => null,
			'created_at'             => $now,
			'updated_at'             => $now,
			'messages'               => array(
				array(
					'id'         => $message_id,
					'author'     => 'customer',
					'body'       => $body,
					'internal'   => false,
					'created_at' => $now,
				),
			),
		);

		/**
		 * Filters a new ticket just before it is saved.
		 *
		 * @param array<string, mixed> $ticket Ticket (id, status, category, subject, customer_*, messages, ...).
		 * @param array<string, mixed> $input  Raw create() input.
		 */
		$filtered = apply_filters( 'itsdesk_ticket_data', $ticket, $input );
		if ( is_array( $filtered ) && ( $filtered['id'] ?? null ) === $ticket['id'] ) {
			$ticket = $filtered;
		}

		$this->repo->save( $ticket );

		// save() returns nothing; confirm the row exists so callers (including
		// add-ons creating tickets from email) never act on a ticket that was not stored.
		if ( null === $this->repo->find( (string) $ticket['id'] ) ) {
			return new \WP_Error(
				'itsdesk_ticket_save',
				__( 'The ticket could not be saved.', 'deskovi' ),
				array( 'status' => 500 )
			);
		}

		$this->logger->log(
			'Ticket',
			sprintf(
				/* translators: %s: subject */
				__( 'Ticket created: %s', 'deskovi' ),
				$subject
			),
			'OK'
		);

		do_action( 'itsdesk_ticket_created', $ticket );

		return $ticket;
	}

	/**
	 * Add reply.
	 *
	 * @param array{email: string, order_id: int}|null $guest Guest session.
	 * @param array<string, mixed>                     $input Input.
	 * @return array<string, mixed>|\WP_Error
	 */
	public function reply( string $ticket_id, array $input, ?int $user_id, bool $is_admin, ?array $guest = null ) {
		$ticket = $this->get( $ticket_id, $user_id, $is_admin, $guest );
		if ( is_wp_error( $ticket ) ) {
			return $ticket;
		}

		$body = isset( $input['body'] ) ? sanitize_textarea_field( (string) $input['body'] ) : '';
		if ( '' === $body ) {
			return new \WP_Error(
				'itsdesk_reply_empty',
				__( 'Reply message is required.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		$internal = $is_admin && ! empty( $input['internal'] );
		$author   = $is_admin ? 'agent' : 'customer';
		$now      = gmdate( 'c' );
		$msg_id   = 'msg_' . self::new_message_id();
		$previous = (string) ( $ticket['status'] ?? '' );

		$message = array(
			'id'         => $msg_id,
			'author'     => $author,
			'body'       => $body,
			'internal'   => (bool) $internal,
			'created_at' => $now,
		);

		$ticket['messages'][] = $message;
		$ticket['updated_at'] = $now;
		if ( ! $internal && 'resolved' === ( $ticket['status'] ?? '' ) ) {
			$ticket['status'] = 'open';
		}
		if ( $is_admin && ! $internal && 'open' === ( $ticket['status'] ?? '' ) ) {
			$ticket['status'] = 'pending';
		}
		if ( $is_admin && ! $internal ) {
			$ticket['agent_last_reply_at'] = $now;
		}
		if ( ! $is_admin ) {
			$ticket['customer_last_read_at'] = $now;
		}

		$this->repo->save( $ticket );
		$this->logger->log( 'Ticket', __( 'Reply added to ticket', 'deskovi' ), 'OK' );

		do_action( 'itsdesk_ticket_replied', $ticket, $message );

		if ( ( $ticket['status'] ?? '' ) !== $previous ) {
			do_action( 'itsdesk_ticket_status_changed', $ticket, $previous, (string) $ticket['status'] );
		}

		return $this->decorate_ticket( $ticket );
	}

	/**
	 * Update status (admin).
	 *
	 * @return array<string, mixed>|\WP_Error
	 */
	public function update_status( string $ticket_id, string $status ) {
		$allowed = array( 'open', 'pending', 'resolved', 'closed' );
		$status  = sanitize_key( $status );
		if ( ! in_array( $status, $allowed, true ) ) {
			return new \WP_Error(
				'itsdesk_status_invalid',
				__( 'Invalid ticket status.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		$ticket = $this->repo->find( $ticket_id );
		if ( null === $ticket ) {
			return new \WP_Error(
				'itsdesk_ticket_not_found',
				__( 'Ticket not found.', 'deskovi' ),
				array( 'status' => 404 )
			);
		}

		$previous             = (string) ( $ticket['status'] ?? '' );
		$ticket['status']     = $status;
		$ticket['updated_at'] = gmdate( 'c' );
		$this->repo->save( $ticket );

		$this->logger->log(
			'Ticket',
			sprintf(
				/* translators: %s: status */
				__( 'Ticket status set to %s', 'deskovi' ),
				$status
			),
			'OK'
		);

		if ( $previous !== $status ) {
			do_action( 'itsdesk_ticket_status_changed', $ticket, $previous, $status );
		}

		return $ticket;
	}

	/**
	 * Update a ticket's priority (admin).
	 *
	 * @return array<string, mixed>|\WP_Error
	 */
	public function update_priority( string $ticket_id, string $priority ) {
		$allowed  = array( 'low', 'normal', 'high', 'urgent' );
		$priority = sanitize_key( $priority );
		if ( ! in_array( $priority, $allowed, true ) ) {
			return new \WP_Error(
				'itsdesk_priority_invalid',
				__( 'Invalid ticket priority.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		$ticket = $this->repo->find( $ticket_id );
		if ( null === $ticket ) {
			return new \WP_Error(
				'itsdesk_ticket_not_found',
				__( 'Ticket not found.', 'deskovi' ),
				array( 'status' => 404 )
			);
		}

		$previous             = (string) ( $ticket['priority'] ?? 'normal' );
		$ticket['priority']   = $priority;
		$ticket['updated_at'] = gmdate( 'c' );
		$this->repo->save( $ticket );

		$this->logger->log(
			'Ticket',
			sprintf(
				/* translators: %s: priority */
				__( 'Ticket priority set to %s', 'deskovi' ),
				$priority
			),
			'OK'
		);

		if ( $previous !== $priority ) {
			do_action( 'itsdesk_ticket_priority_changed', $ticket, $previous, $priority );
		}

		return $ticket;
	}

	/**
	 * Merge one ticket into another: its messages and attachments move to the target, the target
	 * keeps the higher priority, an agent, and is opened again if it was finished while the merged
	 * ticket was not, and the merged ticket is deleted. Nobody is emailed.
	 *
	 * @param string $source_id The ticket that goes away.
	 * @param string $target_id The ticket that stays.
	 * @return array<string, mixed>|\WP_Error The target ticket.
	 */
	public function merge( string $source_id, string $target_id ) {
		if ( '' === $source_id || $source_id === $target_id ) {
			return new \WP_Error( 'itsdesk_merge_same', __( 'Choose a different ticket to merge into.', 'deskovi' ), array( 'status' => 400 ) );
		}

		$source = $this->repo->find( $source_id );
		$target = $this->repo->find( $target_id );
		if ( null === $source || null === $target ) {
			return new \WP_Error( 'itsdesk_ticket_not_found', __( 'Ticket not found.', 'deskovi' ), array( 'status' => 404 ) );
		}

		$moved = $this->repo->move_content( $source_id, $target_id );

		$rank     = array(
			'low'    => 0,
			'normal' => 1,
			'high'   => 2,
			'urgent' => 3,
		);
		$previous = (string) ( $target['status'] ?? '' );

		if ( ( $rank[ (string) ( $source['priority'] ?? 'normal' ) ] ?? 1 ) > ( $rank[ (string) ( $target['priority'] ?? 'normal' ) ] ?? 1 ) ) {
			$target['priority'] = (string) $source['priority'];
		}
		if ( empty( $target['assigned_agent_id'] ) && ! empty( $source['assigned_agent_id'] ) ) {
			$target['assigned_agent_id'] = (int) $source['assigned_agent_id'];
		}
		$target['form_answers'] = FormFields::merge(
			FormFields::from_storage( $target['form_answers'] ?? array() ),
			FormFields::from_storage( $source['form_answers'] ?? array() )
		);
		if ( in_array( $previous, array( 'resolved', 'closed' ), true ) && in_array( (string) ( $source['status'] ?? '' ), array( 'open', 'pending' ), true ) ) {
			$target['status'] = 'open';
		}

		$user                 = wp_get_current_user();
		$now                  = gmdate( 'c' );
		$target['updated_at'] = $now;
		$target['messages']   = array(
			array(
				'id'         => 'msg_' . self::new_message_id(),
				'author'     => 'system',
				'body'       => sprintf(
					/* translators: 1: merged ticket subject, 2: merged ticket id, 3: number of messages moved, 4: agent name */
					_n( 'Ticket "%1$s" (%2$s) was merged into this one by %4$s. %3$d message was moved here.', 'Ticket "%1$s" (%2$s) was merged into this one by %4$s. %3$d messages were moved here.', $moved, 'deskovi' ),
					(string) ( $source['subject'] ?? '' ),
					$source_id,
					$moved,
					'' !== (string) $user->display_name ? (string) $user->display_name : __( 'an agent', 'deskovi' )
				),
				'internal'   => true,
				'created_at' => $now,
			),
		);
		$this->repo->save( $target );

		$merged = $this->repo->find( $target_id );
		if ( null === $merged ) {
			return new \WP_Error( 'itsdesk_ticket_not_found', __( 'Ticket not found.', 'deskovi' ), array( 'status' => 404 ) );
		}

		/**
		 * Fires when a ticket was merged into another, after its messages moved and before it is deleted
		 * (the deletion then fires itsdesk_tickets_deleted for the merged ticket). Add-ons move the data
		 * they keep per ticket here.
		 *
		 * @param array<string, mixed> $merged  The ticket that stays, as it is now.
		 * @param array<string, mixed> $source  The merged ticket as it was.
		 * @param int                  $moved   Messages that moved.
		 */
		do_action( 'itsdesk_tickets_merged', $merged, $source, $moved );

		$this->repo->delete_ids( array( $source_id ) );

		$this->logger->log(
			'Ticket',
			sprintf(
				/* translators: 1: merged ticket id, 2: target ticket id */
				__( 'Ticket %1$s merged into %2$s', 'deskovi' ),
				$source_id,
				$target_id
			),
			'OK'
		);

		if ( (string) ( $merged['status'] ?? '' ) !== $previous ) {
			do_action( 'itsdesk_ticket_status_changed', $merged, $previous, (string) $merged['status'] );
		}

		return $this->decorate_ticket( $merged );
	}

	/**
	 * Split a ticket: the chosen message and every message after it move to a new ticket for the same customer
	 * (and order), and both tickets get an internal note. Nobody is emailed and no "new ticket" event fires, since the
	 * customer did not open anything; add-ons hear about it through itsdesk_ticket_split.
	 *
	 * @param string $ticket_id  The ticket to split.
	 * @param string $message_id The first message that moves.
	 * @param string $subject    Subject of the new ticket; the original subject when empty.
	 * @return array{ticket: array<string, mixed>, new_ticket: array<string, mixed>}|\WP_Error
	 */
	public function split( string $ticket_id, string $message_id, string $subject = '' ) {
		$ticket = $this->repo->find( $ticket_id );
		if ( null === $ticket ) {
			return new \WP_Error( 'itsdesk_ticket_not_found', __( 'Ticket not found.', 'deskovi' ), array( 'status' => 404 ) );
		}

		$messages = array_values( (array) ( $ticket['messages'] ?? array() ) );
		$index    = null;
		foreach ( $messages as $i => $message ) {
			if ( (string) ( $message['id'] ?? '' ) === $message_id ) {
				$index = $i;
				break;
			}
		}
		if ( null === $index ) {
			return new \WP_Error( 'itsdesk_split_message', __( 'That message is not on this ticket.', 'deskovi' ), array( 'status' => 404 ) );
		}
		if ( 0 === $index ) {
			return new \WP_Error( 'itsdesk_split_first', __( 'Choose a later message: the first message has to stay on this ticket.', 'deskovi' ), array( 'status' => 400 ) );
		}

		$moving = array_slice( $messages, $index );
		$real   = array_values(
			array_filter(
				$moving,
				static function ( $message ) {
					return 'system' !== (string) ( $message['author'] ?? '' );
				}
			)
		);
		if ( array() === $real ) {
			return new \WP_Error( 'itsdesk_split_message', __( 'Choose a message written by the customer or an agent.', 'deskovi' ), array( 'status' => 400 ) );
		}

		$subject = '' !== trim( $subject ) ? mb_substr( sanitize_text_field( $subject ), 0, 255 ) : (string) $ticket['subject'];
		$user    = wp_get_current_user();
		$who     = '' !== (string) $user->display_name ? (string) $user->display_name : __( 'an agent', 'deskovi' );
		$now     = gmdate( 'c' );
		$new_id  = 'tkt_' . wp_generate_uuid4();

		$new_ticket = array(
			'id'                    => $new_id,
			'status'                => 'open',
			'priority'              => (string) ( $ticket['priority'] ?? 'normal' ),
			'category'              => $ticket['category'] ?? null,
			'subject'               => $subject,
			'order_id'              => $ticket['order_id'] ?? null,
			'guest_order_id'        => $ticket['guest_order_id'] ?? null,
			'order_snapshot'        => $ticket['order_snapshot'] ?? null,
			'customer_user_id'      => $ticket['customer_user_id'] ?? null,
			'customer_email'        => (string) ( $ticket['customer_email'] ?? '' ),
			'customer_name'         => (string) ( $ticket['customer_name'] ?? '' ),
			'assigned_agent_id'     => $ticket['assigned_agent_id'] ?? null,
			'customer_last_read_at' => $now,
			'agent_last_reply_at'   => null,
			'created_at'            => (string) ( $real[0]['created_at'] ?? $now ),
			'updated_at'            => $now,
			'messages'              => array(),
		);
		$this->repo->save( $new_ticket );

		$moved = $this->repo->move_messages(
			$ticket_id,
			$new_id,
			array_map(
				static function ( $message ) {
					return (string) $message['id'];
				},
				$moving
			)
		);

		$new_ticket['messages'] = array(
			array(
				'id'         => 'msg_' . self::new_message_id(),
				'author'     => 'system',
				'body'       => sprintf(
					/* translators: 1: original ticket subject, 2: original ticket id, 3: agent name */
					__( 'Split from ticket "%1$s" (%2$s) by %3$s.', 'deskovi' ),
					(string) ( $ticket['subject'] ?? '' ),
					$ticket_id,
					$who
				),
				'internal'   => true,
				'created_at' => $now,
			),
		);
		$this->repo->save( $new_ticket );

		// Only the note goes in: the moved messages already belong to the new ticket and would be inserted twice.
		$ticket['updated_at'] = $now;
		$ticket['messages']   = array(
			array(
				'id'         => 'msg_' . self::new_message_id(),
				'author'     => 'system',
				'body'       => sprintf(
					/* translators: 1: number of messages, 2: new ticket subject, 3: new ticket id, 4: agent name */
					_n( '%1$d message was moved to the new ticket "%2$s" (%3$s) by %4$s.', '%1$d messages were moved to the new ticket "%2$s" (%3$s) by %4$s.', $moved, 'deskovi' ),
					$moved,
					$subject,
					$new_id,
					$who
				),
				'internal'   => true,
				'created_at' => $now,
			),
		);
		$this->repo->save( $ticket );

		$original = $this->repo->find( $ticket_id );
		$created  = $this->repo->find( $new_id );
		if ( null === $original || null === $created ) {
			return new \WP_Error( 'itsdesk_ticket_not_found', __( 'Ticket not found.', 'deskovi' ), array( 'status' => 404 ) );
		}

		$this->logger->log(
			'Ticket',
			sprintf(
				/* translators: 1: original ticket id, 2: new ticket id */
				__( 'Ticket %1$s split, new ticket %2$s', 'deskovi' ),
				$ticket_id,
				$new_id
			),
			'OK'
		);

		/**
		 * Fires when a ticket was split and the messages moved. Add-ons copy the data they keep per ticket
		 * (tags, fields) and start their own timers here.
		 *
		 * @param array<string, mixed> $created  The new ticket.
		 * @param array<string, mixed> $original The ticket it was split from, as it is now.
		 * @param int                  $moved    Messages that moved.
		 */
		do_action( 'itsdesk_ticket_split', $created, $original, $moved );

		return array(
			'ticket'     => $this->decorate_ticket( $original ),
			'new_ticket' => $this->decorate_ticket( $created ),
		);
	}

	/**
	 * Store a finished conversation from somewhere else (an importer), exactly as it happened: its own dates and
	 * statuses, nothing sent. No "ticket created" or "replied" event fires, so rules, SLA timers, automatic replies,
	 * notifications and webhooks stay quiet; add-ons hear about it through itsdesk_ticket_imported. The caller checks
	 * permissions. A ticket whose idempotency_key already exists is not stored again.
	 *
	 * @param array<string, mixed> $data subject, customer_email, customer_name, status, priority, category, created_at, updated_at,
	 *                                   idempotency_key (required) and messages (each: author customer|agent, body, internal, created_at).
	 * @return array{ticket: array<string, mixed>, created: bool}|\WP_Error
	 */
	public function import( array $data ) {
		$key = mb_substr( sanitize_text_field( (string) ( $data['idempotency_key'] ?? '' ) ), 0, 100 );
		if ( '' === $key ) {
			return new \WP_Error( 'itsdesk_import_key', __( 'An imported ticket needs a unique key.', 'deskovi' ), array( 'status' => 400 ) );
		}

		$existing = $this->repo->find_by_idempotency( $key );
		if ( null !== $existing ) {
			return array(
				'ticket'  => $existing,
				'created' => false,
			);
		}

		$email = sanitize_email( (string) ( $data['customer_email'] ?? '' ) );
		if ( ! is_email( $email ) || strlen( $email ) > 190 ) {
			return new \WP_Error( 'itsdesk_import_email', __( 'The customer email address is not valid.', 'deskovi' ), array( 'status' => 400 ) );
		}

		$now  = gmdate( 'c' );
		$when = static function ( $value, string $fallback ): string {
			$time = is_string( $value ) && '' !== trim( $value ) ? strtotime( $value ) : false;
			return false === $time || $time <= 0 || $time > time() + DAY_IN_SECONDS ? $fallback : gmdate( 'c', $time );
		};

		$created_at = $when( $data['created_at'] ?? '', $now );
		$messages   = array();
		foreach ( array_slice( array_values( (array) ( $data['messages'] ?? array() ) ), 0, 500 ) as $raw ) {
			if ( ! is_array( $raw ) ) {
				continue;
			}
			$body = trim( sanitize_textarea_field( mb_substr( (string) ( $raw['body'] ?? '' ), 0, 20000 ) ) );
			if ( '' === $body ) {
				continue;
			}
			$author     = 'agent' === ( $raw['author'] ?? '' ) ? 'agent' : 'customer';
			$messages[] = array(
				'id'         => 'msg_' . self::new_message_id(),
				'author'     => $author,
				'body'       => $body,
				'internal'   => 'agent' === $author && ! empty( $raw['internal'] ),
				'created_at' => $when( $raw['created_at'] ?? '', $created_at ),
			);
		}
		if ( array() === $messages ) {
			return new \WP_Error( 'itsdesk_import_messages', __( 'An imported ticket needs at least one message.', 'deskovi' ), array( 'status' => 400 ) );
		}

		$last_agent = '';
		$updated_at = $created_at;
		foreach ( $messages as $message ) {
			if ( strcmp( $message['created_at'], $updated_at ) > 0 ) {
				$updated_at = $message['created_at'];
			}
			if ( 'agent' === $message['author'] && ! $message['internal'] && strcmp( $message['created_at'], $last_agent ) > 0 ) {
				$last_agent = $message['created_at'];
			}
		}
		$updated_at = $when( $data['updated_at'] ?? '', $updated_at );

		$status   = sanitize_key( (string) ( $data['status'] ?? '' ) );
		$priority = sanitize_key( (string) ( $data['priority'] ?? '' ) );
		$category = sanitize_key( (string) ( $data['category'] ?? '' ) );
		$user     = get_user_by( 'email', $email );
		$subject  = mb_substr( sanitize_text_field( (string) ( $data['subject'] ?? '' ) ), 0, 255 );

		$ticket = array(
			'id'                    => 'tkt_' . wp_generate_uuid4(),
			'status'                => in_array( $status, array( 'open', 'pending', 'resolved', 'closed' ), true ) ? $status : 'closed',
			'priority'              => in_array( $priority, array( 'low', 'normal', 'high', 'urgent' ), true ) ? $priority : 'normal',
			'category'              => isset( Categories::known()[ $category ] ) ? $category : null,
			'subject'               => '' !== $subject ? $subject : __( '(no subject)', 'deskovi' ),
			'customer_user_id'      => $user ? (int) $user->ID : 0,
			'customer_email'        => $email,
			'customer_name'         => mb_substr( sanitize_text_field( (string) ( $data['customer_name'] ?? '' ) ), 0, 190 ),
			'idempotency_key'       => $key,
			'customer_last_read_at' => $updated_at,
			'agent_last_reply_at'   => '' !== $last_agent ? $last_agent : null,
			'created_at'            => $created_at,
			'updated_at'            => $updated_at,
			'messages'              => $messages,
		);

		$this->repo->save( $ticket );
		$stored = $this->repo->find( (string) $ticket['id'] );
		if ( null === $stored ) {
			return new \WP_Error( 'itsdesk_ticket_save', __( 'The ticket could not be saved.', 'deskovi' ), array( 'status' => 500 ) );
		}

		/**
		 * Fires after an importer stored a ticket. Nothing else fires for it (no created, replied or status events).
		 *
		 * @param array<string, mixed> $stored The stored ticket.
		 */
		do_action( 'itsdesk_ticket_imported', $stored );

		return array(
			'ticket'  => $stored,
			'created' => true,
		);
	}

	/**
	 * Bulk delete tickets (admin).
	 *
	 * @param array<int, string> $ids Ticket ids.
	 */
	public function bulk_delete( array $ids ): int {
		$removed = $this->repo->delete_ids( $ids );
		if ( $removed > 0 ) {
			$this->logger->log(
				'Ticket',
				sprintf(
					/* translators: %d: number of tickets deleted */
					__( '%d ticket(s) deleted in bulk', 'deskovi' ),
					$removed
				),
				'OK'
			);
		}
		return $removed;
	}

	/**
	 * Bulk status update (admin).
	 *
	 * @param array<int, string> $ids Ticket ids.
	 * @return array{updated: int}|\WP_Error
	 */
	public function bulk_update_status( array $ids, string $status ) {
		$allowed = array( 'open', 'pending', 'resolved', 'closed' );
		$status  = sanitize_key( $status );
		if ( ! in_array( $status, $allowed, true ) ) {
			return new \WP_Error(
				'itsdesk_status_invalid',
				__( 'Invalid ticket status.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		$updated = 0;
		foreach ( $ids as $id ) {
			$ticket = $this->repo->find( $id );
			if ( null === $ticket ) {
				continue;
			}
			$previous             = (string) ( $ticket['status'] ?? '' );
			$ticket['status']     = $status;
			$ticket['updated_at'] = gmdate( 'c' );
			$this->repo->save( $ticket );
			++$updated;

			if ( $previous !== $status ) {
				do_action( 'itsdesk_ticket_status_changed', $ticket, $previous, $status );
			}
		}

		if ( $updated > 0 ) {
			$this->logger->log(
				'Ticket',
				sprintf(
					/* translators: 1: number of tickets updated, 2: status */
					__( '%1$d ticket(s) set to %2$s in bulk', 'deskovi' ),
					$updated,
					$status
				),
				'OK'
			);
		}

		return array( 'updated' => $updated );
	}

	/**
	 * Rows for CSV export — same filters as list_all(), unpaginated.
	 *
	 * @param array<string, mixed> $args Filters.
	 * @return array<int, array<string, mixed>>
	 */
	public function export_rows( array $args = array() ): array {
		$rows = $this->repo->matching( $this->repo_filters( ListFilters::normalize( $args ) ) );
		return array_map( array( $this, 'add_agent_name' ), $rows );
	}

	/**
	 * The repository's version of a filter set, after add-ons had a chance to narrow it by id.
	 *
	 * @param array<string, mixed> $filters A normalised filter set.
	 * @return array<string, mixed>
	 */
	private function repo_filters( array $filters ): array {
		$out = array(
			'search'   => $filters['search'],
			'assignee' => $filters['assignee'],
			'status'   => $filters['status'],
			'priority' => $filters['priority'],
			'category' => $filters['category'],
		);

		/**
		 * Lets an add-on narrow the admin ticket list to a set of ticket ids, using its own filters
		 * (the `x` entries of $filters['extra']). Return null to leave the list as it is, an array of ids
		 * to keep only those tickets (an empty array matches nothing).
		 *
		 * @param array<int, string>|null $ids     Ticket ids, or null for no narrowing.
		 * @param array<string, mixed>    $filters The normalised list filters.
		 */
		$ids = apply_filters( 'itsdesk_ticket_filter_ids', null, $filters );
		if ( is_array( $ids ) ) {
			$out['ids'] = $ids;
		}

		/**
		 * Lets an add-on leave tickets out of the admin ticket list (and CSV export), for example
		 * tickets put aside until later. Return the ids to hide; at most 5,000 are used.
		 *
		 * @param array<int, string>   $ids     Ticket ids to leave out (empty by default).
		 * @param array<string, mixed> $filters The normalised list filters.
		 */
		$exclude = apply_filters( 'itsdesk_ticket_exclude_ids', array(), $filters );
		if ( is_array( $exclude ) && array() !== $exclude ) {
			$out['exclude_ids'] = $exclude;
		}

		// An agent limited to their own tickets (see Capabilities::scope_agent_id()) only gets those.
		$scope = Capabilities::scope_agent_id();
		if ( $scope > 0 ) {
			$out['scope_agent'] = $scope;
		}

		return $out;
	}

	/**
	 * Assign (or unassign) a ticket to a support agent (admin).
	 *
	 * @return array<string, mixed>|\WP_Error
	 */
	public function assign( string $ticket_id, ?int $agent_id ) {
		$ticket = $this->repo->find( $ticket_id );
		if ( null === $ticket ) {
			return new \WP_Error(
				'itsdesk_ticket_not_found',
				__( 'Ticket not found.', 'deskovi' ),
				array( 'status' => 404 )
			);
		}

		$previous_agent_id = ! empty( $ticket['assigned_agent_id'] ) ? (int) $ticket['assigned_agent_id'] : null;

		if ( null === $agent_id || $agent_id <= 0 ) {
			$ticket['assigned_agent_id'] = null;
			$ticket['updated_at']        = gmdate( 'c' );
			$this->repo->save( $ticket );
			$this->logger->log( 'Ticket', __( 'Ticket unassigned', 'deskovi' ), 'OK' );
			do_action( 'itsdesk_ticket_assigned', $ticket, null, $previous_agent_id );
			return $ticket;
		}

		$agent = get_userdata( $agent_id );
		if ( ! $agent || ! $agent->has_cap( Capabilities::CAP ) ) {
			return new \WP_Error(
				'itsdesk_assign_invalid_agent',
				__( 'That user is not a support agent.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		$ticket['assigned_agent_id'] = $agent_id;
		$ticket['updated_at']        = gmdate( 'c' );
		$this->repo->save( $ticket );

		$this->logger->log(
			'Ticket',
			sprintf(
				/* translators: %s: agent display name */
				__( 'Ticket assigned to %s', 'deskovi' ),
				$agent->display_name
			),
			'OK'
		);

		do_action( 'itsdesk_ticket_assigned', $ticket, $agent_id, $previous_agent_id );

		return $ticket;
	}

	/**
	 * Link or unlink an order on a ticket (admin).
	 *
	 * @return array<string, mixed>|\WP_Error
	 */
	public function link_order( string $ticket_id, ?int $order_id, bool $is_admin = true ) {
		$ticket = $this->repo->find( $ticket_id );
		if ( null === $ticket ) {
			return new \WP_Error(
				'itsdesk_ticket_not_found',
				__( 'Ticket not found.', 'deskovi' ),
				array( 'status' => 404 )
			);
		}

		$user_id = (int) ( $ticket['customer_user_id'] ?? 0 );

		if ( null === $order_id || $order_id <= 0 ) {
			$ticket['order_id']       = null;
			$ticket['order_snapshot'] = null;
			$ticket['updated_at']     = gmdate( 'c' );
			$this->repo->save( $ticket );
			$this->logger->log( 'Ticket', __( 'Order unlinked from ticket', 'deskovi' ), 'OK' );
			return $ticket;
		}

		$check = $this->validate_order( $order_id, $user_id, $is_admin );
		if ( is_wp_error( $check ) ) {
			return $check;
		}

		$snap = ( new OrderContext() )->get_compact_snapshot( $order_id, $user_id > 0 ? $user_id : null, $is_admin );
		if ( is_wp_error( $snap ) ) {
			return $snap;
		}

		$ticket['order_id']       = $order_id;
		$ticket['order_snapshot'] = $snap;
		$ticket['updated_at']     = gmdate( 'c' );
		$this->repo->save( $ticket );

		$this->logger->log(
			'Ticket',
			sprintf(
				/* translators: %d: order id */
				__( 'Order #%d linked to ticket', 'deskovi' ),
				$order_id
			),
			'OK'
		);

		return $ticket;
	}

	/**
	 * Issue a refund on the order linked to a ticket, appending a visible
	 * system message to the thread so the action is on record.
	 *
	 * @return array<string, mixed>|\WP_Error
	 */
	public function refund_linked_order( string $ticket_id, ?float $amount, string $reason ) {
		$ticket = $this->repo->find( $ticket_id );
		if ( null === $ticket ) {
			return new \WP_Error(
				'itsdesk_ticket_not_found',
				__( 'Ticket not found.', 'deskovi' ),
				array( 'status' => 404 )
			);
		}

		$order_id = ! empty( $ticket['order_id'] ) ? (int) $ticket['order_id'] : 0;
		if ( $order_id <= 0 ) {
			return new \WP_Error(
				'itsdesk_order_not_linked',
				__( 'This ticket has no linked order.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		$result = ( new OrderActions() )->refund( $order_id, $amount, $reason );
		if ( is_wp_error( $result ) ) {
			return $result;
		}

		$now = gmdate( 'c' );
		$body = ! empty( $result['gateway_refunded'] )
			? sprintf(
				/* translators: 1: refunded amount, 2: currency code, 3: order id */
				__( 'Refund of %1$s %2$s issued on order #%3$d via the payment gateway.', 'deskovi' ),
				number_format_i18n( (float) $result['amount'], 2 ),
				$result['currency'],
				$order_id
			)
			: sprintf(
				/* translators: 1: refunded amount, 2: currency code, 3: order id */
				__( 'Refund of %1$s %2$s recorded on order #%3$d. This order\'s payment method doesn\'t support automatic refunds — process the actual payment return manually if one is owed.', 'deskovi' ),
				number_format_i18n( (float) $result['amount'], 2 ),
				$result['currency'],
				$order_id
			);
		$ticket['messages'][] = array(
			'id'         => 'msg_' . self::new_message_id(),
			'author'     => 'system',
			'body'       => $body,
			'internal'   => false,
			'created_at' => $now,
		);
		$ticket['updated_at'] = $now;
		$this->repo->save( $ticket );

		$this->logger->log(
			'Order',
			sprintf(
				/* translators: 1: order id, 2: ticket id */
				__( 'Refund issued on order #%1$d from ticket %2$s', 'deskovi' ),
				$order_id,
				$ticket_id
			),
			'OK'
		);

		/**
		 * A refund was issued from a ticket.
		 *
		 * @param array<string, mixed> $ticket           The ticket.
		 * @param int                  $order_id         Order id.
		 * @param float                $amount           Refunded amount.
		 * @param string               $currency         Currency code.
		 * @param bool                 $gateway_refunded The payment gateway returned the money (false = recorded manually).
		 */
		do_action( 'itsdesk_order_refunded', $ticket, $order_id, (float) $result['amount'], (string) $result['currency'], ! empty( $result['gateway_refunded'] ) );

		return $ticket;
	}

	/**
	 * Resend the customer invoice email for the order linked to a ticket.
	 *
	 * @return array<string, mixed>|\WP_Error
	 */
	public function resend_linked_order_invoice( string $ticket_id ) {
		$ticket = $this->repo->find( $ticket_id );
		if ( null === $ticket ) {
			return new \WP_Error(
				'itsdesk_ticket_not_found',
				__( 'Ticket not found.', 'deskovi' ),
				array( 'status' => 404 )
			);
		}

		$order_id = ! empty( $ticket['order_id'] ) ? (int) $ticket['order_id'] : 0;
		if ( $order_id <= 0 ) {
			return new \WP_Error(
				'itsdesk_order_not_linked',
				__( 'This ticket has no linked order.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		$result = ( new OrderActions() )->resend_invoice( $order_id );
		if ( is_wp_error( $result ) ) {
			return $result;
		}

		$now = gmdate( 'c' );
		$ticket['messages'][] = array(
			'id'         => 'msg_' . self::new_message_id(),
			'author'     => 'system',
			'body'       => sprintf(
				/* translators: %s: customer email */
				__( 'Invoice email resent to %s.', 'deskovi' ),
				$result['sent_to']
			),
			'internal'   => false,
			'created_at' => $now,
		);
		$ticket['updated_at'] = $now;
		$this->repo->save( $ticket );

		$this->logger->log(
			'Order',
			sprintf(
				/* translators: 1: order id, 2: ticket id */
				__( 'Invoice resent for order #%1$d from ticket %2$s', 'deskovi' ),
				$order_id,
				$ticket_id
			),
			'OK'
		);

		return $ticket;
	}

	/**
	 * Validate WooCommerce order ownership via CRUD.
	 *
	 * @return true|\WP_Error
	 */
	private function validate_order( int $order_id, int $user_id, bool $is_admin, string $guest_email = '' ) {
		if ( ! function_exists( 'wc_get_order' ) ) {
			return true;
		}

		$order = wc_get_order( $order_id );
		if ( ! $order ) {
			return new \WP_Error(
				'itsdesk_order_missing',
				__( 'Order not found.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		if ( $is_admin ) {
			return true;
		}

		$order_user = (int) $order->get_user_id();
		if ( $order_user > 0 && $user_id > 0 && $order_user === $user_id ) {
			return true;
		}

		if ( $guest_email ) {
			$billing = strtolower( (string) $order->get_billing_email() );
			if ( $billing && $billing === strtolower( $guest_email ) ) {
				return true;
			}
		}

		return new \WP_Error(
			'itsdesk_order_forbidden',
			__( 'You can only link your own orders.', 'deskovi' ),
			array( 'status' => 403 )
		);
	}

	/**
	 * @param array<int, array<string, mixed>> $tickets Tickets.
	 * @return array<int, array<string, mixed>>
	 */
	private function sort_and_decorate( array $tickets ): array {
		usort(
			$tickets,
			static function ( $a, $b ) {
				return strcmp( (string) ( $b['updated_at'] ?? '' ), (string) ( $a['updated_at'] ?? '' ) );
			}
		);
		return array_map( array( $this, 'decorate_ticket' ), $tickets );
	}

	/**
	 * @param array<string, mixed> $ticket Ticket.
	 * @return array<string, mixed>
	 */
	private function decorate_ticket( array $ticket ): array {
		$read  = (string) ( $ticket['customer_last_read_at'] ?? '' );
		$agent = (string) ( $ticket['agent_last_reply_at'] ?? '' );
		$ticket['unread'] = ( '' !== $agent && ( '' === $read || strcmp( $agent, $read ) > 0 ) );
		return $this->add_agent_name( $ticket );
	}

	/**
	 * Add the assigned agent's display name for convenience in API responses.
	 *
	 * @param array<string, mixed> $ticket Ticket.
	 * @return array<string, mixed>
	 */
	private function add_agent_name( array $ticket ): array {
		$agent_id = ! empty( $ticket['assigned_agent_id'] ) ? (int) $ticket['assigned_agent_id'] : 0;
		if ( $agent_id <= 0 ) {
			$ticket['assigned_agent_name'] = null;
			return $ticket;
		}
		$agent                          = get_userdata( $agent_id );
		$ticket['assigned_agent_name']  = $agent ? $agent->display_name : null;
		return $ticket;
	}
}
