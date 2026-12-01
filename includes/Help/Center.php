<?php
/**
 * The public help page: [deskovi_help] shortcode, the "Deskovi help center" block and the
 * "Deskovi help search" block.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Help;

defined( 'ABSPATH' ) || exit;

use Itsdesk\Widget\Embed;
use WP_Post;

/**
 * Plain server-rendered HTML that inherits the theme's fonts and colours, works without
 * JavaScript and in classic and block themes alike. Search words and the chosen topic travel
 * in the address (help_q, help_topic), so results can be bookmarked and shared.
 */
final class Center {

	public const SHORTCODE = 'deskovi_help';

	public const BLOCK = 'deskovi/help';

	public const SEARCH_BLOCK = 'deskovi/help-search';

	public const STYLE = 'itsdesk-help';

	public const QUERY_ARG = 'help_q';

	public const TOPIC_ARG = 'help_topic';

	/**
	 * Register hooks.
	 */
	public function register(): void {
		add_shortcode( self::SHORTCODE, array( $this, 'render_shortcode' ) );
		// After Embed (priority 10) so the shared editor script is already registered.
		add_action( 'init', array( $this, 'register_blocks' ), 20 );
	}

	/**
	 * Register the stylesheet and both blocks.
	 */
	public function register_blocks(): void {
		wp_register_style( self::STYLE, ITSDESK_URL . 'assets/help/help.css', array(), ITSDESK_VERSION );

		if ( ! function_exists( 'register_block_type' ) ) {
			return;
		}

		$editor = wp_script_is( Embed::EDITOR_HANDLE, 'registered' ) ? array( Embed::EDITOR_HANDLE ) : array();
		$common = array(
			'api_version'           => 3,
			'category'              => 'widgets',
			'style_handles'         => array( self::STYLE ),
			'editor_script_handles' => $editor,
		);

		register_block_type(
			self::BLOCK,
			$common + array(
				'title'           => __( 'Deskovi help center', 'deskovi' ),
				'supports'        => array(
					'html'  => false,
					'align' => array( 'wide', 'full' ),
				),
				'render_callback' => array( $this, 'render_block' ),
			)
		);

		register_block_type(
			self::SEARCH_BLOCK,
			$common + array(
				'title'           => __( 'Deskovi help search', 'deskovi' ),
				'supports'        => array(
					'html'  => false,
					'align' => array( 'wide', 'full' ),
				),
				'render_callback' => array( $this, 'render_search_block' ),
			)
		);
	}

	/**
	 * Load the stylesheet (shortcode and article pages; blocks load it themselves).
	 */
	public static function enqueue_style(): void {
		if ( ! wp_style_is( self::STYLE, 'registered' ) ) {
			wp_register_style( self::STYLE, ITSDESK_URL . 'assets/help/help.css', array(), ITSDESK_VERSION );
		}
		wp_enqueue_style( self::STYLE );
	}

	/**
	 * [deskovi_help]
	 */
	public function render_shortcode(): string {
		self::enqueue_style();

		return '<div class="itsdesk-help-wrap">' . $this->render_center() . '</div>';
	}

	/**
	 * Server render of the help center block.
	 */
	public function render_block(): string {
		$wrapper = function_exists( 'get_block_wrapper_attributes' ) ? get_block_wrapper_attributes( array( 'class' => 'itsdesk-help-wrap' ) ) : 'class="itsdesk-help-wrap"';

		return '<div ' . $wrapper . '>' . $this->render_center() . '</div>';
	}

	/**
	 * Server render of the search block: a search box that opens the help page.
	 */
	public function render_search_block(): string {
		$url = Articles::page_url();
		if ( '' === $url ) {
			return '';
		}
		$wrapper = function_exists( 'get_block_wrapper_attributes' ) ? get_block_wrapper_attributes( array( 'class' => 'itsdesk-help-wrap' ) ) : 'class="itsdesk-help-wrap"';

		return '<div ' . $wrapper . '><div class="dk-help">' . self::search_form( $url, '' ) . '</div></div>';
	}

	/**
	 * The help page: search results, one topic, or every topic.
	 */
	private function render_center(): string {
		$base  = self::base_url();
		// phpcs:disable WordPress.Security.NonceVerification.Recommended -- public, read-only search and filter.
		$terms = isset( $_GET[ self::QUERY_ARG ] ) ? Articles::clean_terms( sanitize_text_field( wp_unslash( (string) $_GET[ self::QUERY_ARG ] ) ) ) : '';
		$topic = isset( $_GET[ self::TOPIC_ARG ] ) ? sanitize_title( wp_unslash( (string) $_GET[ self::TOPIC_ARG ] ) ) : '';
		// phpcs:enable WordPress.Security.NonceVerification.Recommended

		$html = '<div class="dk-help">' . self::search_form( $base, $terms );

		if ( '' !== $terms ) {
			$html .= $this->results( $terms, $base );
		} elseif ( '' !== $topic ) {
			$html .= $this->topic_page( $topic, $base );
		} else {
			$html .= $this->home( $base );
		}

		return $html . self::contact_box() . '</div>';
	}

	/**
	 * Every topic with its first articles, then the articles without a topic.
	 *
	 * @param string $base Help page address.
	 */
	private function home( string $base ): string {
		$html  = '';
		$cards = '';

		foreach ( Articles::topics() as $term ) {
			$list = Articles::in_topic( (int) $term->term_id, Articles::PER_TOPIC );
			if ( array() === $list['posts'] ) {
				continue;
			}
			$cards .= '<section class="dk-help__topic"><h2 class="dk-help__topic-title"><a href="' . esc_url( self::topic_url( $term->slug, $base ) ) . '">' . esc_html( $term->name ) . '</a></h2>';
			if ( '' !== trim( (string) $term->description ) ) {
				$cards .= '<p class="dk-help__topic-desc">' . esc_html( wp_strip_all_tags( (string) $term->description ) ) . '</p>';
			}
			$cards .= self::list_links( $list['posts'] );
			if ( $list['total'] > count( $list['posts'] ) ) {
				$cards .= '<a class="dk-help__more" href="' . esc_url( self::topic_url( $term->slug, $base ) ) . '">' . esc_html(
					sprintf(
						/* translators: %d: number of articles in the topic */
						_n( 'See all %d article', 'See all %d articles', $list['total'], 'deskovi' ),
						$list['total']
					)
				) . '</a>';
			}
			$cards .= '</section>';
		}

		if ( '' !== $cards ) {
			$html .= '<div class="dk-help__topics">' . $cards . '</div>';
		}

		$loose = Articles::in_topic( 0, Articles::MAX_IN_TOPIC );
		if ( array() !== $loose['posts'] ) {
			$html .= '<section class="dk-help__section">';
			if ( '' !== $cards ) {
				$html .= '<h2 class="dk-help__heading">' . esc_html__( 'Other articles', 'deskovi' ) . '</h2>';
			}
			$html .= self::list_links( $loose['posts'] ) . '</section>';
		}

		if ( '' === $html ) {
			$html = '<p class="dk-help__empty">' . esc_html__( 'No help articles yet.', 'deskovi' ) . '</p>';
		}

		return $html;
	}

	/**
	 * All articles of one topic.
	 *
	 * @param string $slug Topic slug.
	 * @param string $base Help page address.
	 */
	private function topic_page( string $slug, string $base ): string {
		$term = get_term_by( 'slug', $slug, Articles::TAXONOMY );
		$back = '<p class="dk-help__back"><a href="' . esc_url( $base ) . '">' . esc_html__( '← All topics', 'deskovi' ) . '</a></p>';

		if ( ! $term instanceof \WP_Term ) {
			return $back . '<p class="dk-help__empty">' . esc_html__( 'This topic was not found.', 'deskovi' ) . '</p>';
		}

		$list = Articles::in_topic( (int) $term->term_id, Articles::MAX_IN_TOPIC );
		$html = $back . '<section class="dk-help__section"><h2 class="dk-help__heading">' . esc_html( $term->name ) . '</h2>';
		if ( '' !== trim( (string) $term->description ) ) {
			$html .= '<p class="dk-help__topic-desc">' . esc_html( wp_strip_all_tags( (string) $term->description ) ) . '</p>';
		}

		return $html . ( array() !== $list['posts'] ? self::list_links( $list['posts'], true ) : '<p class="dk-help__empty">' . esc_html__( 'No articles in this topic yet.', 'deskovi' ) . '</p>' ) . '</section>';
	}

	/**
	 * Search results.
	 *
	 * @param string $terms Search words.
	 * @param string $base  Help page address.
	 */
	private function results( string $terms, string $base ): string {
		$found = Articles::search( $terms );
		$html  = '<p class="dk-help__back"><a href="' . esc_url( $base ) . '">' . esc_html__( '← All topics', 'deskovi' ) . '</a></p><section class="dk-help__section" aria-live="polite">';

		if ( array() === $found ) {
			return $html . '<h2 class="dk-help__heading">' . esc_html(
				sprintf(
					/* translators: %s: the customer's search words */
					__( 'No articles match “%s”', 'deskovi' ),
					$terms
				)
			) . '</h2><p class="dk-help__empty">' . esc_html__( 'Try other or fewer words, or browse the topics.', 'deskovi' ) . '</p></section>';
		}

		return $html . '<h2 class="dk-help__heading">' . esc_html(
			sprintf(
				/* translators: %s: the customer's search words */
				__( 'Results for “%s”', 'deskovi' ),
				$terms
			)
		) . '</h2>' . self::list_links( $found, true ) . '</section>';
	}

	/**
	 * Links to articles, optionally with a short summary under each.
	 *
	 * @param array<int, WP_Post> $posts   Articles.
	 * @param bool                $summary Show a summary.
	 */
	private static function list_links( array $posts, bool $summary = false ): string {
		$html = '<ul class="dk-help__list' . ( $summary ? ' dk-help__list--full' : '' ) . '">';
		foreach ( $posts as $post ) {
			$html .= '<li><a href="' . esc_url( (string) get_permalink( $post ) ) . '">' . esc_html( wp_strip_all_tags( get_the_title( $post ) ) ) . '</a>';
			if ( $summary ) {
				$text = Articles::summary( $post );
				if ( '' !== $text ) {
					$html .= '<p>' . esc_html( $text ) . '</p>';
				}
			}
			$html .= '</li>';
		}

		return $html . '</ul>';
	}

	/**
	 * A GET search form. Query arguments already in the address (plain permalinks such as
	 * ?page_id=5) are kept as hidden fields, because a GET form drops them from its action.
	 *
	 * @param string $url   Where the form goes.
	 * @param string $terms Current words.
	 */
	public static function search_form( string $url, string $terms ): string {
		static $n = 0;
		++$n;
		$id     = 'dk-help-q-' . $n;
		$parts  = wp_parse_url( $url );
		$hidden = '';
		$action = $url;

		if ( is_array( $parts ) && ! empty( $parts['query'] ) ) {
			$action = strtok( $url, '?' );
			wp_parse_str( (string) $parts['query'], $args );
			foreach ( $args as $key => $value ) {
				if ( is_string( $value ) && ! in_array( $key, array( self::QUERY_ARG, self::TOPIC_ARG ), true ) ) {
					$hidden .= '<input type="hidden" name="' . esc_attr( (string) $key ) . '" value="' . esc_attr( $value ) . '">';
				}
			}
		}

		return '<form class="dk-help__search" role="search" method="get" action="' . esc_url( (string) $action ) . '">'
			. '<label class="screen-reader-text dk-help__sr" for="' . esc_attr( $id ) . '">' . esc_html__( 'Search help articles', 'deskovi' ) . '</label>'
			. '<input id="' . esc_attr( $id ) . '" type="search" name="' . esc_attr( self::QUERY_ARG ) . '" value="' . esc_attr( $terms ) . '" placeholder="' . esc_attr__( 'Search help articles…', 'deskovi' ) . '" maxlength="100" autocomplete="off">'
			. $hidden
			. '<button type="submit">' . esc_html__( 'Search', 'deskovi' ) . '</button>'
			. '</form>';
	}

	/**
	 * "Still need help? Contact support", when there is somewhere to send the customer.
	 */
	public static function contact_box(): string {
		$url = Articles::contact_url();
		if ( '' === $url ) {
			return '';
		}

		return '<aside class="dk-help__contact"><p><strong>' . esc_html__( 'Still need help?', 'deskovi' ) . '</strong> ' . esc_html__( 'Our team is happy to help.', 'deskovi' ) . '</p><a class="dk-help__contact-btn" href="' . esc_url( $url ) . '">' . esc_html__( 'Contact support', 'deskovi' ) . '</a></aside>';
	}

	/**
	 * "Help center › Topic" above an article.
	 *
	 * @param WP_Post $post Article.
	 */
	public static function breadcrumb( WP_Post $post ): string {
		$page   = Articles::page_url();
		$terms  = get_the_terms( $post, Articles::TAXONOMY );
		$term   = is_array( $terms ) && isset( $terms[0] ) ? $terms[0] : null;
		$crumbs = array();

		if ( '' !== $page ) {
			$crumbs[] = '<a href="' . esc_url( $page ) . '">' . esc_html__( 'Help center', 'deskovi' ) . '</a>';
		}
		if ( $term instanceof \WP_Term ) {
			$link     = '' !== $page ? self::topic_url( $term->slug, $page ) : get_term_link( $term );
			$crumbs[] = is_string( $link ) ? '<a href="' . esc_url( $link ) . '">' . esc_html( $term->name ) . '</a>' : esc_html( $term->name );
		}
		if ( array() === $crumbs ) {
			return '';
		}

		return '<nav class="dk-help dk-help__crumbs" aria-label="' . esc_attr__( 'Breadcrumb', 'deskovi' ) . '">' . implode( ' <span aria-hidden="true">›</span> ', $crumbs ) . '</nav>';
	}

	/**
	 * Related articles and the contact link below an article.
	 *
	 * @param WP_Post $post Article.
	 */
	public static function article_footer( WP_Post $post ): string {
		$html    = '';
		$related = Articles::related( $post );
		if ( array() !== $related ) {
			$html .= '<section class="dk-help__section"><h2 class="dk-help__heading">' . esc_html__( 'Related articles', 'deskovi' ) . '</h2>' . self::list_links( $related ) . '</section>';
		}
		$html .= self::contact_box();

		return '' !== $html ? '<div class="dk-help dk-help--after">' . $html . '</div>' : '';
	}

	/**
	 * Address of the help page showing one topic.
	 *
	 * @param string $slug Topic slug.
	 * @param string $base Help page address.
	 */
	private static function topic_url( string $slug, string $base ): string {
		return add_query_arg( self::TOPIC_ARG, rawurlencode( $slug ), $base );
	}

	/**
	 * The page being shown (the help page itself when the block sits elsewhere is fine too).
	 */
	private static function base_url(): string {
		if ( is_singular() ) {
			$url = get_permalink();
			if ( is_string( $url ) && '' !== $url ) {
				return $url;
			}
		}
		$page = Articles::page_url();

		return '' !== $page ? $page : home_url( '/' );
	}
}
