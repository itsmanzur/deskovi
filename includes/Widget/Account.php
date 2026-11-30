<?php
/**
 * Support tab in WooCommerce My Account and "Get help" links on orders.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Widget;

defined( 'ABSPATH' ) || exit;

/**
 * Adds a My Account endpoint that shows the customer's tickets inline (the same
 * panel as the storefront widget, mounted in the page), plus a "Get help" action
 * on every order in My Account that opens a new ticket already linked to it.
 */
final class Account {

	/**
	 * Option that remembers which endpoint the rewrite rules were last flushed for.
	 */
	public const REWRITE_OPTION = 'itsdesk_account_rewrite';

	/**
	 * Query argument that carries the order to start a ticket for.
	 * Not "order": that is a public WordPress query var (sort order).
	 */
	public const ORDER_ARG = 'dk_order';

	/**
	 * Endpoint slug under My Account.
	 */
	public static function endpoint(): string {
		/**
		 * Filters the My Account endpoint slug of the Support tab.
		 *
		 * @param string $slug Endpoint slug. Default 'support'.
		 */
		$slug = sanitize_title( (string) apply_filters( 'itsdesk_account_endpoint', 'support' ) );
		return '' !== $slug ? $slug : 'support';
	}

	/**
	 * Whether the Support tab and order links are switched on.
	 */
	public static function enabled(): bool {
		$settings = ( new Settings() )->get();
		return ! empty( $settings['account_portal'] );
	}

	/**
	 * Whether the current request is the Support tab.
	 */
	public static function is_support_page(): bool {
		return self::enabled()
			&& function_exists( 'is_account_page' )
			&& function_exists( 'is_wc_endpoint_url' )
			&& is_account_page()
			&& is_wc_endpoint_url( self::endpoint() );
	}

	/**
	 * URL of the Support tab, optionally starting a ticket for one order.
	 *
	 * @param int $order_id Order to preselect, or 0.
	 */
	public static function url( int $order_id = 0 ): string {
		$url = wc_get_account_endpoint_url( self::endpoint() );
		return $order_id > 0 ? add_query_arg( self::ORDER_ARG, $order_id, $url ) : $url;
	}

	/**
	 * Register hooks.
	 */
	public function register(): void {
		add_action( 'init', array( $this, 'maybe_flush_rewrites' ), 99 );

		if ( ! self::enabled() ) {
			return;
		}

		$slug = self::endpoint();
		add_filter( 'woocommerce_get_query_vars', array( $this, 'add_query_var' ) );
		add_filter( 'woocommerce_account_menu_items', array( $this, 'add_menu_item' ) );
		add_filter( 'woocommerce_endpoint_' . $slug . '_title', array( $this, 'endpoint_title' ) );
		add_action( 'woocommerce_account_' . $slug . '_endpoint', array( $this, 'render' ) );
		add_filter( 'woocommerce_my_account_my_orders_actions', array( $this, 'add_order_action' ), 10, 2 );
		add_action( 'woocommerce_order_details_after_order_table', array( $this, 'render_order_button' ) );
	}

	/**
	 * Flush rewrite rules once when the endpoint is added, renamed or removed.
	 */
	public function maybe_flush_rewrites(): void {
		$want = self::enabled() ? self::endpoint() : '';
		if ( get_option( self::REWRITE_OPTION, null ) === $want ) {
			return;
		}
		flush_rewrite_rules( false );
		update_option( self::REWRITE_OPTION, $want, false );
	}

	/**
	 * Register the endpoint with WooCommerce (it adds the rewrite endpoint).
	 *
	 * @param array<string, string> $vars Query vars.
	 * @return array<string, string>
	 */
	public function add_query_var( $vars ): array {
		$vars                    = is_array( $vars ) ? $vars : array();
		$vars[ self::endpoint() ] = self::endpoint();
		return $vars;
	}

	/**
	 * Add "Support" to the My Account menu, before "Log out".
	 *
	 * @param array<string, string> $items Menu items.
	 * @return array<string, string>
	 */
	public function add_menu_item( $items ): array {
		$items = is_array( $items ) ? $items : array();
		$label = __( 'Support', 'deskovi' );
		$slug  = self::endpoint();

		if ( ! isset( $items['customer-logout'] ) ) {
			$items[ $slug ] = $label;
			return $items;
		}

		$out = array();
		foreach ( $items as $key => $value ) {
			if ( 'customer-logout' === $key ) {
				$out[ $slug ] = $label;
			}
			$out[ $key ] = $value;
		}
		return $out;
	}

	/**
	 * Page title of the endpoint.
	 *
	 * @param string $title Title.
	 */
	public function endpoint_title( $title ): string {
		return __( 'Support', 'deskovi' );
	}

	/**
	 * Order id from the request, only when it belongs to the current customer.
	 */
	private function requested_order(): int {
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Read-only preselection; ownership is checked below and again by the REST API.
		$order_id = isset( $_GET[ self::ORDER_ARG ] ) ? absint( wp_unslash( $_GET[ self::ORDER_ARG ] ) ) : 0;
		if ( $order_id <= 0 || ! $this->owns( $order_id ) ) {
			return 0;
		}
		return $order_id;
	}

	/**
	 * Whether the logged-in customer owns an order.
	 *
	 * @param int $order_id Order id.
	 */
	private function owns( int $order_id ): bool {
		if ( ! is_user_logged_in() || ! function_exists( 'wc_get_order' ) ) {
			return false;
		}
		$order = wc_get_order( $order_id );
		return $order instanceof \WC_Order && (int) $order->get_customer_id() === get_current_user_id();
	}

	/**
	 * Endpoint content: the support panel, mounted inline by the widget script.
	 */
	public function render(): void {
		$order_id = $this->requested_order();
		echo '<div class="itsdesk-account">';
		printf(
			'<deskovi-support data-inline="1" data-order="%d"></deskovi-support>',
			(int) $order_id
		);
		echo '<noscript><p>' . esc_html__( 'Please turn on JavaScript to see and send support messages.', 'deskovi' ) . '</p></noscript>';
		echo '</div>';
	}

	/**
	 * "Get help" in the actions column of My Account → Orders.
	 *
	 * @param array<string, array{url: string, name: string}> $actions Actions.
	 * @param \WC_Order|mixed                                  $order   Order.
	 * @return array<string, array{url: string, name: string}>
	 */
	public function add_order_action( $actions, $order ): array {
		$actions = is_array( $actions ) ? $actions : array();
		if ( ! $order instanceof \WC_Order ) {
			return $actions;
		}
		$actions['deskovi-help'] = array(
			'url'  => self::url( (int) $order->get_id() ),
			'name' => __( 'Get help', 'deskovi' ),
		);
		return $actions;
	}

	/**
	 * "Get help with this order" under the order table on My Account → View order.
	 *
	 * @param \WC_Order|mixed $order Order.
	 */
	public function render_order_button( $order ): void {
		if ( ! $order instanceof \WC_Order ) {
			return;
		}
		if ( ! function_exists( 'is_wc_endpoint_url' ) || ! is_wc_endpoint_url( 'view-order' ) ) {
			return;
		}
		if ( ! $this->owns( (int) $order->get_id() ) ) {
			return;
		}
		printf(
			'<p class="itsdesk-order-help"><a class="woocommerce-button button" href="%s">%s</a></p>',
			esc_url( self::url( (int) $order->get_id() ) ),
			esc_html__( 'Get help with this order', 'deskovi' )
		);
	}
}
