<?php
/**
 * Email notification toggles.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Tickets;

defined( 'ABSPATH' ) || exit;

/**
 * Which ticket-event emails are enabled — all local wp_mail(), no external service.
 */
final class NotificationSettings {

	public const OPTION_KEY = 'itsdesk_notification_settings';

	/**
	 * Extra address (for example a shared support inbox) that gets the same alerts as the agents.
	 */
	public const TEAM_EMAIL_KEY = 'itsdesk_team_email';

	/**
	 * The extra alert address, or ''.
	 */
	public static function team_email(): string {
		$email = sanitize_email( (string) get_option( self::TEAM_EMAIL_KEY, '' ) );
		return is_email( $email ) ? $email : '';
	}

	/**
	 * Save the extra alert address ('' clears it).
	 *
	 * @param string $email Address.
	 * @return string|\WP_Error Saved address.
	 */
	public static function set_team_email( string $email ) {
		$raw   = trim( $email );
		$email = sanitize_email( $raw );
		// sanitize_email() turns a typo into '', which would silently clear the address.
		if ( '' !== $raw && ( '' === $email || ! is_email( $email ) ) ) {
			return new \WP_Error(
				'itsdesk_team_email_invalid',
				__( 'Please enter a valid email address.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}
		update_option( self::TEAM_EMAIL_KEY, $email, false );
		return $email;
	}

	/**
	 * Defaults — every notification on by default.
	 *
	 * @return array<string, bool>
	 */
	public static function defaults(): array {
		$defaults = array(
			'agent_new_ticket' => true,
			'agent_new_reply'  => true,
			'customer_reply'   => true,
			'agent_assigned'   => true,
		);

		/**
		 * Filters the notification toggles and their defaults. Keys added here
		 * become storable through update() (it accepts only keys listed in defaults()).
		 *
		 * @param array<string, bool> $defaults Toggle id => default.
		 */
		return (array) apply_filters( 'itsdesk_notification_settings_defaults', $defaults );
	}

	/**
	 * Get settings.
	 *
	 * @return array<string, bool>
	 */
	public function get(): array {
		$stored = get_option( self::OPTION_KEY, array() );
		if ( ! is_array( $stored ) ) {
			$stored = array();
		}

		return array_merge( self::defaults(), $stored );
	}

	/**
	 * Update settings (partial — only provided keys change).
	 *
	 * @param array<string, mixed> $input Raw input.
	 * @return array<string, bool>
	 */
	public function update( array $input ): array {
		$current = $this->get();

		foreach ( array_keys( self::defaults() ) as $key ) {
			if ( array_key_exists( $key, $input ) ) {
				$current[ $key ] = (bool) $input[ $key ];
			}
		}

		update_option( self::OPTION_KEY, $current, false );

		return $current;
	}
}
