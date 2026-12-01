<?php
/**
 * Public REST route for help article suggestions in the widget.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Rest;

defined( 'ABSPATH' ) || exit;

use Itsdesk\Help\Articles;
use WP_REST_Request;
use WP_REST_Response;
use WP_REST_Server;

/**
 * Open to every visitor, like the site's own search: it only returns published, public,
 * password-free help articles (title, address and a short summary), never anything else.
 */
final class HelpController {

	private const NS = 'itsdesk/v1';

	/**
	 * Register routes.
	 */
	public function register(): void {
		add_action( 'rest_api_init', array( $this, 'register_routes' ) );
	}

	/**
	 * Routes.
	 */
	public function register_routes(): void {
		register_rest_route(
			self::NS,
			'/help/search',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'search' ),
				'permission_callback' => '__return_true',
				'args'                => array(
					'q' => array(
						'type'              => 'string',
						'required'          => true,
						'sanitize_callback' => static fn( $value ) => Articles::clean_terms( (string) $value ),
					),
				),
			)
		);
	}

	/**
	 * Up to three articles that may answer the question.
	 *
	 * @param WP_REST_Request $request Request.
	 */
	public function search( WP_REST_Request $request ): WP_REST_Response {
		$articles = Articles::suggest_in_widget() ? Articles::suggest( (string) $request->get_param( 'q' ), 3 ) : array();

		$response = new WP_REST_Response( array( 'articles' => $articles ), 200 );
		// The same words give the same answer for a few minutes; let browsers and caches reuse it.
		$response->header( 'Cache-Control', 'public, max-age=300' );

		return $response;
	}
}
