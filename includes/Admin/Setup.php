<?php
/**
 * First-run setup state.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Admin;

defined( 'ABSPATH' ) || exit;

use Itsdesk\Tickets\TicketRepository;

/**
 * Whether the Overview shows the three-step setup (widget, notification address, categories).
 * New installs see it until they finish or skip it; sites that were already in use never do.
 */
final class Setup {

	public const OPTION_KEY = 'itsdesk_setup';

	public const DONE = 'done';

	public const DISMISSED = 'dismissed';

	/**
	 * 'pending', 'done' or 'dismissed'.
	 */
	public static function state(): string {
		/**
		 * Filters the first-run setup state: 'pending' shows it, 'done' or 'dismissed' hides it
		 * (agencies that preconfigure stores can return 'done').
		 *
		 * @param string $state Computed state.
		 */
		$state = (string) apply_filters( 'itsdesk_setup_state', self::computed_state() );
		return in_array( $state, array( 'pending', self::DONE, self::DISMISSED ), true ) ? $state : self::DONE;
	}

	/**
	 * State from the stored option and the signs of an existing install.
	 */
	private static function computed_state(): string {
		$stored = get_option( self::OPTION_KEY, '' );
		if ( self::DONE === $stored || self::DISMISSED === $stored ) {
			return $stored;
		}

		if ( self::already_in_use() ) {
			// Upgrading stores configured Deskovi long ago: do not greet them with a wizard.
			update_option( self::OPTION_KEY, self::DONE, false );
			return self::DONE;
		}

		return 'pending';
	}

	/**
	 * Record that the owner finished or skipped the setup.
	 *
	 * @param string $state 'done' or 'dismissed'.
	 */
	public static function set( string $state ): bool {
		if ( self::DONE !== $state && self::DISMISSED !== $state ) {
			return false;
		}
		update_option( self::OPTION_KEY, $state, false );
		return true;
	}

	/**
	 * Signs of a store that already used Deskovi before the setup existed.
	 */
	private static function already_in_use(): bool {
		if ( false !== get_option( \Itsdesk\Widget\Settings::OPTION_KEY, false ) ) {
			return true;
		}
		if ( false !== get_option( \Itsdesk\Tickets\NotificationSettings::OPTION_KEY, false ) ) {
			return true;
		}
		return ( new TicketRepository() )->has_any();
	}
}
