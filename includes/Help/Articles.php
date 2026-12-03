<?php
/**
 * Help articles: a small knowledge base (post type, topics, settings and queries).
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Help;

defined( 'ABSPATH' ) || exit;

use Itsdesk\Admin\AdminMenu;
use Itsdesk\Widget\Account;
use WP_Post;
use WP_Query;

/**
 * Articles are ordinary WordPress posts of their own type, written in the block editor by
 * anyone who can write posts. Topics group them. The public help page is any page that holds
 * the "Deskovi help center" block or the [deskovi_help] shortcode (see Center).
 */
final class Articles {

	public const POST_TYPE = 'itsdesk_article';

	public const TAXONOMY = 'itsdesk_help_topic';

	public const OPTION = 'itsdesk_help';

	public const REWRITE_OPTION = 'itsdesk_help_rewrite';

	/** Articles listed under each topic on the help page. */
	public const PER_TOPIC = 5;

	/** Search results shown at once. */
	public const MAX_RESULTS = 20;

	/** Topics shown on the help page. */
	public const MAX_TOPICS = 50;

	/** Articles shown on one topic page. */
	public const MAX_IN_TOPIC = 100;

	/**
	 * Register hooks.
	 */
	public function register(): void {
		add_action( 'init', array( self::class, 'register_types' ) );
		add_action( 'init', array( $this, 'maybe_flush_rewrites' ), 99 );
		// After WordPress adds "Help articles" (priority 10), so topics are listed below it.
		add_action( 'admin_menu', array( $this, 'add_menus' ), 11 );
		add_filter( 'parent_file', array( $this, 'parent_file' ) );
		add_filter( 'the_content', array( $this, 'decorate_article' ), 20 );
	}

	/**
	 * Register the post type and the topic taxonomy.
	 */
	public static function register_types(): void {
		register_taxonomy(
			self::TAXONOMY,
			self::POST_TYPE,
			array(
				'labels'            => array(
					'name'          => __( 'Help topics', 'deskovi' ),
					'singular_name' => __( 'Help topic', 'deskovi' ),
					'menu_name'     => __( 'Help topics', 'deskovi' ),
					'all_items'     => __( 'All topics', 'deskovi' ),
					'edit_item'     => __( 'Edit topic', 'deskovi' ),
					'view_item'     => __( 'View topic', 'deskovi' ),
					'update_item'   => __( 'Update topic', 'deskovi' ),
					'add_new_item'  => __( 'Add new topic', 'deskovi' ),
					'new_item_name' => __( 'New topic name', 'deskovi' ),
					'search_items'  => __( 'Search topics', 'deskovi' ),
					'not_found'     => __( 'No topics found.', 'deskovi' ),
					'back_to_items' => __( '&larr; Go to topics', 'deskovi' ),
				),
				'public'            => true,
				'hierarchical'      => true,
				'show_in_rest'      => true,
				'rest_base'         => 'help-topics',
				'show_admin_column' => true,
				'show_in_nav_menus' => true,
				'rewrite'           => array(
					'slug'       => self::topic_base(),
					'with_front' => false,
				),
			)
		);

		register_post_type(
			self::POST_TYPE,
			array(
				'labels'             => array(
					'name'                  => __( 'Help articles', 'deskovi' ),
					'singular_name'         => __( 'Help article', 'deskovi' ),
					'menu_name'             => __( 'Help articles', 'deskovi' ),
					'all_items'             => __( 'Help articles', 'deskovi' ),
					'add_new'               => __( 'Add article', 'deskovi' ),
					'add_new_item'          => __( 'Add new help article', 'deskovi' ),
					'edit_item'             => __( 'Edit help article', 'deskovi' ),
					'new_item'              => __( 'New help article', 'deskovi' ),
					'view_item'             => __( 'View help article', 'deskovi' ),
					'view_items'            => __( 'View help articles', 'deskovi' ),
					'search_items'          => __( 'Search help articles', 'deskovi' ),
					'not_found'             => __( 'No help articles yet.', 'deskovi' ),
					'not_found_in_trash'    => __( 'No help articles in the trash.', 'deskovi' ),
					'item_published'        => __( 'Help article published.', 'deskovi' ),
					'item_updated'          => __( 'Help article updated.', 'deskovi' ),
					'item_scheduled'        => __( 'Help article scheduled.', 'deskovi' ),
					'item_reverted_to_draft' => __( 'Help article reverted to draft.', 'deskovi' ),
				),
				'description'        => __( 'Answers customers can read before they write to you.', 'deskovi' ),
				'public'             => true,
				'show_ui'            => true,
				'show_in_menu'       => AdminMenu::PAGE_SLUG,
				'show_in_rest'       => true,
				'rest_base'          => 'help-articles',
				'has_archive'        => false,
				'hierarchical'       => false,
				'exclude_from_search' => false,
				'capability_type'    => 'post',
				'map_meta_cap'       => true,
				'supports'           => array( 'title', 'editor', 'excerpt', 'revisions', 'author' ),
				'taxonomies'         => array( self::TAXONOMY ),
				'rewrite'            => array(
					'slug'       => self::article_base(),
					'with_front' => false,
				),
			)
		);
	}

	/**
	 * Address prefix of an article, e.g. example.com/help-center/returns/.
	 */
	public static function article_base(): string {
		/**
		 * Address prefix of help articles. Flush permalinks (Settings → Permalinks → Save) after changing it.
		 *
		 * @param string $base Default 'help-center'.
		 */
		$base = sanitize_title( (string) apply_filters( 'itsdesk_help_article_base', 'help-center' ) );

		return '' !== $base ? $base : 'help-center';
	}

	/**
	 * Address prefix of a topic archive.
	 */
	public static function topic_base(): string {
		/**
		 * Address prefix of help topic archives.
		 *
		 * @param string $base Default 'help-topic'.
		 */
		$base = sanitize_title( (string) apply_filters( 'itsdesk_help_topic_base', 'help-topic' ) );

		return '' !== $base ? $base : 'help-topic';
	}

	/**
	 * Flush rewrite rules once when the addresses change (also covers the first activation).
	 */
	public function maybe_flush_rewrites(): void {
		$want = self::article_base() . '|' . self::topic_base();
		if ( get_option( self::REWRITE_OPTION, '' ) === $want ) {
			return;
		}
		flush_rewrite_rules( false );
		update_option( self::REWRITE_OPTION, $want, false );
	}

	/**
	 * "Help topics" under the Deskovi menu (WordPress does not add it for a post type shown
	 * inside another menu).
	 */
	public function add_menus(): void {
		$taxonomy = get_taxonomy( self::TAXONOMY );
		if ( ! $taxonomy ) {
			return;
		}
		add_submenu_page(
			AdminMenu::PAGE_SLUG,
			__( 'Help topics', 'deskovi' ),
			__( 'Help topics', 'deskovi' ),
			$taxonomy->cap->manage_terms,
			'edit-tags.php?taxonomy=' . self::TAXONOMY . '&post_type=' . self::POST_TYPE
		);
	}

	/**
	 * Keep the Deskovi menu open on the topic screens.
	 *
	 * @param string $parent_file Parent menu file.
	 */
	public function parent_file( $parent_file ) {
		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
		if ( $screen && self::TAXONOMY === $screen->taxonomy ) {
			return AdminMenu::PAGE_SLUG;
		}

		return $parent_file;
	}

	/**
	 * Saved settings.
	 *
	 * @return array{page_id: int, contact_url: string}
	 */
	public static function settings(): array {
		$saved = get_option( self::OPTION, array() );
		$saved = is_array( $saved ) ? $saved : array();

		return array(
			'page_id'     => max( 0, (int) ( $saved['page_id'] ?? 0 ) ),
			'contact_url' => esc_url_raw( (string) ( $saved['contact_url'] ?? '' ) ),
		);
	}

	/**
	 * Save settings.
	 *
	 * @param int    $page_id     Help page (0 = none).
	 * @param string $contact_url Where "Contact support" leads ('' = the My Account support tab when available).
	 * @return array{page_id: int, contact_url: string}|\WP_Error
	 */
	public static function save_settings( int $page_id, string $contact_url ) {
		if ( $page_id > 0 ) {
			$page = get_post( $page_id );
			if ( ! $page instanceof WP_Post || 'page' !== $page->post_type || 'trash' === $page->post_status ) {
				return new \WP_Error( 'itsdesk_help_page', __( 'Choose an existing page for the help center.', 'deskovi' ), array( 'status' => 400 ) );
			}
		}

		$contact_url = trim( $contact_url );
		$clean       = '' !== $contact_url ? esc_url_raw( $contact_url, array( 'http', 'https' ) ) : '';
		if ( '' !== $contact_url && '' === $clean ) {
			return new \WP_Error( 'itsdesk_help_contact', __( 'The contact link must be a web address starting with http:// or https://.', 'deskovi' ), array( 'status' => 400 ) );
		}

		$settings = array(
			'page_id'     => max( 0, $page_id ),
			'contact_url' => $clean,
		);
		update_option( self::OPTION, $settings, false );

		return $settings;
	}

	/**
	 * Address of the help page, or '' when none is set or it is not published.
	 */
	public static function page_url(): string {
		$page_id = self::settings()['page_id'];
		if ( $page_id <= 0 || 'publish' !== get_post_status( $page_id ) ) {
			return '';
		}

		return (string) get_permalink( $page_id );
	}

	/**
	 * Where "Contact support" leads: the saved link, else the My Account support tab, else ''.
	 */
	public static function contact_url(): string {
		$url = self::settings()['contact_url'];
		if ( '' === $url && class_exists( Account::class ) && Account::enabled() ) {
			$url = Account::url();
		}

		/**
		 * Where "Contact support" on the help pages leads.
		 *
		 * @param string $url Address, or '' to hide the link.
		 */
		return (string) apply_filters( 'itsdesk_help_contact_url', $url );
	}

	/**
	 * Create a published "Help center" page holding the block, and make it the help page.
	 *
	 * @return int|\WP_Error Page id.
	 */
	public static function create_page() {
		$page_id = wp_insert_post(
			array(
				'post_type'    => 'page',
				'post_status'  => 'publish',
				'post_title'   => __( 'Help center', 'deskovi' ),
				'post_content' => '<!-- wp:' . Center::BLOCK . ' /-->',
			),
			true
		);
		if ( is_wp_error( $page_id ) ) {
			return $page_id;
		}

		$saved = self::save_settings( (int) $page_id, self::settings()['contact_url'] );

		return is_wp_error( $saved ) ? $saved : (int) $page_id;
	}

	/**
	 * Topics that hold at least one published article, ordered by name.
	 *
	 * @return array<int, \WP_Term>
	 */
	public static function topics(): array {
		$terms = get_terms(
			array(
				'taxonomy'   => self::TAXONOMY,
				'hide_empty' => true,
				'orderby'    => 'name',
				'number'     => self::MAX_TOPICS,
			)
		);

		return is_array( $terms ) ? array_values( $terms ) : array();
	}

	/**
	 * Published articles of one topic (or of no topic when $term_id is 0).
	 *
	 * @param int $term_id Topic id, 0 for articles without a topic.
	 * @param int $limit   Maximum.
	 * @return array{posts: array<int, WP_Post>, total: int}
	 */
	public static function in_topic( int $term_id, int $limit ): array {
		$tax = 0 === $term_id
			? array(
				array(
					'taxonomy' => self::TAXONOMY,
					'operator' => 'NOT EXISTS',
				),
			)
			: array(
				array(
					'taxonomy'         => self::TAXONOMY,
					'terms'            => array( $term_id ),
					'include_children' => false,
				),
			);

		$query = new WP_Query(
			self::base_query(
				array(
					'posts_per_page' => $limit,
					'tax_query'      => $tax, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query -- one small query per topic on the help page.
					'orderby'        => 'title',
					'order'          => 'ASC',
				)
			)
		);

		return array(
			'posts' => array_values( array_filter( $query->posts, static fn( $p ) => $p instanceof WP_Post ) ),
			'total' => (int) $query->found_posts,
		);
	}

	/**
	 * Search published articles (title, excerpt and text).
	 *
	 * @param string $terms Search words.
	 * @param int    $limit Maximum.
	 * @return array<int, WP_Post>
	 */
	public static function search( string $terms, int $limit = self::MAX_RESULTS ): array {
		$terms = self::clean_terms( $terms );
		if ( '' === $terms ) {
			return array();
		}

		$query = new WP_Query(
			self::base_query(
				array(
					's'              => $terms,
					'posts_per_page' => $limit,
					'no_found_rows'  => true,
				)
			)
		);

		return array_values( array_filter( $query->posts, static fn( $p ) => $p instanceof WP_Post ) );
	}

	/**
	 * Articles that may answer a customer's question as they type it (the widget).
	 *
	 * WordPress search needs every word to match, which fails for a natural question ("where
	 * is my parcel"), so each keyword is searched on its own and articles are ranked by how
	 * many keywords they hold, with a bonus for a keyword in the title.
	 *
	 * @param string $question What the customer typed.
	 * @param int    $limit    Maximum (1 to 5).
	 * @return array<int, array{id: int, title: string, url: string, summary: string}>
	 */
	public static function suggest( string $question, int $limit = 3 ): array {
		$words = self::keywords( $question );
		if ( array() === $words ) {
			return array();
		}
		$type = self::suggest_post_type();

		$score = array();
		foreach ( $words as $word ) {
			$query = new WP_Query(
				self::base_query(
					array(
						'post_type'      => $type,
						's'              => $word,
						'fields'         => 'ids',
						'posts_per_page' => 20,
						'no_found_rows'  => true,
					)
				)
			);
			foreach ( $query->posts as $id ) {
				$score[ (int) $id ] = ( $score[ (int) $id ] ?? 0 ) + 1;
			}
		}
		if ( array() === $score ) {
			return array();
		}

		$out = array();
		foreach ( array_keys( $score ) as $id ) {
			$post = get_post( $id );
			if ( ! $post instanceof WP_Post || $type !== $post->post_type || 'publish' !== $post->post_status || '' !== (string) $post->post_password ) {
				unset( $score[ $id ] );
				continue;
			}
			$title = function_exists( 'mb_strtolower' ) ? mb_strtolower( $post->post_title, 'UTF-8' ) : strtolower( $post->post_title );
			foreach ( $words as $word ) {
				if ( false !== strpos( $title, $word ) ) {
					$score[ $id ] += 2;
				}
			}
		}
		arsort( $score ); // Stable: ties keep the order WordPress returned them in.

		foreach ( array_slice( array_keys( $score ), 0, max( 1, min( 5, $limit ) ) ) as $id ) {
			$post  = get_post( $id );
			$out[] = array(
				'id'      => (int) $id,
				'title'   => html_entity_decode( wp_strip_all_tags( get_the_title( $post ) ), ENT_QUOTES, 'UTF-8' ),
				'url'     => (string) get_permalink( $post ),
				'summary' => html_entity_decode( self::summary( $post, 18 ), ENT_QUOTES, 'UTF-8' ),
			);
		}

		return $out;
	}

	/**
	 * Words worth searching for: lower-case, 3+ letters, no filler words, at most four.
	 *
	 * @param string $text What the customer typed.
	 * @return array<int, string>
	 */
	public static function keywords( string $text ): array {
		$stop  = array( 'the', 'and', 'for', 'with', 'where', 'what', 'when', 'how', 'who', 'why', 'can', 'you', 'your', 'our', 'have', 'has', 'was', 'were', 'are', 'not', 'but', 'this', 'that', 'from', 'they', 'them', 'there', 'been', 'will', 'would', 'could', 'should', 'about', 'into', 'any', 'all', 'get', 'got', 'did', 'does', 'its', 'let', 'may', 'one', 'out', 'too', 'via', 'yet', 'please', 'help', 'need', 'want', 'know', 'much', 'many', 'some', 'than', 'then', 'also', 'just', 'like', 'hello', 'thanks', 'thank' );
		$text  = self::clean_terms( $text );
		$lower = function_exists( 'mb_strtolower' ) ? mb_strtolower( $text, 'UTF-8' ) : strtolower( $text );
		$parts = preg_split( '/[^\p{L}\p{M}\p{N}]+/u', $lower, -1, PREG_SPLIT_NO_EMPTY );
		$out   = array();
		foreach ( is_array( $parts ) ? $parts : array() as $word ) {
			$len = function_exists( 'mb_strlen' ) ? mb_strlen( $word ) : strlen( $word );
			if ( $len >= 3 && ! in_array( $word, $stop, true ) && ! in_array( $word, $out, true ) ) {
				$out[] = $word;
			}
			if ( count( $out ) >= 4 ) {
				break;
			}
		}

		return $out;
	}

	/**
	 * Does the widget suggest articles (switched on, and there is something to suggest)?
	 */
	public static function suggest_in_widget(): bool {
		$settings = ( new \Itsdesk\Widget\Settings() )->get();
		if ( empty( $settings['help_suggestions'] ) ) {
			return false;
		}
		$counts = wp_count_posts( self::suggest_post_type() );

		return (int) ( $counts->publish ?? 0 ) > 0;
	}

	/**
	 * The post type that suggestions come from: Deskovi's own articles, unless an add-on points
	 * them at another knowledge base. An unknown post type is ignored.
	 */
	public static function suggest_post_type(): string {
		/**
		 * Filters the post type that article suggestions are taken from.
		 *
		 * Only published articles without a password are ever suggested. Return a type only if
		 * its published posts are meant for everyone.
		 *
		 * @param string $post_type Default: Deskovi's own article type.
		 */
		$type = (string) apply_filters( 'itsdesk_help_suggest_post_type', self::POST_TYPE );

		return self::POST_TYPE === $type || post_type_exists( $type ) ? $type : self::POST_TYPE;
	}

	/**
	 * Where "Browse all help articles" in the widget leads. Empty hides the link.
	 */
	public static function suggest_browse_url(): string {
		$type = self::suggest_post_type();
		$url  = self::POST_TYPE === $type ? self::page_url() : (string) get_post_type_archive_link( $type );

		/**
		 * Filters the address of the full list of help articles shown under suggestions.
		 *
		 * @param string $url  Address, empty when there is none.
		 * @param string $type Post type the suggestions come from.
		 */
		return (string) apply_filters( 'itsdesk_help_suggest_browse_url', $url, $type );
	}

	/**
	 * Other published articles of the same topics as $post.
	 *
	 * @param WP_Post $post  Article.
	 * @param int     $limit Maximum.
	 * @return array<int, WP_Post>
	 */
	public static function related( WP_Post $post, int $limit = 3 ): array {
		$ids = wp_get_post_terms( $post->ID, self::TAXONOMY, array( 'fields' => 'ids' ) );
		if ( ! is_array( $ids ) || array() === $ids ) {
			return array();
		}

		$query = new WP_Query(
			self::base_query(
				array(
					'posts_per_page' => $limit,
					'post__not_in'   => array( $post->ID ), // phpcs:ignore WordPressVIPMinimum.Performance.WPQueryParams.PostNotIn_post__not_in -- excludes one post from a three-post query.
					'no_found_rows'  => true,
					'tax_query'      => array( // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_tax_query -- three related articles.
						array(
							'taxonomy' => self::TAXONOMY,
							'terms'    => array_map( 'intval', $ids ),
						),
					),
					'orderby'        => 'title',
					'order'          => 'ASC',
				)
			)
		);

		return array_values( array_filter( $query->posts, static fn( $p ) => $p instanceof WP_Post ) );
	}

	/**
	 * Search words as typed, trimmed and shortened.
	 *
	 * @param string $terms Raw words.
	 */
	public static function clean_terms( string $terms ): string {
		$terms = trim( preg_replace( '/\s+/u', ' ', sanitize_text_field( $terms ) ) ?? '' );

		return function_exists( 'mb_substr' ) ? mb_substr( $terms, 0, 100 ) : substr( $terms, 0, 100 );
	}

	/**
	 * A short plain-text summary: the excerpt, or the start of the text.
	 *
	 * @param WP_Post $post  Article.
	 * @param int     $words Length in words.
	 */
	public static function summary( WP_Post $post, int $words = 28 ): string {
		$text = '' !== trim( $post->post_excerpt ) ? $post->post_excerpt : excerpt_remove_blocks( strip_shortcodes( $post->post_content ) );

		return wp_trim_words( wp_strip_all_tags( $text ), $words );
	}

	/**
	 * Counts for the admin screen.
	 *
	 * @return array{published: int, drafts: int, topics: int}
	 */
	public static function counts(): array {
		$counts = wp_count_posts( self::POST_TYPE );
		$topics = wp_count_terms( array( 'taxonomy' => self::TAXONOMY ) );

		return array(
			'published' => (int) ( $counts->publish ?? 0 ),
			'drafts'    => (int) ( $counts->draft ?? 0 ) + (int) ( $counts->pending ?? 0 ) + (int) ( $counts->future ?? 0 ),
			'topics'    => is_numeric( $topics ) ? (int) $topics : 0,
		);
	}

	/**
	 * On an article's own page: a way back to the help page above it, related articles and a
	 * contact link below it.
	 *
	 * @param string $content Rendered content.
	 */
	public function decorate_article( $content ) {
		static $busy = false;

		if ( $busy || ! is_string( $content ) || ! is_singular( self::POST_TYPE ) || ! is_main_query() ) {
			return $content;
		}
		$post = get_post();
		if ( ! $post instanceof WP_Post || (int) $post->ID !== (int) get_queried_object_id() || post_password_required( $post ) ) {
			return $content;
		}

		$busy = true;
		Center::enqueue_style();
		$before = Center::breadcrumb( $post );
		$after  = Center::article_footer( $post );
		$busy   = false;

		return $before . $content . $after;
	}

	/**
	 * Base arguments: published, public articles only.
	 *
	 * @param array<string, mixed> $args Extra arguments.
	 * @return array<string, mixed>
	 */
	private static function base_query( array $args ): array {
		return $args + array(
			'post_type'              => self::POST_TYPE,
			'post_status'            => 'publish',
			'has_password'           => false,
			'ignore_sticky_posts'    => true,
			'update_post_term_cache' => false,
			'update_post_meta_cache' => false,
		);
	}
}
