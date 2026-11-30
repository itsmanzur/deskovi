<?php
/**
 * Ticket bridge REST routes.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Rest;

defined( 'ABSPATH' ) || exit;

use Itsdesk\Admin\Capabilities;
use Itsdesk\Auth\GuestSession;
use Itsdesk\Tickets\AttachmentService;
use Itsdesk\Tickets\Categories;
use Itsdesk\Tickets\FormFields;
use Itsdesk\Tickets\TicketService;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;
use WP_REST_Server;

/**
 * Admin + customer ticket endpoints.
 */
final class TicketController {

	public const REST_NAMESPACE = 'itsdesk/v1';


	/**
	 * Register routes.
	 */
	public function register(): void {
		add_action( 'rest_api_init', array( $this, 'register_routes' ) );
	}

	/**
	 * Route map.
	 */
	public function register_routes(): void {
		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/categories',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'get_categories' ),
				'permission_callback' => '__return_true',
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'admin_list' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
				array(
					'methods'             => WP_REST_Server::CREATABLE,
					'callback'            => array( $this, 'admin_create' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
			)
		);

		// Registered before the /tickets/(?P<id>...) pattern route below so
		// these literal paths (both READABLE, same as admin_get) match first
		// instead of being swallowed by the id regex — same reasoning as
		// why /tickets/categories is registered up front.
		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/export',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'admin_export' ),
				'permission_callback' => array( $this, 'can_manage' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/bulk',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'admin_bulk' ),
				'permission_callback' => array( $this, 'can_manage' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/(?P<id>[a-zA-Z0-9_-]+)',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'admin_get' ),
				'permission_callback' => array( $this, 'can_manage_ticket' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/(?P<id>[a-zA-Z0-9_-]+)/replies',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'admin_reply' ),
				'permission_callback' => array( $this, 'can_manage_ticket' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/(?P<id>[a-zA-Z0-9_-]+)/status',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'admin_status' ),
				'permission_callback' => array( $this, 'can_manage_ticket' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/(?P<id>[a-zA-Z0-9_-]+)/merge',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'admin_merge' ),
				'permission_callback' => array( $this, 'can_manage_ticket' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/(?P<id>[a-zA-Z0-9_-]+)/split',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'admin_split' ),
				'permission_callback' => array( $this, 'can_manage_ticket' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/(?P<id>[a-zA-Z0-9_-]+)/priority',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'admin_priority' ),
				'permission_callback' => array( $this, 'can_manage_ticket' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/(?P<id>[a-zA-Z0-9_-]+)/assign',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'admin_assign' ),
				'permission_callback' => array( $this, 'can_manage_ticket' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/agents',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'admin_list_agents' ),
				'permission_callback' => array( $this, 'can_manage' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/customer/tickets',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'customer_list' ),
					'permission_callback' => array( $this, 'can_customer' ),
				),
				array(
					'methods'             => WP_REST_Server::CREATABLE,
					'callback'            => array( $this, 'customer_create' ),
					'permission_callback' => array( $this, 'can_customer' ),
				),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/customer/tickets/(?P<id>[a-zA-Z0-9_-]+)',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'customer_get' ),
				'permission_callback' => array( $this, 'can_customer' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/customer/tickets/(?P<id>[a-zA-Z0-9_-]+)/replies',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'customer_reply' ),
				'permission_callback' => array( $this, 'can_customer' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/customer/unread',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'customer_unread' ),
				'permission_callback' => array( $this, 'can_customer' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/tickets/(?P<id>[a-zA-Z0-9_-]+)/attachments',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'admin_upload_attachment' ),
				'permission_callback' => array( $this, 'can_manage_ticket' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/customer/tickets/(?P<id>[a-zA-Z0-9_-]+)/attachments',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'customer_upload_attachment' ),
				'permission_callback' => array( $this, 'can_customer' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/attachments/(?P<id>[a-zA-Z0-9_-]+)',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'download_attachment' ),
				'permission_callback' => '__return_true',
			)
		);
	}

	/**
	 * Admin capability.
	 */
	public function can_manage(): bool {
		return Capabilities::can( Capabilities::ABILITY_MANAGE );
	}

	/**
	 * Admin capability, and the ticket in the route is one this agent may work on (see Capabilities::can_access_ticket()).
	 *
	 * @param WP_REST_Request $request Request.
	 */
	public function can_manage_ticket( WP_REST_Request $request ): bool {
		return Capabilities::can( Capabilities::ABILITY_MANAGE )
			&& Capabilities::can_access_ticket( sanitize_text_field( (string) $request['id'] ) );
	}

	/**
	 * Logged-in customer or verified guest.
	 */
	public function can_customer(): bool {
		return is_user_logged_in() || ( new GuestSession() )->is_authenticated();
	}

	/**
	 * @return array{email: string, order_id: int}|null
	 */
	private function guest_context(): ?array {
		return ( new GuestSession() )->current();
	}

	/**
	 * GET categories.
	 */
	public function get_categories(): WP_REST_Response {
		$items   = array();
		$offered = Categories::all();
		foreach ( $offered as $id => $label ) {
			$items[] = array(
				'id'    => $id,
				'label' => $label,
			);
		}
		// Hidden ones come last, flagged, so agent screens can still label and filter older tickets.
		foreach ( Categories::known() as $id => $label ) {
			if ( ! isset( $offered[ $id ] ) ) {
				$items[] = array(
					'id'     => $id,
					'label'  => $label,
					'hidden' => true,
				);
			}
		}
		return new WP_REST_Response(
			array(
				'categories' => $items,
				// The extra questions of the new ticket form.
				'fields'     => FormFields::get(),
			),
			200
		);
	}

	/**
	 * The list filters of a request (search, assignee, status, priority, category and the add-on entries `x[name]=value`).
	 *
	 * @param WP_REST_Request $request Request.
	 * @return array<string, mixed>
	 */
	private function list_filters( WP_REST_Request $request ): array {
		return array(
			'search'   => (string) ( $request->get_param( 'search' ) ?? '' ),
			'assignee' => (string) ( $request->get_param( 'assignee' ) ?? 'all' ),
			'status'   => (string) ( $request->get_param( 'status' ) ?? '' ),
			'priority' => (string) ( $request->get_param( 'priority' ) ?? '' ),
			'category' => (string) ( $request->get_param( 'category' ) ?? '' ),
			'x'        => is_array( $request->get_param( 'x' ) ) ? $request->get_param( 'x' ) : array(),
		);
	}

	/**
	 * Admin list.
	 *
	 * @param WP_REST_Request $request Request.
	 */
	public function admin_list( WP_REST_Request $request ): WP_REST_Response {
		$result = ( new TicketService() )->list_all(
			array(
				'page'     => (int) $request->get_param( 'page' ),
				'per_page' => (int) ( $request->get_param( 'per_page' ) ?: 20 ),
			) + $this->list_filters( $request )
		);

		return new WP_REST_Response(
			array(
				'tickets'     => $result['items'],
				'total'       => $result['total'],
				'page'        => $result['page'],
				'per_page'    => $result['per_page'],
				'total_pages' => $result['per_page'] > 0
					? (int) ceil( $result['total'] / $result['per_page'] )
					: 1,
			),
			200
		);
	}

	/**
	 * Admin get.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_get( WP_REST_Request $request ) {
		$result = ( new TicketService() )->get( (string) $request['id'], null, true );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * Admin create.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_create( WP_REST_Request $request ) {
		$input = $request->get_json_params() ?: array();
		if ( empty( $input['customer_user_id'] ) ) {
			$input['customer_user_id'] = get_current_user_id();
		}
		$header_key = $request->get_header( 'X-Idempotency-Key' );
		if ( $header_key && empty( $input['idempotency_key'] ) ) {
			$input['idempotency_key'] = $header_key;
		}

		$result = ( new TicketService() )->create( $input, true );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 201 );
	}

	/**
	 * Admin reply.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_reply( WP_REST_Request $request ) {
		$result = ( new TicketService() )->reply(
			(string) $request['id'],
			$request->get_json_params() ?: array(),
			null,
			true,
			null
		);
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * Admin status.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_status( WP_REST_Request $request ) {
		$body   = $request->get_json_params() ?: array();
		$status = isset( $body['status'] ) ? (string) $body['status'] : '';
		$result = ( new TicketService() )->update_status( (string) $request['id'], $status );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * Merge this ticket into another (this one is deleted).
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_merge( WP_REST_Request $request ) {
		$body   = $request->get_json_params() ?: array();
		$target = isset( $body['into'] ) ? sanitize_text_field( (string) $body['into'] ) : '';
		if ( '' !== $target && ! Capabilities::can_access_ticket( $target ) ) {
			return new WP_Error( 'rest_forbidden', __( 'You cannot work on that ticket.', 'deskovi' ), array( 'status' => 403 ) );
		}
		$result = ( new TicketService() )->merge( (string) $request['id'], $target );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * Split this ticket: the chosen message and everything after it become a new ticket.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_split( WP_REST_Request $request ) {
		$body   = $request->get_json_params() ?: array();
		$result = ( new TicketService() )->split(
			(string) $request['id'],
			isset( $body['message_id'] ) ? sanitize_text_field( (string) $body['message_id'] ) : '',
			isset( $body['subject'] ) ? (string) $body['subject'] : ''
		);
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 201 );
	}

	/**
	 * Admin priority.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_priority( WP_REST_Request $request ) {
		$body     = $request->get_json_params() ?: array();
		$priority = isset( $body['priority'] ) ? (string) $body['priority'] : '';
		$result   = ( new TicketService() )->update_priority( (string) $request['id'], $priority );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * Bulk status-change or delete for the admin list's multi-select.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_bulk( WP_REST_Request $request ) {
		$body   = $request->get_json_params() ?: array();
		$ids    = isset( $body['ids'] ) && is_array( $body['ids'] )
			? array_map( 'strval', $body['ids'] )
			: array();
		$action = isset( $body['action'] ) ? (string) $body['action'] : '';

		// An agent limited to their own tickets only touches those.
		$ids = array_values(
			array_filter(
				$ids,
				static function ( string $id ): bool {
					return Capabilities::can_access_ticket( $id );
				}
			)
		);

		if ( empty( $ids ) ) {
			return new WP_Error(
				'itsdesk_bulk_no_ids',
				__( 'No tickets selected.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		$service = new TicketService();

		if ( 'delete' === $action ) {
			$removed = $service->bulk_delete( $ids );
			return new WP_REST_Response( array( 'removed' => $removed ), 200 );
		}

		if ( 'set_status' === $action ) {
			$status = isset( $body['status'] ) ? (string) $body['status'] : '';
			$result = $service->bulk_update_status( $ids, $status );
			if ( is_wp_error( $result ) ) {
				return $result;
			}
			return new WP_REST_Response( $result, 200 );
		}

		return new WP_Error(
			'itsdesk_bulk_action_invalid',
			__( 'Invalid bulk action.', 'deskovi' ),
			array( 'status' => 400 )
		);
	}

	/**
	 * Stream a CSV export of tickets matching the current list filters.
	 * Bypasses the REST JSON envelope deliberately — this is a file
	 * download, not a JSON response. Mirrors download_attachment()'s
	 * approach to raw output.
	 *
	 * @param WP_REST_Request $request Request.
	 */
	public function admin_export( WP_REST_Request $request ): void {
		$rows = ( new TicketService() )->export_rows( $this->list_filters( $request ) );

		nocache_headers();
		header( 'Content-Type: text/csv; charset=utf-8' );
		header( 'Content-Disposition: attachment; filename="deskovi-tickets-' . gmdate( 'Y-m-d' ) . '.csv"' );

		$out = fopen( 'php://output', 'w' ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_fopen
		fputcsv(
			$out,
			array( 'ID', 'Subject', 'Status', 'Priority', 'Customer Name', 'Customer Email', 'Assigned Agent', 'Created At', 'Updated At' )
		);
		foreach ( $rows as $row ) {
			fputcsv(
				$out,
				array(
					$row['id'] ?? '',
					$row['subject'] ?? '',
					$row['status'] ?? '',
					$row['priority'] ?? 'normal',
					$row['customer_name'] ?? '',
					$row['customer_email'] ?? '',
					$row['assigned_agent_name'] ?? '',
					$row['created_at'] ?? '',
					$row['updated_at'] ?? '',
				)
			);
		}
		fclose( $out ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_fclose
		exit;
	}

	/**
	 * Admin assign (or unassign) a ticket to a support agent.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_assign( WP_REST_Request $request ) {
		$body     = $request->get_json_params() ?: array();
		$agent_id = array_key_exists( 'agent_id', $body ) && null !== $body['agent_id']
			? (int) $body['agent_id']
			: null;
		$result   = ( new TicketService() )->assign( (string) $request['id'], $agent_id );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * List WP users who can manage tickets, for populating an assignee dropdown.
	 */
	public function admin_list_agents(): WP_REST_Response {
		$users  = get_users(
			array(
				'capability' => Capabilities::CAP,
				'orderby'    => 'display_name',
				'order'      => 'ASC',
			)
		);
		$agents = array();
		foreach ( $users as $user ) {
			$agents[] = array(
				'id'         => $user->ID,
				'name'       => $user->display_name,
				'avatar_url' => get_avatar_url( $user->ID ),
			);
		}
		return new WP_REST_Response( array( 'agents' => $agents ), 200 );
	}

	/**
	 * Customer list.
	 */
	public function customer_list(): WP_REST_Response {
		$service = new TicketService();
		if ( is_user_logged_in() ) {
			$tickets = $service->list_for_user( get_current_user_id() );
		} else {
			$guest = $this->guest_context();
			$tickets = $guest ? $service->list_for_guest( $guest ) : array();
		}
		return new WP_REST_Response( array( 'tickets' => $tickets ), 200 );
	}

	/**
	 * Unread count.
	 */
	public function customer_unread(): WP_REST_Response {
		$service = new TicketService();
		if ( is_user_logged_in() ) {
			$count = $service->unread_count_for_user( get_current_user_id() );
		} else {
			$guest = $this->guest_context();
			$count = $guest ? $service->unread_count_for_guest( $guest ) : 0;
		}
		return new WP_REST_Response( array( 'count' => $count ), 200 );
	}

	/**
	 * Customer create.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function customer_create( WP_REST_Request $request ) {
		$input = $request->get_json_params() ?: array();
		if ( is_user_logged_in() ) {
			$input['customer_user_id'] = get_current_user_id();
		} else {
			$input['customer_user_id'] = 0;
		}
		$header_key = $request->get_header( 'X-Idempotency-Key' );
		if ( $header_key && empty( $input['idempotency_key'] ) ) {
			$input['idempotency_key'] = $header_key;
		}

		$result = ( new TicketService() )->create( $input, false );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 201 );
	}

	/**
	 * Customer get.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function customer_get( WP_REST_Request $request ) {
		$user_id = is_user_logged_in() ? get_current_user_id() : null;
		$guest   = is_user_logged_in() ? null : $this->guest_context();
		$service = new TicketService();
		$result  = $service->get( (string) $request['id'], $user_id, false, $guest );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		$marked = $service->mark_read( (string) $request['id'], $user_id, $guest );
		if ( ! is_wp_error( $marked ) ) {
			$result = $marked;
		}
		$internal_ids = $this->internal_message_ids( $result );
		$messages     = array();
		foreach ( $result['messages'] ?? array() as $msg ) {
			if ( is_array( $msg ) && empty( $msg['internal'] ) ) {
				$messages[] = $msg;
			}
		}
		$result['messages'] = $messages;

		// The ticket-level attachment list must not reveal files that were attached
		// to internal notes (ids and file names would leak through it).
		if ( ! empty( $result['attachments'] ) && is_array( $result['attachments'] ) ) {
			$result['attachments'] = array_values(
				array_filter(
					$result['attachments'],
					static function ( $attachment ) use ( $internal_ids ) {
						return ! is_array( $attachment ) || ! in_array( (string) ( $attachment['message_id'] ?? '' ), $internal_ids, true );
					}
				)
			);
		}

		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * Ids of the internal (agent-only) messages of a ticket.
	 *
	 * @param array<string, mixed> $ticket Ticket with its messages.
	 * @return array<int, string>
	 */
	private function internal_message_ids( array $ticket ): array {
		$ids = array();
		foreach ( (array) ( $ticket['messages'] ?? array() ) as $message ) {
			if ( is_array( $message ) && ! empty( $message['internal'] ) && ! empty( $message['id'] ) ) {
				$ids[] = (string) $message['id'];
			}
		}

		return $ids;
	}

	/**
	 * Customer reply.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function customer_reply( WP_REST_Request $request ) {
		$user_id = is_user_logged_in() ? get_current_user_id() : null;
		$guest   = is_user_logged_in() ? null : $this->guest_context();
		$result  = ( new TicketService() )->reply(
			(string) $request['id'],
			$request->get_json_params() ?: array(),
			$user_id,
			false,
			$guest
		);
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * Admin upload attachment.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function admin_upload_attachment( WP_REST_Request $request ) {
		return $this->handle_attachment_upload( $request, null, true, null );
	}

	/**
	 * Customer/guest upload attachment.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function customer_upload_attachment( WP_REST_Request $request ) {
		$user_id = is_user_logged_in() ? get_current_user_id() : null;
		$guest   = is_user_logged_in() ? null : $this->guest_context();
		return $this->handle_attachment_upload( $request, $user_id, false, $guest );
	}

	/**
	 * Shared upload handler: verifies ticket ownership, validates the file,
	 * then stores it via AttachmentService.
	 *
	 * @param WP_REST_Request                           $request  Request.
	 * @param int|null                                  $user_id  WP user id, if logged in.
	 * @param bool                                       $is_admin Whether this is an agent/admin request.
	 * @param array{email: string, order_id: int}|null   $guest    Guest session, if any.
	 * @return WP_REST_Response|WP_Error
	 */
	private function handle_attachment_upload( WP_REST_Request $request, ?int $user_id, bool $is_admin, ?array $guest ) {
		$ticket_id = (string) $request['id'];
		$ticket    = ( new TicketService() )->get( $ticket_id, $user_id, $is_admin, $guest );
		if ( is_wp_error( $ticket ) ) {
			return $ticket;
		}

		$message_id = (string) ( $request->get_param( 'message_id' ) ?? '' );
		if ( '' !== $message_id ) {
			$found = false;
			foreach ( $ticket['messages'] ?? array() as $message ) {
				if ( is_array( $message ) && ( $message['id'] ?? '' ) === $message_id ) {
					$found = true;
					break;
				}
			}
			if ( ! $found ) {
				return new WP_Error( 'itsdesk_attachment_bad_message', __( 'That message does not belong to this ticket.', 'deskovi' ), array( 'status' => 400 ) );
			}
		} else {
			$message_id = null;
		}

		$files = $request->get_file_params();
		if ( empty( $files['file'] ) || ! is_array( $files['file'] ) ) {
			return new WP_Error( 'itsdesk_attachment_missing', __( 'No file was provided.', 'deskovi' ), array( 'status' => 400 ) );
		}

		$uploaded_by = $is_admin ? 'agent' : 'customer';
		$result      = ( new AttachmentService() )->store( $files['file'], $ticket_id, $message_id, $uploaded_by );
		if ( is_wp_error( $result ) ) {
			return $result;
		}

		return new WP_REST_Response( $result, 201 );
	}

	/**
	 * Stream an attachment to an authorized requester only.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function download_attachment( WP_REST_Request $request ) {
		$attachment_service = new AttachmentService();
		$attachment         = $attachment_service->find( (string) $request['id'] );
		if ( null === $attachment ) {
			return new WP_Error( 'itsdesk_attachment_not_found', __( 'Attachment not found.', 'deskovi' ), array( 'status' => 404 ) );
		}

		$is_admin = Capabilities::can( Capabilities::ABILITY_MANAGE );
		$user_id  = is_user_logged_in() ? get_current_user_id() : null;
		$guest    = is_user_logged_in() ? null : $this->guest_context();

		$ticket = ( new TicketService() )->get( (string) $attachment['ticket_id'], $user_id, $is_admin, $guest );
		if ( is_wp_error( $ticket ) ) {
			return new WP_Error( 'itsdesk_attachment_forbidden', __( 'You cannot access this file.', 'deskovi' ), array( 'status' => 403 ) );
		}

		// An agent limited to their own tickets may not fetch files from someone else's.
		if ( $is_admin && ! Capabilities::can_access_ticket( (string) $attachment['ticket_id'] ) ) {
			return new WP_Error( 'itsdesk_attachment_forbidden', __( 'You cannot access this file.', 'deskovi' ), array( 'status' => 403 ) );
		}

		// Files attached to an internal note are for agents only.
		if ( ! $is_admin && in_array( (string) ( $attachment['message_id'] ?? '' ), $this->internal_message_ids( $ticket ), true ) ) {
			return new WP_Error( 'itsdesk_attachment_forbidden', __( 'You cannot access this file.', 'deskovi' ), array( 'status' => 403 ) );
		}

		$path = $attachment_service->absolute_path( $attachment );
		if ( '' === $path || ! file_exists( $path ) ) {
			return new WP_Error( 'itsdesk_attachment_missing_file', __( 'File no longer exists.', 'deskovi' ), array( 'status' => 404 ) );
		}

		nocache_headers();
		header( 'Content-Type: ' . (string) $attachment['mime_type'] );
		header( 'Content-Disposition: attachment; filename="' . sanitize_file_name( (string) $attachment['filename'] ) . '"' );
		header( 'Content-Length: ' . (string) filesize( $path ) );
		readfile( $path ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_system_operations_readfile -- streams a private attachment after the permission check, WP_Filesystem has no streaming read.
		exit;
	}
}
