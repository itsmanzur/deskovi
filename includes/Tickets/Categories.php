<?php
/**
 * Ticket categories.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Tickets;

defined( 'ABSPATH' ) || exit;

/**
 * Built-in categories plus the store's own. The store can hide built-ins and add up to
 * MAX_CUSTOM of its own (option itsdesk_categories). Hidden ones stay valid so existing
 * tickets, filters and rules that use them keep working; they only leave the forms.
 */
final class Categories {

	public const OPTION_KEY = 'itsdesk_categories';

	public const MAX_CUSTOM = 12;

	/**
	 * Built-in category map id => label.
	 *
	 * @return array<string, string>
	 */
	public static function builtin(): array {
		return array(
			'order'    => __( 'Order question', 'deskovi' ),
			'shipping' => __( 'Shipping / tracking', 'deskovi' ),
			'refund'   => __( 'Refund / return', 'deskovi' ),
			'cancel'   => __( 'Cancel request', 'deskovi' ),
			'product'  => __( 'Product question', 'deskovi' ),
			'other'    => __( 'Other', 'deskovi' ),
		);
	}

	/**
	 * Stored configuration.
	 *
	 * @return array{disabled: array<int, string>, custom: array<int, array{id: string, label: string}>}
	 */
	public static function config(): array {
		$stored = get_option( self::OPTION_KEY, array() );
		$stored = is_array( $stored ) ? $stored : array();

		$disabled = array();
		foreach ( (array) ( $stored['disabled'] ?? array() ) as $id ) {
			if ( is_string( $id ) && isset( self::builtin()[ $id ] ) ) {
				$disabled[] = $id;
			}
		}

		$custom = array();
		foreach ( (array) ( $stored['custom'] ?? array() ) as $row ) {
			if ( is_array( $row ) && isset( $row['id'], $row['label'] ) && '' !== (string) $row['label'] ) {
				$custom[] = array(
					'id'    => (string) $row['id'],
					'label' => (string) $row['label'],
				);
			}
		}

		return array(
			'disabled' => array_values( array_unique( $disabled ) ),
			'custom'   => $custom,
		);
	}

	/**
	 * Every category that may appear on a ticket, shown in forms or not.
	 *
	 * @return array<string, string>
	 */
	public static function known(): array {
		$all = self::builtin();
		foreach ( self::config()['custom'] as $row ) {
			$all[ $row['id'] ] = $row['label'];
		}
		return $all;
	}

	/**
	 * Categories offered in forms (customer widget, agent form, add-ons), in order.
	 *
	 * @return array<string, string>
	 */
	public static function all(): array {
		$config = self::config();
		$out    = array();
		foreach ( self::builtin() as $id => $label ) {
			if ( ! in_array( $id, $config['disabled'], true ) ) {
				$out[ $id ] = $label;
			}
		}
		foreach ( $config['custom'] as $row ) {
			$out[ $row['id'] ] = $row['label'];
		}
		if ( empty( $out ) ) {
			// Never leave the form without a choice.
			$out['other'] = self::builtin()['other'];
		}
		return $out;
	}

	/**
	 * Whether category is a known one (shown in forms or hidden).
	 *
	 * @param string $category Category id.
	 */
	public static function is_valid( string $category ): bool {
		return array_key_exists( $category, self::known() );
	}

	/**
	 * Save the configuration.
	 *
	 * @param array<string, mixed> $input {disabled: string[], custom: array<{id?: string, label: string}>}.
	 * @return array{disabled: array<int, string>, custom: array<int, array{id: string, label: string}>}|\WP_Error
	 */
	public static function update( array $input ) {
		$builtin  = self::builtin();
		$disabled = array();
		foreach ( (array) ( $input['disabled'] ?? array() ) as $id ) {
			$id = (string) $id;
			if ( isset( $builtin[ $id ] ) ) {
				$disabled[] = $id;
			}
		}

		$previous = array();
		foreach ( self::config()['custom'] as $row ) {
			$previous[ $row['id'] ] = true;
		}

		$custom = array();
		$used   = $builtin;
		foreach ( (array) ( $input['custom'] ?? array() ) as $row ) {
			if ( ! is_array( $row ) ) {
				continue;
			}
			$label = mb_substr( trim( sanitize_text_field( (string) ( $row['label'] ?? '' ) ) ), 0, 40 );
			if ( '' === $label ) {
				continue;
			}
			$id = sanitize_key( (string) ( $row['id'] ?? '' ) );
			// Keep the id of a category that already exists so tickets keep pointing at it; new ones get one from the label.
			if ( '' === $id || ! isset( $previous[ $id ] ) || isset( $used[ $id ] ) ) {
				$id = self::new_id( $label, $used );
			}
			$used[ $id ] = $label;
			$custom[]    = array(
				'id'    => $id,
				'label' => $label,
			);
		}

		if ( count( $custom ) > self::MAX_CUSTOM ) {
			return new \WP_Error(
				'itsdesk_categories_limit',
				/* translators: %d: maximum number of own categories */
				sprintf( __( 'You can add up to %d categories of your own.', 'deskovi' ), self::MAX_CUSTOM ),
				array( 'status' => 400 )
			);
		}
		if ( count( $disabled ) >= count( $builtin ) && empty( $custom ) ) {
			return new \WP_Error(
				'itsdesk_categories_empty',
				__( 'Keep at least one category for customers to choose.', 'deskovi' ),
				array( 'status' => 400 )
			);
		}

		update_option(
			self::OPTION_KEY,
			array(
				'disabled' => array_values( array_unique( $disabled ) ),
				'custom'   => $custom,
			),
			false
		);

		return self::config();
	}

	/**
	 * Admin listing: built-ins with their on/off state, then the store's own.
	 *
	 * @return array{builtin: array<int, array{id: string, label: string, enabled: bool}>, custom: array<int, array{id: string, label: string}>, max_custom: int}
	 */
	public static function for_admin(): array {
		$config  = self::config();
		$builtin = array();
		foreach ( self::builtin() as $id => $label ) {
			$builtin[] = array(
				'id'      => $id,
				'label'   => $label,
				'enabled' => ! in_array( $id, $config['disabled'], true ),
			);
		}
		return array(
			'builtin'    => $builtin,
			'custom'     => $config['custom'],
			'max_custom' => self::MAX_CUSTOM,
		);
	}

	/**
	 * A fresh id for an own category, made from its label.
	 *
	 * @param string                $label Label.
	 * @param array<string, string> $used  Ids already taken.
	 */
	private static function new_id( string $label, array $used ): string {
		$base = 'c_' . substr( sanitize_key( str_replace( ' ', '_', remove_accents( $label ) ) ), 0, 30 );
		if ( 'c_' === $base ) {
			$base = 'c_' . substr( md5( $label ), 0, 8 );
		}
		$id = $base;
		$n  = 2;
		while ( isset( $used[ $id ] ) ) {
			$id = $base . '_' . $n;
			++$n;
		}
		return $id;
	}
}
