<?php
/**
 * Extra questions customers answer on the new ticket form.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Tickets;

defined( 'ABSPATH' ) || exit;

use WP_Error;

/**
 * The store defines a few fields (text, dropdown, checkbox); customers fill them in when they open
 * a ticket. The answers are copied onto the ticket with each field's name at that moment, so
 * renaming or removing a field later never changes or loses what a customer wrote.
 */
final class FormFields {

	public const OPTION_KEY = 'itsdesk_form_fields';

	public const TYPES = array( 'text', 'select', 'checkbox' );

	public const MAX_FIELDS = 8;

	public const MAX_OPTIONS = 20;

	public const MAX_VALUE = 500;

	/**
	 * The fields on the form, in order, including any an add-on adds.
	 *
	 * @return array<int, array{id: string, label: string, type: string, options: array<int, string>, required: bool}>
	 */
	public static function get(): array {
		$saved = self::saved();

		/**
		 * Filters the fields shown on the new ticket form.
		 *
		 * @param array<int, array<string, mixed>> $fields Fields (id, label, type, options, required).
		 */
		$filtered = apply_filters( 'itsdesk_form_fields', $saved );
		if ( ! is_array( $filtered ) ) {
			return $saved;
		}

		$out = array();
		foreach ( $filtered as $field ) {
			$clean = self::field_from( $field );
			if ( null !== $clean ) {
				$out[] = $clean;
			}
		}
		return $out;
	}

	/**
	 * The fields the store saved in the editor (without add-on fields).
	 *
	 * @return array<int, array{id: string, label: string, type: string, options: array<int, string>, required: bool}>
	 */
	public static function saved(): array {
		$stored = get_option( self::OPTION_KEY, array() );
		$out    = array();
		foreach ( is_array( $stored ) ? $stored : array() as $field ) {
			$clean = self::field_from( $field );
			if ( null !== $clean ) {
				$out[] = $clean;
			}
		}
		return $out;
	}

	/**
	 * One well-formed field, or null.
	 *
	 * @param mixed $field Raw field.
	 * @return array{id: string, label: string, type: string, options: array<int, string>, required: bool}|null
	 */
	private static function field_from( $field ): ?array {
		if ( ! is_array( $field ) || ! isset( $field['id'], $field['label'], $field['type'] ) || ! in_array( $field['type'], self::TYPES, true ) ) {
			return null;
		}
		return array(
			'id'       => (string) $field['id'],
			'label'    => (string) $field['label'],
			'type'     => (string) $field['type'],
			'options'  => array_values( array_map( 'strval', (array) ( $field['options'] ?? array() ) ) ),
			'required' => ! empty( $field['required'] ),
		);
	}

	/**
	 * Check a new list of fields from the editor. An existing field keeps its id; a new one gets an
	 * id from its name.
	 *
	 * @param array<int, mixed> $in Raw fields.
	 * @return array<int, array{id: string, label: string, type: string, options: array<int, string>, required: bool}>|WP_Error
	 */
	public static function normalize( array $in ) {
		if ( count( $in ) > self::MAX_FIELDS ) {
			return new WP_Error(
				'itsdesk_form_fields_max',
				sprintf(
					/* translators: %d: maximum number of fields */
					__( 'You can add up to %d fields.', 'deskovi' ),
					self::MAX_FIELDS
				),
				array( 'status' => 400 )
			);
		}

		$current = array();
		foreach ( self::saved() as $field ) {
			$current[ $field['id'] ] = true;
		}

		$out    = array();
		$ids    = array();
		$labels = array();
		foreach ( array_values( $in ) as $raw ) {
			$raw   = is_array( $raw ) ? $raw : array();
			$label = self::cut( trim( sanitize_text_field( (string) ( $raw['label'] ?? '' ) ) ), 60 );
			if ( '' === $label ) {
				return new WP_Error( 'itsdesk_form_fields_label', __( 'Give every field a question.', 'deskovi' ), array( 'status' => 400 ) );
			}
			$key = function_exists( 'mb_strtolower' ) ? mb_strtolower( $label ) : strtolower( $label );
			if ( isset( $labels[ $key ] ) ) {
				return new WP_Error( 'itsdesk_form_fields_duplicate', __( 'Two fields ask the same question.', 'deskovi' ), array( 'status' => 400 ) );
			}
			$labels[ $key ] = true;

			$type = (string) ( $raw['type'] ?? 'text' );
			if ( ! in_array( $type, self::TYPES, true ) ) {
				return new WP_Error( 'itsdesk_form_fields_type', __( 'Choose a type for every field.', 'deskovi' ), array( 'status' => 400 ) );
			}

			$id = sanitize_key( (string) ( $raw['id'] ?? '' ) );
			if ( '' === $id || ! isset( $current[ $id ] ) || isset( $ids[ $id ] ) ) {
				$id = self::new_id( $label, $ids, $current );
			}
			$ids[ $id ] = true;

			$options = array();
			if ( 'select' === $type ) {
				foreach ( (array) ( $raw['options'] ?? array() ) as $option ) {
					$option = self::cut( trim( sanitize_text_field( (string) $option ) ), 60 );
					if ( '' !== $option && ! in_array( $option, $options, true ) ) {
						$options[] = $option;
					}
				}
				if ( array() === $options || count( $options ) > self::MAX_OPTIONS ) {
					return new WP_Error(
						'itsdesk_form_fields_options',
						sprintf(
							/* translators: 1: field question, 2: maximum number of choices */
							__( 'A dropdown needs between 1 and %2$d choices ("%1$s").', 'deskovi' ),
							$label,
							self::MAX_OPTIONS
						),
						array( 'status' => 400 )
					);
				}
			}

			$out[] = array(
				'id'       => $id,
				'label'    => $label,
				'type'     => $type,
				'options'  => $options,
				'required' => ! empty( $raw['required'] ),
			);
		}

		return $out;
	}

	/**
	 * Save fields that passed normalize().
	 *
	 * @param array<int, array<string, mixed>> $fields Fields.
	 */
	public static function save( array $fields ): void {
		update_option( self::OPTION_KEY, array_values( $fields ), false );
	}

	/**
	 * Check what a customer sent and turn it into the answers stored on the ticket.
	 * Fields that are not defined (any more) are ignored; empty answers are not stored.
	 *
	 * @param array<string, mixed> $raw              Field id => value.
	 * @param bool                 $enforce_required Refuse a missing answer to a required field (customer forms).
	 * @return array<int, array{id: string, label: string, type: string, value: string}>|WP_Error
	 */
	public static function answers( array $raw, bool $enforce_required ) {
		$out = array();
		foreach ( self::get() as $field ) {
			$value = self::clean_value( $field, $raw[ $field['id'] ] ?? '' );
			if ( null === $value ) {
				return new WP_Error(
					'itsdesk_form_field_invalid',
					sprintf(
						/* translators: %s: field question */
						__( 'The answer to "%s" is not valid.', 'deskovi' ),
						$field['label']
					),
					array( 'status' => 400 )
				);
			}
			if ( '' === $value ) {
				if ( $enforce_required && $field['required'] ) {
					return new WP_Error(
						'itsdesk_form_field_required',
						sprintf(
							/* translators: %s: question on the ticket form */
							__( 'Please answer "%s".', 'deskovi' ),
							$field['label']
						),
						array( 'status' => 400 )
					);
				}
				continue;
			}
			$out[] = array(
				'id'    => $field['id'],
				'label' => $field['label'],
				'type'  => $field['type'],
				'value' => $value,
			);
		}

		return $out;
	}

	/**
	 * Answers stored on a ticket, cleaned for output (old rows, add-on data).
	 *
	 * @param mixed $stored Decoded column value.
	 * @return array<int, array{id: string, label: string, type: string, value: string}>
	 */
	public static function from_storage( $stored ): array {
		$out = array();
		foreach ( is_array( $stored ) ? $stored : array() as $answer ) {
			if ( ! is_array( $answer ) || ! isset( $answer['label'], $answer['value'] ) ) {
				continue;
			}
			$out[] = array(
				'id'    => (string) ( $answer['id'] ?? '' ),
				'label' => (string) $answer['label'],
				'type'  => (string) ( $answer['type'] ?? 'text' ),
				'value' => (string) $answer['value'],
			);
		}
		return $out;
	}

	/**
	 * Answers of a merged ticket added to the ticket that stays. Where both answered the same
	 * field, the ticket that stays keeps its own answer.
	 *
	 * @param array<int, array<string, string>> $target Answers of the ticket that stays.
	 * @param array<int, array<string, string>> $source Answers of the merged ticket.
	 * @return array<int, array<string, string>>
	 */
	public static function merge( array $target, array $source ): array {
		$seen = array();
		foreach ( $target as $answer ) {
			$seen[ (string) ( $answer['id'] ?? '' ) . '|' . (string) ( $answer['label'] ?? '' ) ] = true;
		}
		foreach ( $source as $answer ) {
			$key = (string) ( $answer['id'] ?? '' ) . '|' . (string) ( $answer['label'] ?? '' );
			if ( ! isset( $seen[ $key ] ) ) {
				$target[]     = $answer;
				$seen[ $key ] = true;
			}
		}
		return $target;
	}

	/**
	 * An answer as people read it ("Yes" for a ticked checkbox).
	 *
	 * @param array<string, string> $answer Answer.
	 */
	public static function display_value( array $answer ): string {
		if ( 'checkbox' === ( $answer['type'] ?? '' ) ) {
			return __( 'Yes', 'deskovi' );
		}
		return (string) ( $answer['value'] ?? '' );
	}

	/**
	 * A clean value for a field: '' when empty, null when it does not fit the field.
	 *
	 * @param array<string, mixed> $field Field.
	 * @param mixed                $raw   What was sent.
	 */
	private static function clean_value( array $field, $raw ): ?string {
		if ( is_bool( $raw ) ) {
			$raw = $raw ? '1' : '';
		}
		if ( null === $raw ) {
			return '';
		}
		if ( ! is_scalar( $raw ) ) {
			return null;
		}
		$value = trim( (string) $raw );
		if ( '' === $value ) {
			return '';
		}

		switch ( $field['type'] ) {
			case 'text':
				return self::cut( sanitize_text_field( $value ), self::MAX_VALUE );
			case 'select':
				return in_array( $value, (array) $field['options'], true ) ? $value : null;
			case 'checkbox':
				$lower = strtolower( $value );
				if ( in_array( $lower, array( '1', 'true', 'yes', 'on' ), true ) ) {
					return '1';
				}
				return in_array( $lower, array( '0', 'false', 'no', 'off' ), true ) ? '' : null;
		}

		return null;
	}

	/**
	 * A new id from the question: lower-case letters, digits and underscores, unique in the list.
	 *
	 * @param string              $label   Question.
	 * @param array<string, bool> $taken   Ids already used in this list.
	 * @param array<string, bool> $current Ids of the saved fields.
	 */
	private static function new_id( string $label, array $taken, array $current ): string {
		$slug = strtolower( (string) preg_replace( '/[^a-z0-9]+/i', '_', remove_accents( $label ) ) );
		$slug = trim( substr( $slug, 0, 24 ), '_' );
		$slug = 'f_' . ( '' === $slug ? substr( md5( $label ), 0, 8 ) : $slug );
		$id   = $slug;
		$n    = 2;
		while ( isset( $taken[ $id ] ) || isset( $current[ $id ] ) ) {
			$id = $slug . '_' . $n;
			++$n;
		}
		return $id;
	}

	/**
	 * Cut a string to a number of characters.
	 *
	 * @param string $value Value.
	 * @param int    $max   Characters.
	 */
	private static function cut( string $value, int $max ): string {
		return function_exists( 'mb_substr' ) ? mb_substr( $value, 0, $max ) : substr( $value, 0, $max );
	}
}
