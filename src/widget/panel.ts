import {
	createTicket,
	fetchCategories,
	fetchOrder,
	fetchOrders,
	fetchTicket,
	fetchTickets,
	guestConfirm,
	guestStart,
	isAuthed,
	replyTicket,
	searchHelp,
} from './api';
import type { Category, FormField, HelpArticle, OrderDetail, OrderSummary, Ticket, WidgetConfig } from './types';
import { getSlots, slotApi } from './extensions';
import type { CreateForm } from './extensions';
import { panelStyles } from './panel-styles';

type View = 'list' | 'create' | 'thread' | 'welcome' | 'guest' | 'orders' | 'order';

type PanelState = {
	view: View;
	tickets: Ticket[];
	categories: Category[];
	/** The store's extra questions on the new ticket form, and the customer's answers by field id. */
	fields: FormField[];
	answers: Record< string, string >;
	orders: OrderSummary[];
	orderDetail: OrderDetail | null;
	selected: Ticket | null;
	busy: boolean;
	error: string;
	subject: string;
	body: string;
	category: string;
	orderId: string;
	reply: string;
	guestOrder: string;
	guestEmail: string;
	guestCode: string;
	guestStep: 'form' | 'code';
	/** Help articles matching what the customer typed, and the words they were found for. */
	help: HelpArticle[];
	helpQuery: string;
};

function t( cfg: WidgetConfig, key: string ): string {
	return cfg.i18n[ key ] || key;
}

function resolveTheme( theme: string ): 'light' | 'dark' {
	if ( theme === 'dark' || theme === 'light' ) {
		return theme;
	}
	if (
		typeof window.matchMedia === 'function' &&
		window.matchMedia( '(prefers-color-scheme: dark)' ).matches
	) {
		return 'dark';
	}
	return 'light';
}

function formatWhen( value: string ): string {
	if ( ! value ) {
		return '';
	}
	const d = new Date( value );
	if ( Number.isNaN( d.getTime() ) ) {
		return value;
	}
	return d.toLocaleString( undefined, {
		month: 'short',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	} );
}

function esc( s: string ): string {
	return s
		.replace( /&/g, '&amp;' )
		.replace( /</g, '&lt;' )
		.replace( />/g, '&gt;' )
		.replace( /"/g, '&quot;' );
}

/** In-page layout for the My Account Support tab: no floating box, no close button. */
const inlineStyles = `
.dk-panel.is-inline{position:static;z-index:auto;width:100%;max-height:none;bottom:auto;left:auto;right:auto;box-shadow:none;border-radius:10px}
.dk-panel.is-inline .dk-body{min-height:220px;overflow:visible}
.dk-panel.is-inline .dk-foot{flex-direction:row;flex-wrap:wrap;justify-content:flex-end}
.dk-panel.is-inline .dk-foot textarea{flex:1 1 100%;width:100%;border:1px solid var(--dk-line);border-radius:8px;padding:8px 10px;font:inherit;color:var(--dk-ink);background:var(--dk-surface)}
.dk-related{margin:0 0 12px;padding:10px 12px;border:1px solid var(--dk-line);border-radius:10px;background:var(--dk-surface)}
.dk-related p{margin:0 0 6px}
.dk-related .dk-ticket{margin-bottom:6px}
.dk-helpsug:empty{display:none}
.dk-helpsug{margin:-2px 0 12px;padding:10px 12px;border:1px solid var(--dk-line);border-radius:10px;background:var(--dk-canvas)}
.dk-helpsug p{margin:0 0 6px;font-weight:600;font-size:13px}
.dk-helpsug ul{margin:0;padding:0;list-style:none}
.dk-helpsug li{margin:0 0 8px}
.dk-helpsug a{color:var(--dk-accent);font-weight:600;text-decoration:none}
.dk-helpsug a:hover,.dk-helpsug a:focus{text-decoration:underline}
.dk-helpsug span{display:block;color:var(--dk-muted);font-size:12px}
.dk-helpsug .dk-helpsug__all{font-size:12px;font-weight:400}
.dk-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
:host([data-theme="dark"]) .dk-head{background:var(--dk-surface);color:var(--dk-ink);border-bottom:1px solid var(--dk-line)}
:host([data-theme="dark"]) .dk-btn-primary{color:#102a33}
`;

export type PanelOptions = {
	/** Render in the page (My Account) instead of as a floating dialog. */
	inline?: boolean;
	/** Open the new-ticket form for this order straight away. */
	orderId?: number;
	/** Start on the ticket list (default) or the new-ticket form ([deskovi_support view="new"]). */
	view?: 'tickets' | 'new';
};

/**
 * Mount conversation UI into an existing shadow root.
 */
export function mountPanel(
	host: HTMLElement,
	shadow: ShadowRoot,
	cfg: WidgetConfig,
	onClose: () => void,
	opts: PanelOptions = {}
): void {
	const inline = !! opts.inline;
	const panel = document.createElement( 'div' );
	panel.className = inline
		? 'dk-panel is-inline'
		: 'dk-panel ' + ( cfg.placement === 'bottom-left' ? 'is-left' : 'is-right' );
	panel.setAttribute( 'role', inline ? 'region' : 'dialog' );
	panel.setAttribute( 'aria-label', t( cfg, 'support' ) );

	const state: PanelState = {
		view: isAuthed( cfg ) ? 'list' : 'welcome',
		tickets: [],
		categories: [],
		fields: [],
		answers: {},
		orders: [],
		orderDetail: null,
		selected: null,
		busy: false,
		error: '',
		subject: '',
		body: '',
		category: 'order',
		orderId: cfg.guestOrderId ? String( cfg.guestOrderId ) : '',
		reply: '',
		guestOrder: cfg.guestOrderId ? String( cfg.guestOrderId ) : '',
		guestEmail: '',
		guestCode: '',
		guestStep: 'form',
		help: [],
		helpQuery: '',
	};

	const styleEl = document.createElement( 'style' );
	styleEl.textContent = panelStyles + inlineStyles;
	if ( ! shadow.querySelector( 'style[data-dk-panel]' ) ) {
		styleEl.setAttribute( 'data-dk-panel', '1' );
		shadow.appendChild( styleEl );
	}

	shadow.appendChild( panel );

	// ---- Add-on slots in the new-ticket form (window.itsdesk.widget.registerSlot) ----
	const slotHosts = new Map< string, { host: HTMLElement; cleanup?: () => void } >();
	const formListeners = new Set< ( form: CreateForm ) => void >();

	const currentForm = (): CreateForm => ( {
		subject: state.subject,
		body: state.body,
		category: state.category,
		order_id: state.orderId ? parseInt( state.orderId, 10 ) || null : null,
	} );

	const notifyForm = () => {
		if ( state.view !== 'create' ) {
			return;
		}
		formListeners.forEach( ( cb ) => {
			try {
				cb( currentForm() );
			} catch ( e ) {
				// eslint-disable-next-line no-console
				console.error( '[Deskovi] slot listener failed', e );
			}
		} );
	};

	const teardownSlots = () => {
		slotHosts.forEach( ( entry ) => {
			try {
				entry.cleanup?.();
			} catch ( e ) {
				// eslint-disable-next-line no-console
				console.error( '[Deskovi] slot cleanup failed', e );
			}
			entry.host.remove();
		} );
		slotHosts.clear();
		formListeners.clear();
	};

	// A slot is mounted once per visit to the form; render() only moves its element into the fresh markup.
	const attachSlots = () => {
		if ( state.view !== 'create' ) {
			teardownSlots();
			return;
		}
		const holder = panel.querySelector( '[data-slot="ticket.create.aside"]' );
		if ( ! holder ) {
			return;
		}
		for ( const reg of getSlots( 'ticket.create.aside' ) ) {
			let entry = slotHosts.get( reg.id );
			if ( ! entry ) {
				const host = document.createElement( 'div' );
				host.className = 'dk-slot-host';
				entry = { host };
				slotHosts.set( reg.id, entry );
				try {
					const cleanup = reg.mount( host, {
						config: cfg,
						form: currentForm,
						onChange: ( cb ) => {
							formListeners.add( cb );
							return () => formListeners.delete( cb );
						},
						api: slotApi,
						dismiss: () => {
							void loadList();
						},
					} );
					if ( typeof cleanup === 'function' ) {
						entry.cleanup = cleanup;
					}
				} catch ( e ) {
					// eslint-disable-next-line no-console
					console.error( '[Deskovi] slot failed', reg.id, e );
				}
			}
			holder.appendChild( entry.host );
		}
	};

	const withBusy = async ( fn: () => Promise< void > ) => {
		state.busy = true;
		state.error = '';
		render();
		try {
			await fn();
		} catch ( e ) {
			state.error = e instanceof Error ? e.message : t( cfg, 'error' );
		} finally {
			state.busy = false;
			render();
		}
	};

	const loadList = () =>
		withBusy( async () => {
			const res = await fetchTickets();
			state.tickets = res.tickets || [];
			state.view = 'list';
			state.selected = null;
		} );

	/** Categories and extra questions for a fresh form; earlier answers are cleared. */
	const useFormOptions = ( opts: { categories: Category[]; fields: FormField[] } ) => {
		state.categories = opts.categories || [];
		state.fields = opts.fields || [];
		state.answers = {};
	};

	const openCreate = () =>
		withBusy( async () => {
			const [ cats, orders ] = await Promise.all( [
				fetchCategories(),
				fetchOrders(),
			] );
			useFormOptions( cats );
			state.orders = orders.orders || [];
			if ( state.categories[ 0 ] ) {
				state.category = state.categories[ 0 ].id;
			}
			if ( ! state.orderId && state.orders[ 0 ] ) {
				state.orderId = String( state.orders[ 0 ].id );
			}
			state.view = 'create';
			state.subject = '';
			state.body = '';
		} );

	/** "Get help" on an order: list first (for earlier tickets about it), then the form for that order. */
	const openForOrder = ( orderId: number ) =>
		withBusy( async () => {
			const [ list, cats, orders ] = await Promise.all( [
				fetchTickets(),
				fetchCategories(),
				fetchOrders(),
			] );
			state.tickets = list.tickets || [];
			useFormOptions( cats );
			state.orders = orders.orders || [];
			let order = state.orders.find( ( o ) => o.id === orderId ) || null;
			if ( ! order ) {
				// Older than the recent-orders window: fetch it so the form can still select it.
				const detail = await fetchOrder( orderId );
				order = detail;
				state.orders = [ detail, ...state.orders ];
			}
			const hasOrderCat = state.categories.some( ( c ) => c.id === 'order' );
			state.category = hasOrderCat ? 'order' : state.categories[ 0 ]?.id || 'order';
			state.orderId = String( order.id );
			state.subject = t( cfg, 'helpWithOrder' ).replace( '%s', order.number );
			state.body = '';
			state.selected = null;
			state.view = 'create';
		} );

	const openOrders = () =>
		withBusy( async () => {
			const res = await fetchOrders();
			state.orders = res.orders || [];
			state.view = 'orders';
			state.orderDetail = null;
		} );

	const openOrder = ( id: number ) =>
		withBusy( async () => {
			state.orderDetail = await fetchOrder( id );
			state.view = 'order';
		} );

	const requestFromOrder = ( kind: 'refund' | 'cancel' ) =>
		withBusy( async () => {
			const order = state.orderDetail;
			if ( ! order ) {
				return;
			}
			const [ cats, orders ] = await Promise.all( [
				fetchCategories(),
				fetchOrders(),
			] );
			useFormOptions( cats );
			state.orders = orders.orders || [];
			// The store may have turned the return or cancel category off.
			state.category = state.categories.some( ( c ) => c.id === kind )
				? kind
				: state.categories[ 0 ]?.id || 'other';
			state.orderId = String( order.id );
			state.subject =
				kind === 'cancel'
					? `Cancel request for order #${ order.number }`
					: `Return request for order #${ order.number }`;
			state.body =
				kind === 'cancel'
					? `I would like to cancel order #${ order.number }.`
					: `I would like to return items from order #${ order.number }.`;
			state.view = 'create';
		} );

	const openThread = ( id: string ) =>
		withBusy( async () => {
			const ticket = await fetchTicket( id );
			state.selected = ticket;
			state.view = 'thread';
			state.reply = '';
		} );

	const submitCreate = () =>
		withBusy( async () => {
			if ( ! state.subject.trim() || ! state.body.trim() ) {
				state.error = t( cfg, 'error' );
				return;
			}
			const missing = state.fields.find(
				( f ) => f.required && ! ( state.answers[ f.id ] || '' ).trim()
			);
			if ( missing ) {
				state.error = ( t( cfg, 'answerRequired' ) || '%s' ).replace( '%s', missing.label );
				return;
			}
			const fields: Record< string, string > = {};
			state.fields.forEach( ( f ) => {
				const value = ( state.answers[ f.id ] || '' ).trim();
				if ( value ) {
					fields[ f.id ] = value;
				}
			} );
			const payload: {
				subject: string;
				body: string;
				category: string;
				order_id?: number;
				fields?: Record< string, string >;
			} = {
				subject: state.subject.trim(),
				body: state.body.trim(),
				category: state.category,
				fields,
			};
			if ( state.orderId ) {
				payload.order_id = parseInt( state.orderId, 10 );
			}
			const ticket = await createTicket( payload );
			state.selected = ticket;
			state.view = 'thread';
		} );

	const submitReply = () =>
		withBusy( async () => {
			if ( ! state.selected || ! state.reply.trim() ) {
				return;
			}
			const ticket = await replyTicket(
				state.selected.id,
				state.reply.trim()
			);
			state.selected = ticket;
			state.reply = '';
		} );

	const sendGuestCode = () =>
		withBusy( async () => {
			const orderId = parseInt( state.guestOrder, 10 );
			await guestStart( orderId, state.guestEmail.trim() );
			state.guestStep = 'code';
			state.error = '';
		} );

	const confirmGuest = () =>
		withBusy( async () => {
			const orderId = parseInt( state.guestOrder, 10 );
			await guestConfirm(
				orderId,
				state.guestEmail.trim(),
				state.guestCode.trim()
			);
			cfg.guestAuthenticated = true;
			cfg.guestOrderId = orderId;
			state.orderId = String( orderId );
			await loadList();
		} );

	function renderHead( title: string, showBack: boolean ): string {
		const close = inline
			? ''
			: `<button type="button" class="dk-icon-btn" data-act="close" aria-label="${ esc(
					t( cfg, 'close' )
			  ) }">×</button>`;
		return `
			<div class="dk-head">
				<div class="dk-row">
					${
						showBack
							? `<button type="button" class="dk-icon-btn" data-act="back" aria-label="${ esc(
									t( cfg, 'back' )
							  ) }">←</button>`
							: ''
					}
					<h2>${ esc( title ) }</h2>
				</div>
				${ close }
			</div>
		`;
	}

	/** Open tickets already linked to the order being asked about, so the customer can continue one. */
	function renderRelated(): string {
		const orderId = parseInt( state.orderId, 10 ) || 0;
		if ( ! orderId ) {
			return '';
		}
		const related = state.tickets.filter(
			( tk ) =>
				Number( tk.order_id ) === orderId && tk.status !== 'closed' && tk.status !== 'resolved'
		);
		if ( ! related.length ) {
			return '';
		}
		const rows = related
			.map(
				( tk ) => `
				<button type="button" class="dk-ticket" data-act="open" data-id="${ esc( tk.id ) }">
					<strong>${ esc( tk.subject ) }</strong>
					<span>${ esc( tk.status ) } · ${ esc( formatWhen( tk.updated_at ) ) }</span>
				</button>`
			)
			.join( '' );
		return `<div class="dk-related"><p class="dk-muted">${ esc(
			t( cfg, 'orderTickets' )
		) }</p>${ rows }</div>`;
	}

	function renderWelcome(): string {
		return `
			${ renderHead( t( cfg, 'support' ), false ) }
			<div class="dk-body">
				<p><strong>${ esc( t( cfg, 'loginTitle' ) ) }</strong></p>
				<p class="dk-muted">${ esc( t( cfg, 'loginBody' ) ) }</p>
				${ state.error ? `<p class="dk-error">${ esc( state.error ) }</p>` : '' }
			</div>
			<div class="dk-foot">
				<a class="dk-btn dk-btn-primary" href="${ esc( cfg.loginUrl ) }">${ esc(
					t( cfg, 'loginAction' )
				) }</a>
				<button type="button" class="dk-btn dk-btn-secondary" data-act="guest">
					${ esc( t( cfg, 'guestAction' ) ) }
				</button>
			</div>
		`;
	}

	function renderGuest(): string {
		if ( state.guestStep === 'code' ) {
			return `
				${ renderHead( t( cfg, 'guestAction' ), true ) }
				<div class="dk-body">
					<p class="dk-muted">${ esc( t( cfg, 'guestSent' ) ) }</p>
					${ state.error ? `<p class="dk-error">${ esc( state.error ) }</p>` : '' }
					<div class="dk-field">
						<label>${ esc( t( cfg, 'guestCode' ) ) }</label>
						<input type="text" inputmode="numeric" data-field="guestCode" value="${ esc(
							state.guestCode
						) }" />
					</div>
				</div>
				<div class="dk-foot">
					<button type="button" class="dk-btn dk-btn-primary" data-act="guest-confirm" ${
						state.busy ? 'disabled' : ''
					}>${ esc( t( cfg, 'guestConfirm' ) ) }</button>
				</div>
			`;
		}
		return `
			${ renderHead( t( cfg, 'guestAction' ), true ) }
			<div class="dk-body">
				${ state.error ? `<p class="dk-error">${ esc( state.error ) }</p>` : '' }
				<div class="dk-field">
					<label>${ esc( t( cfg, 'guestOrder' ) ) }</label>
					<input type="text" data-field="guestOrder" value="${ esc( state.guestOrder ) }" />
				</div>
				<div class="dk-field">
					<label>${ esc( t( cfg, 'guestEmail' ) ) }</label>
					<input type="email" data-field="guestEmail" value="${ esc( state.guestEmail ) }" />
				</div>
			</div>
			<div class="dk-foot">
				<button type="button" class="dk-btn dk-btn-primary" data-act="guest-send" ${
					state.busy ? 'disabled' : ''
				}>${ esc( t( cfg, 'guestSendCode' ) ) }</button>
			</div>
		`;
	}

	function renderList(): string {
		const rows =
			state.tickets.length === 0
				? `<p class="dk-muted">${ esc( t( cfg, 'empty' ) ) }</p>`
				: state.tickets
						.map(
							( ticket ) => `
					<button type="button" class="dk-ticket" data-act="open" data-id="${ esc(
						ticket.id
					) }">
						<strong>${ esc( ticket.subject ) }${
								ticket.unread ? ` · ${ esc( t( cfg, 'unread' ) ) }` : ''
						}</strong>
						<span>${ esc( ticket.status ) } · ${ esc( formatWhen( ticket.updated_at ) ) }</span>
					</button>`
						)
						.join( '' );

		return `
			${ renderHead( t( cfg, 'tickets' ), false ) }
			<div class="dk-body">
				${ state.error ? `<p class="dk-error">${ esc( state.error ) }</p>` : '' }
				${ state.busy ? `<p class="dk-muted">${ esc( t( cfg, 'loading' ) ) }</p>` : rows }
			</div>
			<div class="dk-foot">
				<button type="button" class="dk-btn dk-btn-secondary" data-act="orders" ${
					state.busy ? 'disabled' : ''
				}>${ esc( t( cfg, 'orders' ) ) }</button>
				<button type="button" class="dk-btn dk-btn-primary" data-act="create" ${
					state.busy ? 'disabled' : ''
				}>${ esc( t( cfg, 'newTicket' ) ) }</button>
			</div>
		`;
	}

	function renderOrders(): string {
		const rows =
			state.orders.length === 0
				? `<p class="dk-muted">${ esc( t( cfg, 'emptyOrders' ) ) }</p>`
				: state.orders
						.map(
							( o ) => `
					<button type="button" class="dk-ticket" data-act="open-order" data-id="${ o.id }">
						<strong>#${ esc( o.number ) }</strong>
						<span>${ esc( o.status ) } · ${ esc( o.currency ) } ${ esc( o.total ) }</span>
					</button>`
						)
						.join( '' );

		return `
			${ renderHead( t( cfg, 'orders' ), true ) }
			<div class="dk-body">
				${ state.error ? `<p class="dk-error">${ esc( state.error ) }</p>` : '' }
				${ state.busy ? `<p class="dk-muted">${ esc( t( cfg, 'loading' ) ) }</p>` : rows }
			</div>
		`;
	}

	function renderOrderDetail(): string {
		const order = state.orderDetail;
		if ( ! order ) {
			return renderOrders();
		}
		const tracking =
			order.tracking && order.tracking.length
				? order.tracking
						.map(
							( tr ) =>
								`<p class="dk-muted"><strong>${ esc( t( cfg, 'tracking' ) ) }</strong>: ${
									tr.provider ? esc( tr.provider ) + ' · ' : ''
								}${ esc( tr.number ) }</p>`
						)
						.join( '' )
				: `<p class="dk-muted">${ esc( t( cfg, 'noTracking' ) ) }</p>`;
		const items = ( order.items || [] )
			.map(
				( item ) =>
					`<li>${ esc( String( item.quantity || 1 ) ) }× ${ esc( item.name ) }</li>`
			)
			.join( '' );

		return `
			${ renderHead( t( cfg, 'orderDetail' ), true ) }
			<div class="dk-body">
				${ state.error ? `<p class="dk-error">${ esc( state.error ) }</p>` : '' }
				<p><strong>#${ esc( order.number ) }</strong> · ${ esc(
					order.status_label || order.status
				) }</p>
				<p class="dk-muted">${ esc( order.currency ) } ${ esc( order.total ) }${
					order.payment_method_title
						? ` · ${ esc( order.payment_method_title ) }`
						: ''
				}</p>
				${ tracking }
				${ items ? `<ul>${ items }</ul>` : '' }
				${
					order.view_order_url
						? `<p><a class="dk-btn dk-btn-secondary" href="${ esc(
								order.view_order_url
						  ) }" target="_blank" rel="noopener">${ esc(
								t( cfg, 'viewOrder' )
						  ) }</a></p>`
						: ''
				}
			</div>
			<div class="dk-foot">
				<button type="button" class="dk-btn dk-btn-secondary" data-act="request-return" ${
					state.busy ? 'disabled' : ''
				}>${ esc( t( cfg, 'requestReturn' ) ) }</button>
				<button type="button" class="dk-btn dk-btn-primary" data-act="request-cancel" ${
					state.busy ? 'disabled' : ''
				}>${ esc( t( cfg, 'requestCancel' ) ) }</button>
			</div>
		`;
	}

	/** One of the store's extra questions. Answers live in state.answers, keyed by field id. */
	function renderFormField( field: FormField ): string {
		const value = state.answers[ field.id ] || '';
		const attr = `data-answer="${ esc( field.id ) }"${ field.required ? ' required aria-required="true"' : '' }`;
		if ( field.type === 'checkbox' ) {
			return `
				<div class="dk-field">
					<label class="dk-check">
						<input type="checkbox" ${ attr } ${ value ? 'checked' : '' } />
						<span>${ esc( field.label ) }</span>
					</label>
				</div>`;
		}
		const req = field.required
			? ` <span class="dk-req">(${ esc( t( cfg, 'required' ) || 'required' ) })</span>`
			: '';
		if ( field.type === 'select' ) {
			const opts =
				`<option value="">${ esc( t( cfg, 'choose' ) || '' ) }</option>` +
				field.options
					.map(
						( o ) =>
							`<option value="${ esc( o ) }" ${ o === value ? 'selected' : '' }>${ esc( o ) }</option>`
					)
					.join( '' );
			return `
				<div class="dk-field">
					<label>${ esc( field.label ) }${ req }</label>
					<select ${ attr }>${ opts }</select>
				</div>`;
		}
		return `
			<div class="dk-field">
				<label>${ esc( field.label ) }${ req }</label>
				<input type="text" maxlength="500" ${ attr } value="${ esc( value ) }" />
			</div>`;
	}

	/** The customer's own answers at the top of a ticket. */
	function renderAnswers( ticket: Ticket ): string {
		const answers = ticket.form_answers || [];
		if ( ! answers.length ) {
			return '';
		}
		return `<dl class="dk-answers">${ answers
			.map(
				( a ) =>
					`<div><dt>${ esc( a.label ) }:</dt><dd>${ esc(
						a.type === 'checkbox' ? t( cfg, 'yes' ) || '✓' : a.value
					) }</dd></div>`
			)
			.join( '' ) }</dl>`;
	}

	function renderCreate(): string {
		const catOpts = state.categories
			.map(
				( c ) =>
					`<option value="${ esc( c.id ) }" ${
						c.id === state.category ? 'selected' : ''
					}>${ esc( c.label ) }</option>`
			)
			.join( '' );
		const orderOpts =
			`<option value="">${ esc( t( cfg, 'orderNone' ) ) }</option>` +
			state.orders
				.map(
					( o ) =>
						`<option value="${ o.id }" ${
							String( o.id ) === state.orderId ? 'selected' : ''
						}>#${ esc( o.number ) } · ${ esc( o.status ) } · ${ esc(
							o.currency
						) } ${ esc( o.total ) }</option>`
				)
				.join( '' );

		return `
			${ renderHead( t( cfg, 'newTicket' ), true ) }
			<div class="dk-body">
				${ state.error ? `<p class="dk-error">${ esc( state.error ) }</p>` : '' }
				${ renderRelated() }
				<div class="dk-field">
					<label>${ esc( t( cfg, 'subject' ) ) }</label>
					<input type="text" data-field="subject" value="${ esc( state.subject ) }" />
				</div>
				<div class="dk-helpsug" data-help-suggest aria-live="polite">${ renderHelp() }</div>
				<div class="dk-field">
					<label>${ esc( t( cfg, 'category' ) ) }</label>
					<select data-field="category">${ catOpts }</select>
				</div>
				<div class="dk-field">
					<label>${ esc( t( cfg, 'order' ) ) }</label>
					<select data-field="orderId">${ orderOpts }</select>
				</div>
				${ state.fields.map( renderFormField ).join( '' ) }
				<div class="dk-field">
					<label>${ esc( t( cfg, 'message' ) ) }</label>
					<textarea data-field="body">${ esc( state.body ) }</textarea>
				</div>
				<div class="dk-slots" data-slot="ticket.create.aside"></div>
			</div>
			<div class="dk-foot">
				<button type="button" class="dk-btn dk-btn-primary" data-act="submit-create" ${
					state.busy ? 'disabled' : ''
				}>${ esc( t( cfg, 'create' ) ) }</button>
			</div>
		`;
	}

	/** Articles that may answer the question, while the customer writes it. */
	function renderHelp(): string {
		if ( ! state.help.length ) {
			return '';
		}
		const newTab = `<span class="dk-sr"> ${ esc( t( cfg, 'helpNewTab' ) ) }</span>`;
		const items = state.help
			.map(
				( a ) =>
					`<li><a href="${ esc( a.url ) }" target="_blank" rel="noopener">${ esc( a.title ) }${ newTab }</a>${
						a.summary ? `<span>${ esc( a.summary ) }</span>` : ''
					}</li>`
			)
			.join( '' );
		const all = cfg.help?.url
			? `<a class="dk-helpsug__all" href="${ esc( cfg.help.url ) }" target="_blank" rel="noopener">${ esc( t( cfg, 'helpBrowse' ) ) }${ newTab }</a>`
			: '';
		return `<p>${ esc( t( cfg, 'helpSuggest' ) ) }</p><ul>${ items }</ul>${ all }`;
	}

	// Search once the customer pauses: from the subject, or the start of the message while
	// there is no subject yet. Only the suggestion box is redrawn, so typing is never interrupted.
	let helpTimer: ReturnType< typeof setTimeout > | undefined;
	function scheduleHelp(): void {
		const help = cfg.help;
		if ( ! help || ! help.suggest ) {
			return;
		}
		if ( helpTimer ) {
			clearTimeout( helpTimer );
		}
		helpTimer = setTimeout( () => {
			const min = help.minChars || 4;
			const subject = state.subject.trim();
			const body = state.body.trim();
			const query = subject.length >= min ? subject : body.length >= min * 3 ? body.slice( 0, 80 ) : '';
			if ( query === state.helpQuery ) {
				return;
			}
			state.helpQuery = query;
			if ( ! query ) {
				showHelp( [] );
				return;
			}
			searchHelp( query )
				.then( ( res ) => {
					// Ignore an answer that arrives after the customer typed something else.
					if ( state.helpQuery === query ) {
						showHelp( Array.isArray( res.articles ) ? res.articles : [] );
					}
				} )
				.catch( () => undefined );
		}, 450 );
	}

	function showHelp( articles: HelpArticle[] ): void {
		state.help = articles;
		const box = panel.querySelector( '[data-help-suggest]' );
		if ( box ) {
			box.innerHTML = renderHelp();
		}
	}

	function renderThread(): string {
		const ticket = state.selected;
		if ( ! ticket ) {
			return renderList();
		}
		const bubbles = ( ticket.messages || [] )
			.map( ( m ) => {
				const files = ( m.attachments || [] )
					.map(
						( a ) =>
							`<div class="dk-attach"><a href="${ esc(
								a.url
							) }" target="_blank" rel="noopener">${ esc(
								a.filename
							) }</a></div>`
					)
					.join( '' );
				return `
				<div class="dk-bubble ${ m.author === 'agent' ? 'is-agent' : '' }">
					<div class="dk-bubble__meta">${ esc( m.author ) } · ${ esc(
					formatWhen( m.created_at )
				) }</div>
					<p>${ esc( m.body ) }</p>
					${ files }
				</div>`;
			} )
			.join( '' );

		return `
			${ renderHead( ticket.subject, true ) }
			<div class="dk-body">
				${ state.error ? `<p class="dk-error">${ esc( state.error ) }</p>` : '' }
				<p class="dk-muted">${ esc( ticket.status ) }${
					ticket.order_id ? ` · Order #${ ticket.order_id }` : ''
				}</p>
				${ renderAnswers( ticket ) }
				${ bubbles || `<p class="dk-muted">${ esc( t( cfg, 'loading' ) ) }</p>` }
			</div>
			<div class="dk-foot">
				<textarea data-field="reply" placeholder="${ esc( t( cfg, 'reply' ) ) }" rows="2">${ esc(
					state.reply
				) }</textarea>
				<button type="button" class="dk-btn dk-btn-primary" data-act="submit-reply" ${
					state.busy ? 'disabled' : ''
				}>${ esc( t( cfg, 'send' ) ) }</button>
			</div>
		`;
	}

	/**
	 * The markup is built as strings, so tie each label to its control, announce errors and name the
	 * reply box here, once per render, instead of repeating it in every template.
	 */
	function improveAccessibility(): void {
		panel.querySelectorAll( '.dk-field' ).forEach( ( field, index ) => {
			const label = field.querySelector( 'label' );
			const control = field.querySelector( 'input, select, textarea' );
			if ( label && control && ! label.hasAttribute( 'for' ) ) {
				const id = 'dk-field-' + ( control.getAttribute( 'data-field' ) || String( index ) );
				control.setAttribute( 'id', id );
				label.setAttribute( 'for', id );
			}
		} );
		panel.querySelectorAll( '.dk-error' ).forEach( ( el ) => el.setAttribute( 'role', 'alert' ) );
		panel.querySelectorAll( 'textarea[data-field="reply"]' ).forEach( ( el ) => {
			if ( ! el.hasAttribute( 'aria-label' ) ) {
				el.setAttribute( 'aria-label', el.getAttribute( 'placeholder' ) || t( cfg, 'reply' ) );
			}
		} );
	}

	function render(): void {
		if ( state.view === 'welcome' ) {
			panel.innerHTML = renderWelcome();
		} else if ( state.view === 'guest' ) {
			panel.innerHTML = renderGuest();
		} else if ( state.view === 'create' ) {
			panel.innerHTML = renderCreate();
		} else if ( state.view === 'thread' ) {
			panel.innerHTML = renderThread();
		} else if ( state.view === 'orders' ) {
			panel.innerHTML = renderOrders();
		} else if ( state.view === 'order' ) {
			panel.innerHTML = renderOrderDetail();
		} else {
			panel.innerHTML = renderList();
		}
		improveAccessibility();
		attachSlots();
	}

	panel.addEventListener( 'click', ( ev ) => {
		const target = ev.target as HTMLElement | null;
		if ( ! target ) {
			return;
		}
		const actEl = target.closest( '[data-act]' ) as HTMLElement | null;
		if ( ! actEl ) {
			return;
		}
		const act = actEl.getAttribute( 'data-act' );
		if ( act === 'close' ) {
			teardownSlots();
			panel.remove();
			onClose();
			return;
		}
		if ( act === 'back' ) {
			if ( state.view === 'guest' && state.guestStep === 'code' ) {
				state.guestStep = 'form';
				render();
				return;
			}
			if ( state.view === 'guest' ) {
				state.view = 'welcome';
				render();
				return;
			}
			if ( state.view === 'order' ) {
				state.view = 'orders';
				state.orderDetail = null;
				render();
				return;
			}
			if ( state.view === 'orders' ) {
				void loadList();
				return;
			}
			if ( state.view === 'thread' || state.view === 'create' ) {
				void loadList();
			}
			return;
		}
		if ( act === 'guest' ) {
			state.view = 'guest';
			state.guestStep = 'form';
			render();
			return;
		}
		if ( act === 'guest-send' ) {
			void sendGuestCode();
			return;
		}
		if ( act === 'guest-confirm' ) {
			void confirmGuest();
			return;
		}
		if ( act === 'create' ) {
			void openCreate();
			return;
		}
		if ( act === 'orders' ) {
			void openOrders();
			return;
		}
		if ( act === 'open-order' ) {
			const id = parseInt( actEl.getAttribute( 'data-id' ) || '', 10 );
			if ( id ) {
				void openOrder( id );
			}
			return;
		}
		if ( act === 'request-return' ) {
			void requestFromOrder( 'refund' );
			return;
		}
		if ( act === 'request-cancel' ) {
			void requestFromOrder( 'cancel' );
			return;
		}
		if ( act === 'open' ) {
			const id = actEl.getAttribute( 'data-id' );
			if ( id ) {
				void openThread( id );
			}
			return;
		}
		if ( act === 'submit-create' ) {
			void submitCreate();
			return;
		}
		if ( act === 'submit-reply' ) {
			void submitReply();
		}
	} );

	/** Store an answer to one of the extra questions; false when the control is not one. */
	const readAnswer = ( target: Element ): boolean => {
		const id = target.getAttribute( 'data-answer' );
		if ( ! id ) {
			return false;
		}
		const input = target as HTMLInputElement;
		state.answers[ id ] = input.type === 'checkbox' ? ( input.checked ? '1' : '' ) : input.value;
		return true;
	};

	panel.addEventListener( 'input', ( ev ) => {
		const target = ev.target as
			| HTMLInputElement
			| HTMLTextAreaElement
			| HTMLSelectElement
			| null;
		if ( ! target ) {
			return;
		}
		if ( readAnswer( target ) ) {
			return;
		}
		const field = target.getAttribute( 'data-field' );
		if ( ! field ) {
			return;
		}
		const map: Record< string, keyof PanelState > = {
			subject: 'subject',
			body: 'body',
			category: 'category',
			orderId: 'orderId',
			reply: 'reply',
			guestOrder: 'guestOrder',
			guestEmail: 'guestEmail',
			guestCode: 'guestCode',
		};
		const key = map[ field ];
		if ( key ) {
			( state as unknown as Record< string, string > )[ key ] = target.value;
			notifyForm();
			if ( state.view === 'create' && ( field === 'subject' || field === 'body' ) ) {
				scheduleHelp();
			}
		}
	} );

	panel.addEventListener( 'change', ( ev ) => {
		const target = ev.target as HTMLSelectElement | null;
		if ( ! target || readAnswer( target ) ) {
			return;
		}
		const field = target.getAttribute( 'data-field' );
		if ( field === 'category' ) {
			state.category = target.value;
		} else if ( field === 'orderId' ) {
			state.orderId = target.value;
		}
		notifyForm();
	} );

	host.setAttribute( 'data-theme', resolveTheme( cfg.theme ) );
	render();
	if ( ! inline ) {
		panel.setAttribute( 'tabindex', '-1' );
		panel.focus( { preventScroll: true } );
	}
	if ( isAuthed( cfg ) ) {
		if ( opts.orderId && opts.orderId > 0 ) {
			void openForOrder( opts.orderId );
		} else if ( opts.view === 'new' ) {
			void openCreate();
		} else {
			void loadList();
		}
	}
}

export { resolveTheme };
