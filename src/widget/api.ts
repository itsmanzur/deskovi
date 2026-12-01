import type { Category, FormField, HelpArticle, OrderDetail, OrderSummary, Ticket, WidgetConfig } from './types';

function cfg(): WidgetConfig {
	const c = window.itsdeskWidget;
	if ( ! c ) {
		throw new Error( 'itsdeskWidget bootstrap missing' );
	}
	return c;
}

function join( path: string ): string {
	const root = cfg().restRoot.replace( /\/?$/, '/' );
	let clean = path.replace( /^\//, '' );
	// With plain permalinks the root already holds a query (?rest_route=/), so a path's own
	// query has to continue it.
	if ( root.includes( '?' ) && clean.includes( '?' ) ) {
		clean = clean.replace( '?', '&' );
	}
	return root + clean;
}

async function request< T >(
	path: string,
	options: RequestInit = {}
): Promise< T > {
	const c = cfg();
	const headers: Record< string, string > = {
		Accept: 'application/json',
		...( options.headers as Record< string, string > | undefined ),
	};
	if ( c.nonce ) {
		headers[ 'X-WP-Nonce' ] = c.nonce;
	}
	if ( options.body && ! headers[ 'Content-Type' ] ) {
		headers[ 'Content-Type' ] = 'application/json';
	}

	const res = await fetch( join( path ), {
		credentials: 'same-origin',
		...options,
		headers,
	} );

	const data = await res.json().catch( () => ( {} ) );
	if ( ! res.ok ) {
		const msg =
			( data && ( data.message || data.code ) ) ||
			c.i18n.error ||
			'Request failed';
		throw new Error( String( msg ) );
	}
	return data as T;
}

/** Help articles that may answer the customer's question. */
export function searchHelp( question: string ): Promise< { articles: HelpArticle[] } > {
	return request( `itsdesk/v1/help/search?q=${ encodeURIComponent( question ) }` );
}

/** Generic calls for add-on slots. */
export function apiGet< T >( path: string ): Promise< T > {
	return request< T >( path );
}

export function apiPost< T >( path: string, data?: unknown ): Promise< T > {
	return request< T >( path, {
		method: 'POST',
		body: data === undefined ? undefined : JSON.stringify( data ),
	} );
}

export function isAuthed( c: WidgetConfig = cfg() ): boolean {
	return !! c.loggedIn || !! c.guestAuthenticated;
}

export function fetchTickets(): Promise< { tickets: Ticket[] } > {
	return request( 'itsdesk/v1/customer/tickets' );
}

export function fetchUnread(): Promise< { count: number } > {
	return request( 'itsdesk/v1/customer/unread' );
}

export function fetchTicket( id: string ): Promise< Ticket > {
	return request( `itsdesk/v1/customer/tickets/${ encodeURIComponent( id ) }` );
}

export function createTicket( data: {
	subject: string;
	body: string;
	category: string;
	order_id?: number;
	fields?: Record< string, string >;
} ): Promise< Ticket > {
	return request( 'itsdesk/v1/customer/tickets', {
		method: 'POST',
		body: JSON.stringify( data ),
	} );
}

export function replyTicket( id: string, body: string ): Promise< Ticket > {
	return request(
		`itsdesk/v1/customer/tickets/${ encodeURIComponent( id ) }/replies`,
		{
			method: 'POST',
			body: JSON.stringify( { body } ),
		}
	);
}

/** What the new ticket form offers: the categories and the store's extra questions. */
export async function fetchCategories(): Promise< { categories: Category[]; fields: FormField[] } > {
	const res = await request< {
		categories: Array< Category & { hidden?: boolean } >;
		fields?: FormField[];
	} >( 'itsdesk/v1/tickets/categories' );
	// Categories the store hid stay valid for old tickets but are not offered to customers.
	return {
		categories: ( res.categories || [] ).filter( ( c ) => ! c.hidden ),
		fields: Array.isArray( res.fields ) ? res.fields : [],
	};
}

export function fetchOrders(): Promise< {
	orders: OrderSummary[];
	window_days?: number;
} > {
	return request( 'itsdesk/v1/customer/orders' );
}

export function fetchOrder( id: number ): Promise< OrderDetail > {
	return request( `itsdesk/v1/customer/orders/${ id }` );
}

export function guestStart(
	orderId: number,
	email: string
): Promise< { ok: boolean; mail_sent?: boolean } > {
	return request( 'itsdesk/v1/guest/verify/start', {
		method: 'POST',
		body: JSON.stringify( { order_id: orderId, email } ),
	} );
}

export function guestConfirm(
	orderId: number,
	email: string,
	code: string
): Promise< { ok: boolean } > {
	return request( 'itsdesk/v1/guest/verify/confirm', {
		method: 'POST',
		body: JSON.stringify( { order_id: orderId, email, code } ),
	} );
}
