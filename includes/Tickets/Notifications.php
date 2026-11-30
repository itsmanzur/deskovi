<?php
/**
 * Email notifications for ticket events (local wp_mail() only).
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Tickets;

defined( 'ABSPATH' ) || exit;

use Itsdesk\Admin\AdminMenu;
use Itsdesk\Admin\Capabilities;
use Itsdesk\Diagnostics\ActivityLogger;

/**
 * Listens on the itsdesk_ticket_* hooks fired by TicketService and emails
 * the relevant people, if the matching NotificationSettings toggle allows it.
 * A failed send is logged and otherwise swallowed — never affects the
 * ticket operation that triggered it, since these hooks fire after save().
 */
final class Notifications {

	private ActivityLogger $logger;

	private NotificationSettings $settings;

	/**
	 * Constructor.
	 */
	public function __construct() {
		$this->logger   = new ActivityLogger();
		$this->settings = new NotificationSettings();
	}

	/**
	 * Register hooks.
	 */
	public function register(): void {
		add_action( 'itsdesk_ticket_created', array( $this, 'on_created' ) );
		add_action( 'itsdesk_ticket_replied', array( $this, 'on_replied' ), 10, 2 );
		add_action( 'itsdesk_ticket_assigned', array( $this, 'on_assigned' ), 10, 3 );
	}

	/**
	 * New ticket — notify every support agent.
	 *
	 * @param array<string, mixed> $ticket Ticket.
	 */
	public function on_created( array $ticket ): void {
		$settings = $this->settings->get();
		if ( empty( $settings['agent_new_ticket'] ) ) {
			return;
		}

		$recipients = $this->agent_emails();
		if ( empty( $recipients ) ) {
			return;
		}

		$subject_line = (string) ( $ticket['subject'] ?? '' );
		$first_body   = '';
		foreach ( (array) ( $ticket['messages'] ?? array() ) as $message ) {
			if ( is_array( $message ) ) {
				$first_body = (string) ( $message['body'] ?? '' );
				break;
			}
		}

		$subject = sprintf(
			/* translators: 1: site name, 2: ticket subject */
			__( '[%1$s] New support ticket: %2$s', 'deskovi' ),
			get_bloginfo( 'name' ),
			$subject_line
		);

		$body = sprintf(
			/* translators: 1: ticket subject, 2: customer name, 3: customer email, 4: message excerpt, 5: dashboard URL */
			__(
				"A new support ticket was opened.\n\nSubject: %1\$s\nFrom: %2\$s <%3\$s>\n\nMessage:\n%4\$s\n\nOpen it here: %5\$s",
				'deskovi'
			),
			$subject_line,
			(string) ( $ticket['customer_name'] ?? '' ),
			(string) ( $ticket['customer_email'] ?? '' ),
			$this->excerpt( $first_body ) . $this->answers_text( $ticket ),
			admin_url( 'admin.php?page=' . AdminMenu::PAGE_SLUG )
		);

		$this->dispatch( 'agent_new_ticket', $ticket, $recipients, $subject, $body );
	}

	/**
	 * A message was added to a ticket — notify the other side, unless it's an internal note.
	 *
	 * @param array<string, mixed> $ticket  Ticket.
	 * @param array<string, mixed> $message The message that was just appended.
	 */
	public function on_replied( array $ticket, array $message ): void {
		if ( ! empty( $message['internal'] ) ) {
			return;
		}

		$subject_line = (string) ( $ticket['subject'] ?? '' );
		$excerpt      = $this->excerpt( (string) ( $message['body'] ?? '' ) );

		if ( 'agent' === ( $message['author'] ?? '' ) ) {
			$settings = $this->settings->get();
			if ( empty( $settings['customer_reply'] ) ) {
				return;
			}

			$customer_email = (string) ( $ticket['customer_email'] ?? '' );
			if ( '' === $customer_email ) {
				return;
			}

			$subject = sprintf(
				/* translators: %s: ticket subject */
				__( 'Re: %s', 'deskovi' ),
				$subject_line
			);

			$body = sprintf(
				/* translators: 1: message excerpt */
				__(
					"You have a new reply on your support ticket.\n\n%1\$s\n\nLog back in to view the full reply.",
					'deskovi'
				),
				$excerpt
			);

			$this->dispatch( 'customer_reply', $ticket, array( $customer_email ), $subject, $body );
			return;
		}

		if ( 'customer' === ( $message['author'] ?? '' ) ) {
			$settings = $this->settings->get();
			if ( empty( $settings['agent_new_reply'] ) ) {
				return;
			}

			$assigned_agent_id = ! empty( $ticket['assigned_agent_id'] ) ? (int) $ticket['assigned_agent_id'] : 0;
			$recipients        = array();
			if ( $assigned_agent_id > 0 ) {
				$agent = get_userdata( $assigned_agent_id );
				if ( $agent && $agent->user_email ) {
					$recipients[] = $agent->user_email;
				}
			} else {
				$recipients = $this->agent_emails();
			}

			if ( empty( $recipients ) ) {
				return;
			}

			$subject = sprintf(
				/* translators: %s: ticket subject */
				__( 'New reply on ticket: %s', 'deskovi' ),
				$subject_line
			);

			$body = sprintf(
				/* translators: 1: message excerpt, 2: dashboard URL */
				__(
					"A customer replied to a support ticket.\n\n%1\$s\n\nOpen it here: %2\$s",
					'deskovi'
				),
				$excerpt,
				admin_url( 'admin.php?page=' . AdminMenu::PAGE_SLUG )
			);

			$this->dispatch( 'agent_new_reply', $ticket, $recipients, $subject, $body );
		}
	}

	/**
	 * A ticket was (re)assigned — notify only the newly assigned agent.
	 *
	 * @param array<string, mixed> $ticket             Ticket.
	 * @param int|null             $agent_id           Newly assigned agent id, or null on unassignment.
	 * @param int|null             $previous_agent_id  Previously assigned agent id, if any.
	 */
	public function on_assigned( array $ticket, ?int $agent_id, ?int $previous_agent_id ): void {
		if ( null === $agent_id || $agent_id === $previous_agent_id ) {
			return;
		}

		$settings = $this->settings->get();
		if ( empty( $settings['agent_assigned'] ) ) {
			return;
		}

		$agent = get_userdata( $agent_id );
		if ( ! $agent || ! $agent->user_email ) {
			return;
		}

		$subject_line = (string) ( $ticket['subject'] ?? '' );

		$subject = sprintf(
			/* translators: %s: ticket subject */
			__( 'Ticket assigned to you: %s', 'deskovi' ),
			$subject_line
		);

		$body = sprintf(
			/* translators: 1: ticket subject, 2: dashboard URL */
			__(
				"A support ticket was assigned to you.\n\nSubject: %1\$s\n\nOpen it here: %2\$s",
				'deskovi'
			),
			$subject_line,
			admin_url( 'admin.php?page=' . AdminMenu::PAGE_SLUG )
		);

		$this->dispatch( 'agent_assigned', $ticket, array( $agent->user_email ), $subject, $body );
	}

	/**
	 * Hand a notification to every registered channel. The built-in "email"
	 * channel (wp_mail) is always present; add-ons append their own through
	 * the itsdesk_notification_channels filter. A failing channel never
	 * affects the ticket operation or the other channels.
	 *
	 * @param string               $event      Settings-key style event id (agent_new_ticket, customer_reply, agent_new_reply, agent_assigned).
	 * @param array<string, mixed> $ticket     Ticket.
	 * @param array<int, string>   $recipients Email addresses.
	 * @param string               $subject    Email subject.
	 * @param string               $body       Plain-text body.
	 */
	private function dispatch( string $event, array $ticket, array $recipients, string $subject, string $body ): void {
		/**
		 * Filters the recipient email addresses of a notification.
		 *
		 * @param array<int, string>   $recipients Email addresses.
		 * @param string               $event      Event id.
		 * @param array<string, mixed> $ticket     Ticket.
		 */
		$recipients = (array) apply_filters( 'itsdesk_notification_recipients', $recipients, $event, $ticket );

		$payload = array(
			'event'      => $event,
			'ticket'     => $ticket,
			'recipients' => $recipients,
			'subject'    => $subject,
			'body'       => $body,
		);

		/**
		 * Filters the notification channels. Each channel is a callable that
		 * receives the payload array (event, ticket, recipients, subject, body).
		 *
		 * @param array<string, callable> $channels Channel id => callable.
		 * @param string                  $event    Event id.
		 * @param array<string, mixed>    $ticket   Ticket.
		 */
		$channels = (array) apply_filters(
			'itsdesk_notification_channels',
			array(
				'email' => function ( array $data ): void {
					$this->deliver_email( $data );
				},
			),
			$event,
			$ticket
		);

		foreach ( $channels as $channel_id => $channel ) {
			if ( ! is_callable( $channel ) ) {
				continue;
			}
			try {
				call_user_func( $channel, $payload );
			} catch ( \Throwable $e ) {
				$this->logger->log(
					'Notification',
					sprintf(
						/* translators: %s: notification channel id */
						__( 'Notification channel "%s" failed', 'deskovi' ),
						(string) $channel_id
					),
					'Fail'
				);
			}
		}
	}

	/**
	 * Built-in email channel: one wp_mail() per recipient.
	 *
	 * @param array<string, mixed> $data Channel payload.
	 */
	private function deliver_email( array $data ): void {
		$ticket_subject = (string) ( $data['ticket']['subject'] ?? '' );
		$messages       = (array) ( $data['ticket']['messages'] ?? array() );
		$last_message   = array() === $messages ? array() : end( $messages );

		$context = array(
			'audience' => 'customer_reply' === $data['event'] ? 'customer' : 'agent',
			'message'  => is_array( $last_message ) ? $last_message : array(),
		);

		foreach ( (array) $data['recipients'] as $to ) {
			/**
			 * Filters one outgoing notification email.
			 *
			 * @param array<string, mixed> $mail    Keys: to, subject, body, headers, attachments (absolute file paths).
			 * @param string               $event   Event id.
			 * @param array<string, mixed> $ticket  Ticket.
			 * @param array<string, mixed> $context Keys: audience (customer|agent), message (the message that triggered it).
			 */
			$mail = (array) apply_filters(
				'itsdesk_notification_email',
				array(
					'to'          => (string) $to,
					'subject'     => (string) $data['subject'],
					'body'        => (string) $data['body'],
					'headers'     => array(),
					'attachments' => array(),
				),
				(string) $data['event'],
				(array) $data['ticket'],
				$context
			);

			$recipient = (string) ( $mail['to'] ?? '' );
			if ( '' === trim( $recipient ) ) {
				// An add-on removed the recipient on purpose (for example it sends this mail itself).
				continue;
			}

			$this->send(
				$recipient,
				(string) ( $mail['subject'] ?? '' ),
				(string) ( $mail['body'] ?? '' ),
				$ticket_subject,
				(array) ( $mail['headers'] ?? array() ),
				(array) ( $mail['attachments'] ?? array() )
			);
		}
	}

	/**
	 * Every WP user with the manage_itsdesk capability, email addresses only.
	 *
	 * @return array<int, string>
	 */
	private function agent_emails(): array {
		$users = get_users(
			array(
				'capability' => Capabilities::CAP,
				'orderby'    => 'display_name',
				'order'      => 'ASC',
			)
		);

		$emails = array();
		foreach ( $users as $user ) {
			if ( $user->user_email ) {
				$emails[] = $user->user_email;
			}
		}

		// The shared inbox from setup / Notifications gets the same alerts as the agents.
		$team = NotificationSettings::team_email();
		if ( '' !== $team && ! in_array( strtolower( $team ), array_map( 'strtolower', $emails ), true ) ) {
			$emails[] = $team;
		}

		return $emails;
	}

	/**
	 * Send one email, logging the outcome. Never throws — a failed send must
	 * not affect the ticket operation that triggered it.
	 */
	private function send( string $to, string $subject, string $body, string $ticket_subject, array $headers = array(), array $attachments = array() ): void {
		try {
			$sent = wp_mail( $to, $subject, $body, $headers, $attachments );
		} catch ( \Throwable $e ) {
			$sent = false;
		}

		if ( ! $sent ) {
			$this->logger->log(
				'Notification',
				sprintf(
					/* translators: 1: recipient email, 2: ticket subject */
					__( 'Failed to email %1$s about ticket %2$s', 'deskovi' ),
					$to,
					$ticket_subject
				),
				'Fail'
			);
			return;
		}

		$this->logger->log(
			'Notification',
			sprintf(
				/* translators: 1: recipient email, 2: ticket subject */
				__( 'Emailed %1$s about ticket %2$s', 'deskovi' ),
				$to,
				$ticket_subject
			),
			'OK'
		);
	}

	/**
	 * The customer's answers to the form's extra questions, as lines for an email.
	 *
	 * @param array<string, mixed> $ticket Ticket.
	 */
	private function answers_text( array $ticket ): string {
		$lines = array();
		foreach ( FormFields::from_storage( $ticket['form_answers'] ?? array() ) as $answer ) {
			$lines[] = $answer['label'] . ': ' . $this->excerpt( FormFields::display_value( $answer ) );
		}
		return array() === $lines ? '' : "\n\n" . implode( "\n", $lines );
	}

	/**
	 * Strip tags and truncate to a plain-text excerpt.
	 */
	private function excerpt( string $text, int $length = 200 ): string {
		$plain = trim( wp_strip_all_tags( $text ) );
		if ( mb_strlen( $plain ) <= $length ) {
			return $plain;
		}

		return mb_strimwidth( $plain, 0, $length, '…' );
	}
}
