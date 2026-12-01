<?php
/**
 * Admin REST API under itsdesk/v1.
 *
 * @package Itsdesk
 */

declare(strict_types=1);
namespace Itsdesk\Rest;

defined( 'ABSPATH' ) || exit;

use Itsdesk\Admin\Capabilities;
use Itsdesk\Admin\Setup;
use Itsdesk\Diagnostics\ActivityLogger;
use Itsdesk\Diagnostics\EnvironmentReport;
use Itsdesk\Help\Articles as HelpArticles;
use Itsdesk\Help\Center as HelpCenter;
use Itsdesk\Privacy\Settings as PrivacySettings;
use Itsdesk\Tickets\CannedReplies;
use Itsdesk\Tickets\Categories;
use Itsdesk\Tickets\FormFields;
use Itsdesk\Tickets\NotificationSettings;
use Itsdesk\Tickets\TicketService;
use Itsdesk\Widget\Account as WidgetAccount;
use Itsdesk\Widget\Settings as WidgetSettings;
use WP_Error;
use WP_REST_Request;
use WP_REST_Response;
use WP_REST_Server;

/**
 * Registers authenticated admin REST routes.
 */
final class AdminController {

	public const REST_NAMESPACE = 'itsdesk/v1';


	/**
	 * Hook rest_api_init.
	 */
	public function register(): void {
		add_action( 'rest_api_init', array( $this, 'register_routes' ) );
	}

	/**
	 * Route map.
	 */
	public function register_routes(): void {
		register_rest_route(
			self::REST_NAMESPACE,
			'/overview',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'get_overview' ),
				'permission_callback' => array( $this, 'can_manage' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/widget',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_widget' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
				array(
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => array( $this, 'update_widget' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/privacy',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_privacy' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
				array(
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => array( $this, 'update_privacy' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/notifications',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_notifications' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
				array(
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => array( $this, 'update_notifications' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/macros',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_macros' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
				array(
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => array( $this, 'create_macro' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/macros/(?P<id>[a-zA-Z0-9_-]+)',
			array(
				array(
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => array( $this, 'update_macro' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
				array(
					'methods'             => WP_REST_Server::DELETABLE,
					'callback'            => array( $this, 'delete_macro' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/setup',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'update_setup' ),
				'permission_callback' => array( $this, 'can_manage' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/categories',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_categories' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
				array(
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => array( $this, 'update_categories' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/help',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_help' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
				array(
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => array( $this, 'update_help' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/help/page',
			array(
				'methods'             => WP_REST_Server::CREATABLE,
				'callback'            => array( $this, 'create_help_page' ),
				'permission_callback' => array( $this, 'can_manage' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/form-fields',
			array(
				array(
					'methods'             => WP_REST_Server::READABLE,
					'callback'            => array( $this, 'get_form_fields' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
				array(
					'methods'             => WP_REST_Server::EDITABLE,
					'callback'            => array( $this, 'update_form_fields' ),
					'permission_callback' => array( $this, 'can_manage' ),
				),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/diagnostics',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'get_diagnostics' ),
				'permission_callback' => array( $this, 'can_manage' ),
			)
		);

		register_rest_route(
			self::REST_NAMESPACE,
			'/activity',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'get_activity' ),
				'permission_callback' => array( $this, 'can_manage' ),
			)
		);
	}

	/**
	 * Capability gate.
	 */
	public function can_manage(): bool {
		return Capabilities::can( Capabilities::ABILITY_MANAGE );
	}

	/**
	 * GET /overview
	 */
	public function get_overview(): WP_REST_Response {
		$widget  = ( new WidgetSettings() )->get();
		$privacy = ( new PrivacySettings() )->get();

		return new WP_REST_Response(
			array(
				'widget'  => $widget,
				'privacy' => $privacy,
				'desk'    => $this->desk_stats(),
				'setup'   => $this->setup_info(),
			),
			200
		);
	}

	/**
	 * The numbers on the Overview: what is waiting now and how many tickets came in each of the last 7 days.
	 *
	 * @return array{open: int, pending: int, unassigned: int, oldest_waiting: int|null, new_7d: int, days: array<int, array{date: string, count: int}>}
	 */
	private function desk_stats(): array {
		$service = new TicketService();
		$now     = time();
		// Same rule as the ticket list: an agent limited to their own tickets counts only those and unassigned ones.
		$scope = Capabilities::scope_agent_id();

		$open       = 0;
		$pending    = 0;
		$unassigned = 0;
		$oldest     = null;
		foreach ( $service->open_rows() as $row ) {
			if ( ! $this->in_scope( $row, $scope ) ) {
				continue;
			}
			if ( 'pending' === ( $row['status'] ?? '' ) ) {
				++$pending;
			} else {
				++$open;
			}
			if ( empty( $row['assigned_agent_id'] ) ) {
				++$unassigned;
			}
			$created = strtotime( (string) ( $row['created_at'] ?? '' ) );
			if ( false !== $created && ( null === $oldest || $created < $oldest ) ) {
				$oldest = $created;
			}
		}

		$days = array();
		for ( $i = 6; $i >= 0; --$i ) {
			$days[ gmdate( 'Y-m-d', $now - $i * DAY_IN_SECONDS ) ] = 0;
		}
		$from = (int) strtotime( (string) array_key_first( $days ) . ' 00:00:00 UTC' );
		foreach ( $service->report_rows( gmdate( 'c', $from ), gmdate( 'c', $now + 60 ) ) as $row ) {
			if ( ! $this->in_scope( $row, $scope ) ) {
				continue;
			}
			$created = strtotime( (string) ( $row['created_at'] ?? '' ) );
			$key     = false === $created ? '' : gmdate( 'Y-m-d', $created );
			if ( isset( $days[ $key ] ) ) {
				++$days[ $key ];
			}
		}

		$series = array();
		foreach ( $days as $date => $count ) {
			$series[] = array(
				'date'  => (string) $date,
				'count' => $count,
			);
		}

		return array(
			'open'           => $open,
			'pending'        => $pending,
			'unassigned'     => $unassigned,
			'oldest_waiting' => null === $oldest ? null : max( 0, $now - $oldest ),
			'new_7d'         => array_sum( $days ),
			'days'           => $series,
		);
	}

	/**
	 * Does a ticket row count for an agent limited to $scope (0 = no limit)? Own and unassigned tickets do.
	 *
	 * @param array<string, mixed> $row   Ticket row with assigned_agent_id.
	 * @param int                  $scope Agent id the user is limited to, 0 for none.
	 */
	private function in_scope( array $row, int $scope ): bool {
		if ( $scope <= 0 ) {
			return true;
		}
		$assigned = (int) ( $row['assigned_agent_id'] ?? 0 );

		return 0 === $assigned || $assigned === $scope;
	}

	/**
	 * GET /widget
	 */
	public function get_widget(): WP_REST_Response {
		return new WP_REST_Response( ( new WidgetSettings() )->get(), 200 );
	}

	/**
	 * PUT/POST /widget
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function update_widget( WP_REST_Request $request ) {
		$result = ( new WidgetSettings() )->update( $request->get_json_params() ?: array() );
		if ( is_wp_error( $result ) ) {
			return $result;
		}

		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * GET /privacy
	 */
	public function get_privacy(): WP_REST_Response {
		return new WP_REST_Response( ( new PrivacySettings() )->get(), 200 );
	}

	/**
	 * PUT/POST /privacy
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function update_privacy( WP_REST_Request $request ) {
		$result = ( new PrivacySettings() )->update( $request->get_json_params() ?: array() );
		if ( is_wp_error( $result ) ) {
			return $result;
		}

		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * GET /notifications
	 */
	public function get_notifications(): WP_REST_Response {
		return new WP_REST_Response( $this->notifications_payload( ( new NotificationSettings() )->get() ), 200 );
	}

	/**
	 * Toggles plus the extra alert address.
	 *
	 * @param array<string, mixed> $settings Toggles.
	 * @return array<string, mixed>
	 */
	private function notifications_payload( array $settings ): array {
		$settings['team_email'] = NotificationSettings::team_email();
		return $settings;
	}

	/**
	 * PUT/POST /notifications
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function update_notifications( WP_REST_Request $request ) {
		$params = $request->get_json_params() ?: array();
		if ( array_key_exists( 'team_email', $params ) ) {
			$saved = NotificationSettings::set_team_email( (string) $params['team_email'] );
			if ( is_wp_error( $saved ) ) {
				return $saved;
			}
			unset( $params['team_email'] );
		}
		$result = ( new NotificationSettings() )->update( $params );

		return new WP_REST_Response( $this->notifications_payload( $result ), 200 );
	}

	/**
	 * GET /macros
	 */
	public function get_macros(): WP_REST_Response {
		return new WP_REST_Response( ( new CannedReplies() )->all(), 200 );
	}

	/**
	 * POST /macros
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function create_macro( WP_REST_Request $request ) {
		$result = ( new CannedReplies() )->create( $request->get_json_params() ?: array() );
		if ( is_wp_error( $result ) ) {
			return $result;
		}

		return new WP_REST_Response( $result, 201 );
	}

	/**
	 * POST /macros/{id}
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function update_macro( WP_REST_Request $request ) {
		$result = ( new CannedReplies() )->update(
			(string) $request['id'],
			$request->get_json_params() ?: array()
		);
		if ( is_wp_error( $result ) ) {
			return $result;
		}

		return new WP_REST_Response( $result, 200 );
	}

	/**
	 * DELETE /macros/{id}
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function delete_macro( WP_REST_Request $request ) {
		$deleted = ( new CannedReplies() )->delete( (string) $request['id'] );
		if ( ! $deleted ) {
			return new \WP_Error(
				'itsdesk_macro_not_found',
				__( 'Canned reply not found.', 'deskovi' ),
				array( 'status' => 404 )
			);
		}

		return new WP_REST_Response( array( 'deleted' => true ), 200 );
	}

	/**
	 * What the first-run setup needs on the Overview.
	 *
	 * @return array{state: string, agents: int}
	 */
	private function setup_info(): array {
		$state = Setup::state();
		if ( 'pending' !== $state ) {
			return array(
				'state'  => $state,
				'agents' => 0,
			);
		}
		$agents = get_users(
			array(
				'capability' => Capabilities::CAP,
				'fields'     => 'ID',
			)
		);
		return array(
			'state'  => $state,
			'agents' => count( $agents ),
		);
	}

	/**
	 * POST /setup {state: done|dismissed}
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function update_setup( WP_REST_Request $request ) {
		$state = (string) ( $request->get_param( 'state' ) ?? '' );
		if ( ! Setup::set( $state ) ) {
			return new WP_Error( 'itsdesk_setup_state', __( 'Unknown setup state.', 'deskovi' ), array( 'status' => 400 ) );
		}
		return new WP_REST_Response( array( 'state' => $state ), 200 );
	}

	/**
	 * GET /categories
	 */
	public function get_categories(): WP_REST_Response {
		return new WP_REST_Response( Categories::for_admin(), 200 );
	}

	/**
	 * POST /categories {disabled: string[], custom: {id?, label}[]}
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function update_categories( WP_REST_Request $request ) {
		$result = Categories::update( $request->get_json_params() ?: array() );
		if ( is_wp_error( $result ) ) {
			return $result;
		}
		return new WP_REST_Response( Categories::for_admin(), 200 );
	}

	/**
	 * GET /form-fields
	 */
	public function get_form_fields(): WP_REST_Response {
		return new WP_REST_Response( $this->form_fields_payload(), 200 );
	}

	/**
	 * POST /form-fields {fields: {id?, label, type, options, required}[]}
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function update_form_fields( WP_REST_Request $request ) {
		$params = $request->get_json_params() ?: array();
		$fields = FormFields::normalize( isset( $params['fields'] ) && is_array( $params['fields'] ) ? $params['fields'] : array() );
		if ( is_wp_error( $fields ) ) {
			return $fields;
		}
		FormFields::save( $fields );
		return new WP_REST_Response( $this->form_fields_payload(), 200 );
	}

	/**
	 * Help center: settings, counts and where to write articles.
	 */
	public function get_help(): WP_REST_Response {
		return new WP_REST_Response( $this->help_payload(), 200 );
	}

	/**
	 * Save the help page and the contact link.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response|WP_Error
	 */
	public function update_help( WP_REST_Request $request ) {
		$params = $request->get_json_params() ?: array();
		$saved  = HelpArticles::save_settings( (int) ( $params['page_id'] ?? 0 ), (string) ( $params['contact_url'] ?? '' ) );
		if ( is_wp_error( $saved ) ) {
			return $saved;
		}
		return new WP_REST_Response( $this->help_payload(), 200 );
	}

	/**
	 * Create a "Help center" page with the block and make it the help page.
	 *
	 * @return WP_REST_Response|WP_Error
	 */
	public function create_help_page() {
		if ( ! current_user_can( 'publish_pages' ) ) {
			return new WP_Error( 'itsdesk_help_page_cap', __( 'You are not allowed to publish pages. Ask an administrator to create the help page.', 'deskovi' ), array( 'status' => 403 ) );
		}
		$page_id = HelpArticles::create_page();
		if ( is_wp_error( $page_id ) ) {
			return new WP_Error( 'itsdesk_help_page_create', __( 'The help page could not be created. Try again, or create a page with the “Deskovi help center” block yourself.', 'deskovi' ), array( 'status' => 500 ) );
		}
		return new WP_REST_Response( $this->help_payload(), 201 );
	}

	/**
	 * The help center screen's data.
	 *
	 * @return array<string, mixed>
	 */
	private function help_payload(): array {
		$settings = HelpArticles::settings();
		$page_id  = $settings['page_id'];
		$page     = null;
		if ( $page_id > 0 && get_post( $page_id ) ) {
			$content = (string) get_post_field( 'post_content', $page_id );
			$page    = array(
				'id'        => $page_id,
				'title'     => html_entity_decode( get_the_title( $page_id ), ENT_QUOTES, 'UTF-8' ),
				'status'    => (string) get_post_status( $page_id ),
				'url'       => (string) get_permalink( $page_id ),
				'edit_url'  => (string) get_edit_post_link( $page_id, 'raw' ),
				'has_block' => has_block( HelpCenter::BLOCK, $content ) || has_shortcode( $content, HelpCenter::SHORTCODE ),
			);
		}

		$pages = array();
		foreach ( get_pages( array( 'sort_column' => 'post_title', 'number' => 200 ) ) ?: array() as $p ) {
			$pages[] = array(
				'id'    => (int) $p->ID,
				'title' => html_entity_decode( get_the_title( $p ), ENT_QUOTES, 'UTF-8' ),
			);
		}

		$type = HelpArticles::POST_TYPE;
		return array(
			'settings'          => $settings,
			'page'              => $page,
			'pages'             => $pages,
			'counts'            => HelpArticles::counts(),
			'contact_default'   => WidgetAccount::enabled() ? WidgetAccount::url() : '',
			'links'             => array(
				'articles'    => admin_url( 'edit.php?post_type=' . $type ),
				'new_article' => admin_url( 'post-new.php?post_type=' . $type ),
				'topics'      => admin_url( 'edit-tags.php?taxonomy=' . HelpArticles::TAXONOMY . '&post_type=' . $type ),
			),
			'can_publish_pages' => current_user_can( 'publish_pages' ),
		);
	}

	/**
	 * The editor's data: the saved fields and the limits.
	 *
	 * @return array<string, mixed>
	 */
	private function form_fields_payload(): array {
		return array(
			'fields'      => FormFields::saved(),
			'max_fields'  => FormFields::MAX_FIELDS,
			'max_options' => FormFields::MAX_OPTIONS,
		);
	}

	/**
	 * GET /diagnostics
	 */
	public function get_diagnostics(): WP_REST_Response {
		return new WP_REST_Response( ( new EnvironmentReport() )->collect(), 200 );
	}

	/**
	 * GET /activity
	 */
	public function get_activity(): WP_REST_Response {
		return new WP_REST_Response(
			array(
				'activity' => ( new ActivityLogger() )->recent(),
			),
			200
		);
	}
}
