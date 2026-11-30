<?php
/**
 * Support panel embedded in a page: [deskovi_support] shortcode and the "Deskovi support" block.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Widget;

defined( 'ABSPATH' ) || exit;

/**
 * Lets a store build its own Support page. The shortcode and the block print the same
 * inline panel the My Account Support tab uses: logged-in customers see their tickets,
 * guests can log in or continue with their order number and billing email.
 */
final class Embed {

	public const SHORTCODE = 'deskovi_support';

	public const BLOCK = 'deskovi/support';

	public const EDITOR_HANDLE = 'itsdesk-blocks';

	/**
	 * Views a page may start on.
	 */
	private const VIEWS = array( 'tickets', 'new' );

	/**
	 * Register hooks.
	 */
	public function register(): void {
		add_shortcode( self::SHORTCODE, array( $this, 'render_shortcode' ) );
		add_action( 'init', array( $this, 'register_block' ) );
	}

	/**
	 * The custom element the widget script mounts inline.
	 *
	 * @param int    $order_id Order to start a ticket for (already checked by the caller), or 0.
	 * @param string $view     'tickets' (list) or 'new' (new-ticket form).
	 */
	public static function markup( int $order_id = 0, string $view = 'tickets' ): string {
		$view = in_array( $view, self::VIEWS, true ) ? $view : 'tickets';
		return sprintf(
			'<deskovi-support data-inline="1" data-order="%d" data-view="%s"></deskovi-support>',
			$order_id,
			esc_attr( $view )
		) . '<noscript><p>' . esc_html__( 'Please turn on JavaScript to see and send support messages.', 'deskovi' ) . '</p></noscript>';
	}

	/**
	 * [deskovi_support view="tickets|new"]
	 *
	 * @param array<string, string>|string $atts Shortcode attributes.
	 */
	public function render_shortcode( $atts ): string {
		$atts = shortcode_atts( array( 'view' => 'tickets' ), is_array( $atts ) ? $atts : array(), self::SHORTCODE );
		return '<div class="itsdesk-embed">' . $this->render( (string) $atts['view'] ) . '</div>';
	}

	/**
	 * Server render of the block.
	 *
	 * @param array<string, mixed> $attributes Block attributes.
	 */
	public function render_block( $attributes ): string {
		$view    = is_array( $attributes ) && isset( $attributes['view'] ) ? (string) $attributes['view'] : 'tickets';
		$wrapper = function_exists( 'get_block_wrapper_attributes' ) ? get_block_wrapper_attributes( array( 'class' => 'itsdesk-embed' ) ) : 'class="itsdesk-embed"';
		return '<div ' . $wrapper . '>' . $this->render( $view ) . '</div>';
	}

	/**
	 * Load the widget script for this page and return the element.
	 *
	 * @param string $view Start view.
	 */
	private function render( string $view ): string {
		if ( is_admin() || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
			// Editor previews and REST renders get the element only; nothing to enqueue there.
			return self::markup( 0, $view );
		}
		$redirect = is_singular() ? (string) get_permalink() : '';
		( new Frontend() )->enqueue_assets( $redirect );
		return self::markup( 0, $view );
	}

	/**
	 * Register the block and its editor script (built to assets/admin/blocks.js).
	 */
	public function register_block(): void {
		if ( ! function_exists( 'register_block_type' ) ) {
			return;
		}

		$script = ITSDESK_PATH . 'assets/admin/blocks.js';
		$args   = array(
			'api_version'     => 3,
			'title'           => __( 'Deskovi support', 'deskovi' ),
			'category'        => 'widgets',
			'attributes'      => array(
				'view' => array(
					'type'    => 'string',
					'enum'    => self::VIEWS,
					'default' => 'tickets',
				),
			),
			'supports'        => array(
				'html'  => false,
				'align' => array( 'wide', 'full' ),
			),
			'render_callback' => array( $this, 'render_block' ),
		);

		if ( is_readable( $script ) ) {
			$asset_file = ITSDESK_PATH . 'assets/admin/blocks.asset.php';
			$asset      = is_readable( $asset_file )
				? require $asset_file
				: array(
					'dependencies' => array( 'wp-blocks', 'wp-block-editor', 'wp-components', 'wp-element', 'wp-i18n' ),
					'version'      => ITSDESK_VERSION,
				);
			wp_register_script(
				self::EDITOR_HANDLE,
				ITSDESK_URL . 'assets/admin/blocks.js',
				(array) ( $asset['dependencies'] ?? array() ),
				(string) ( $asset['version'] ?? ITSDESK_VERSION ),
				true
			);
			wp_set_script_translations( self::EDITOR_HANDLE, 'deskovi', ITSDESK_PATH . 'languages' );
			$args['editor_script_handles'] = array( self::EDITOR_HANDLE );
		}

		register_block_type( self::BLOCK, $args );
	}
}
