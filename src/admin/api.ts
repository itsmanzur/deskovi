import apiFetch from '@wordpress/api-fetch';
import type {
	ActivityData,
	Agent,
	CannedReply,
	CategoryConfig,
	DiagnosticsData,
	FormField,
	FormFieldConfig,
	HelpData,
	NotificationSettings,
	OrderSnapshot,
	OverviewData,
	PrivacySettings,
	Ticket,
	TicketCategory,
	TicketOrderResponse,
	WidgetSettings,
} from './types';

const config = window.itsdeskAdmin;

if ( config?.nonce && config?.restRoot ) {
	apiFetch.use( apiFetch.createNonceMiddleware( config.nonce ) );
	apiFetch.use( apiFetch.createRootURLMiddleware( config.restRoot ) );
}

const base = '/itsdesk/v1';

function apiErrorMessage( err: unknown ): string {
	if ( err && typeof err === 'object' ) {
		const e = err as {
			message?: string;
			data?: { message?: string };
		};
		return e.message || e.data?.message || 'Request failed.';
	}
	return 'Request failed.';
}

export function fetchOverview(): Promise< OverviewData > {
	return apiFetch( { path: `${ base }/overview` } );
}

export function fetchWidget(): Promise< WidgetSettings > {
	return apiFetch( { path: `${ base }/widget` } );
}

export function saveWidget( data: Partial< WidgetSettings > ): Promise< WidgetSettings > {
	return apiFetch( {
		path: `${ base }/widget`,
		method: 'POST',
		data,
	} );
}

export function fetchPrivacy(): Promise< PrivacySettings > {
	return apiFetch( { path: `${ base }/privacy` } );
}

export function savePrivacy( data: Partial< PrivacySettings > ): Promise< PrivacySettings > {
	return apiFetch( {
		path: `${ base }/privacy`,
		method: 'POST',
		data,
	} );
}

export function fetchNotificationSettings(): Promise< NotificationSettings > {
	return apiFetch( { path: `${ base }/notifications` } );
}

export function saveNotificationSettings(
	data: Partial< NotificationSettings >
): Promise< NotificationSettings > {
	return apiFetch( {
		path: `${ base }/notifications`,
		method: 'POST',
		data,
	} );
}

export function saveSetupState( state: 'done' | 'dismissed' ): Promise< { state: string } > {
	return apiFetch( { path: `${ base }/setup`, method: 'POST', data: { state } } );
}

export function fetchCategoryConfig(): Promise< CategoryConfig > {
	return apiFetch( { path: `${ base }/categories` } );
}

export function saveCategoryConfig( data: {
	disabled: string[];
	custom: Array< { id?: string; label: string } >;
} ): Promise< CategoryConfig > {
	return apiFetch( { path: `${ base }/categories`, method: 'POST', data } );
}

export function fetchHelp(): Promise< HelpData > {
	return apiFetch( { path: `${ base }/help` } );
}

export function saveHelp( data: { page_id: number; contact_url: string } ): Promise< HelpData > {
	return apiFetch( { path: `${ base }/help`, method: 'POST', data } );
}

export function createHelpPage(): Promise< HelpData > {
	return apiFetch( { path: `${ base }/help/page`, method: 'POST' } );
}

export function fetchFormFields(): Promise< FormFieldConfig > {
	return apiFetch( { path: `${ base }/form-fields` } );
}

export function saveFormFields( fields: FormField[] ): Promise< FormFieldConfig > {
	return apiFetch( { path: `${ base }/form-fields`, method: 'POST', data: { fields } } );
}

export function fetchMacros(): Promise< CannedReply[] > {
	return apiFetch( { path: `${ base }/macros` } );
}

export function createMacro( data: { title: string; body: string } ): Promise< CannedReply > {
	return apiFetch( {
		path: `${ base }/macros`,
		method: 'POST',
		data,
	} );
}

export function updateMacro(
	id: string,
	data: Partial< { title: string; body: string } >
): Promise< CannedReply > {
	return apiFetch( {
		path: `${ base }/macros/${ id }`,
		method: 'POST',
		data,
	} );
}

export function deleteMacro( id: string ): Promise< { deleted: boolean } > {
	return apiFetch( {
		path: `${ base }/macros/${ id }`,
		method: 'DELETE',
	} );
}

export function fetchDiagnostics(): Promise< DiagnosticsData > {
	return apiFetch( { path: `${ base }/diagnostics` } );
}

export function fetchActivity(): Promise< ActivityData > {
	return apiFetch( { path: `${ base }/activity` } );
}

/** What the ticket list can be narrowed by. `x` carries add-on filters (for example a tag). */
export type TicketFilters = {
	search?: string;
	assignee?: string; // 'all' | 'unassigned' | numeric string
	status?: string; // '' | 'active' | 'open' | 'pending' | 'resolved' | 'closed'
	priority?: string; // '' | 'low' | 'normal' | 'high' | 'urgent'
	category?: string;
	x?: Record< string, string >;
};

export type TicketListParams = TicketFilters & {
	page?: number;
	per_page?: number;
};

export type SavedView = { id: string; name: string; filters: Required< Omit< TicketFilters, 'x' > > & { extra: Record< string, string > } };

function addFilters( query: URLSearchParams, params: TicketFilters ): void {
	if ( params.search ) query.set( 'search', params.search );
	if ( params.assignee && params.assignee !== 'all' ) query.set( 'assignee', params.assignee );
	if ( params.status ) query.set( 'status', params.status );
	if ( params.priority ) query.set( 'priority', params.priority );
	if ( params.category ) query.set( 'category', params.category );
	Object.entries( params.x ?? {} ).forEach( ( [ key, value ] ) => {
		if ( value ) query.set( `x[${ key }]`, value );
	} );
}

export type TicketListResponse = {
	tickets: Ticket[];
	total: number;
	page: number;
	per_page: number;
	total_pages: number;
};

export function fetchTickets( params: TicketListParams = {} ): Promise< TicketListResponse > {
	const query = new URLSearchParams();
	if ( params.page ) query.set( 'page', String( params.page ) );
	if ( params.per_page ) query.set( 'per_page', String( params.per_page ) );
	addFilters( query, params );
	const qs = query.toString();
	return apiFetch( { path: `${ base }/tickets${ qs ? `?${ qs }` : '' }` } );
}

export function fetchTicket( id: string ): Promise< Ticket > {
	return apiFetch( { path: `${ base }/tickets/${ id }` } );
}

export function fetchTicketCategories(): Promise< { categories: TicketCategory[] } > {
	return apiFetch( { path: `${ base }/tickets/categories` } );
}

export function createTicket( data: {
	subject: string;
	body: string;
	category: string;
	order_id?: number;
	customer_user_id?: number;
} ): Promise< Ticket > {
	return apiFetch( {
		path: `${ base }/tickets`,
		method: 'POST',
		data,
	} );
}

export function replyTicket(
	id: string,
	data: { body: string; internal?: boolean }
): Promise< Ticket > {
	return apiFetch( {
		path: `${ base }/tickets/${ id }/replies`,
		method: 'POST',
		data,
	} );
}

export function updateTicketStatus( id: string, status: string ): Promise< Ticket > {
	return apiFetch( {
		path: `${ base }/tickets/${ id }/status`,
		method: 'POST',
		data: { status },
	} );
}

/** Merge a ticket into another: its messages move there and it is deleted. Returns the ticket that stays. */
export function mergeTicket( id: string, into: string ): Promise< Ticket > {
	return apiFetch( {
		path: `${ base }/tickets/${ id }/merge`,
		method: 'POST',
		data: { into },
	} );
}

/** Split a ticket: the chosen message and everything after it become a new ticket. */
export function splitTicket( id: string, messageId: string, subject: string ): Promise< { ticket: Ticket; new_ticket: Ticket } > {
	return apiFetch( {
		path: `${ base }/tickets/${ id }/split`,
		method: 'POST',
		data: { message_id: messageId, subject },
	} );
}

export function updateTicketPriority( id: string, priority: string ): Promise< Ticket > {
	return apiFetch( {
		path: `${ base }/tickets/${ id }/priority`,
		method: 'POST',
		data: { priority },
	} );
}

export function bulkDeleteTickets( ids: string[] ): Promise< { removed: number } > {
	return apiFetch( {
		path: `${ base }/tickets/bulk`,
		method: 'POST',
		data: { ids, action: 'delete' },
	} );
}

export function bulkSetTicketStatus(
	ids: string[],
	status: string
): Promise< { updated: number } > {
	return apiFetch( {
		path: `${ base }/tickets/bulk`,
		method: 'POST',
		data: { ids, action: 'set_status', status },
	} );
}

export function ticketsExportUrl( params: TicketFilters = {} ): string {
	const query = new URLSearchParams();
	addFilters( query, params );
	query.set( '_wpnonce', config?.nonce ?? '' );
	const qs = query.toString();
	return `${ ( config?.restRoot ?? '' ).replace( /\/$/, '' ) }${ base }/tickets/export${ qs ? `?${ qs }` : '' }`;
}

export function fetchViews(): Promise< { views: SavedView[] } > {
	return apiFetch( { path: `${ base }/views` } );
}

export function saveView( name: string, filters: TicketFilters ): Promise< { views: SavedView[] } > {
	return apiFetch( { path: `${ base }/views`, method: 'POST', data: { name, filters } } );
}

export function deleteView( id: string ): Promise< { views: SavedView[] } > {
	return apiFetch( { path: `${ base }/views/${ id }`, method: 'DELETE' } );
}

export function fetchAgents(): Promise< { agents: Agent[] } > {
	return apiFetch( { path: `${ base }/agents` } );
}

export function assignTicket(
	id: string,
	agentId: number | null
): Promise< Ticket > {
	return apiFetch( {
		path: `${ base }/tickets/${ id }/assign`,
		method: 'POST',
		data: { agent_id: agentId },
	} );
}

export function uploadTicketAttachment(
	id: string,
	file: File,
	messageId?: string
): Promise< { id: string; ticket_id: string; message_id: string | null; filename: string; mime_type: string; size_bytes: number; created_at: string } > {
	const formData = new FormData();
	formData.append( 'file', file );
	if ( messageId ) {
		formData.append( 'message_id', messageId );
	}
	return apiFetch( {
		path: `${ base }/tickets/${ id }/attachments`,
		method: 'POST',
		body: formData,
	} );
}

export function fetchTicketOrder( ticketId: string ): Promise< TicketOrderResponse > {
	return apiFetch( { path: `${ base }/tickets/${ ticketId }/order` } );
}

export function linkTicketOrder(
	ticketId: string,
	orderId: number | null
): Promise< TicketOrderResponse > {
	return apiFetch( {
		path: `${ base }/tickets/${ ticketId }/order`,
		method: 'POST',
		data: { order_id: orderId },
	} );
}

export function refundOrder(
	ticketId: string,
	amount: number | null,
	reason: string
): Promise< Ticket > {
	return apiFetch( {
		path: `${ base }/tickets/${ ticketId }/order/refund`,
		method: 'POST',
		data: { amount, reason },
	} );
}

export function resendOrderInvoice( ticketId: string ): Promise< Ticket > {
	return apiFetch( {
		path: `${ base }/tickets/${ ticketId }/order/resend-invoice`,
		method: 'POST',
	} );
}

export function fetchOrder( orderId: number ): Promise< OrderSnapshot > {
	return apiFetch( { path: `${ base }/orders/${ orderId }` } );
}

/**
 * Format a byte count into a human-readable string (e.g. "245 KB", "1.2 MB").
 * Used by the attachment chip display in TicketsScreen.
 */
export function formatBytes( bytes: number ): string {
	if ( bytes < 1024 ) {
		return `${ bytes } B`;
	}
	if ( bytes < 1024 * 1024 ) {
		return `${ ( bytes / 1024 ).toFixed( 0 ) } KB`;
	}
	return `${ ( bytes / ( 1024 * 1024 ) ).toFixed( 1 ) } MB`;
}

/**
 * Generic helpers for add-ons (exposed through window.itsdesk.admin.ctx.api).
 * `path` is relative to the REST root, e.g. `/my-addon/v1/things`.
 */
export function apiGet< T >( path: string ): Promise< T > {
	return apiFetch( { path } );
}

export function apiPost< T >( path: string, data?: unknown ): Promise< T > {
	return apiFetch( { path, method: 'POST', data } );
}

export function apiDelete< T >( path: string ): Promise< T > {
	return apiFetch( { path, method: 'DELETE' } );
}

export { apiErrorMessage };
