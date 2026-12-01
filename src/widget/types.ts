export type WidgetConfig = {
	restRoot: string;
	nonce: string;
	loggedIn: boolean;
	guestAuthenticated?: boolean;
	guestOrderId?: number;
	loginUrl: string;
	/** False when the script loads only for the My Account Support tab (no floating launcher). */
	launcher?: boolean | string;
	placement: 'bottom-right' | 'bottom-left' | string;
	theme: 'system' | 'light' | 'dark' | string;
	launcherLabel: string;
	assetUrl: string;
	i18n: Record< string, string >;
	/** Help articles suggested in the new ticket form. */
	help?: { suggest: boolean; url: string; minChars: number };
	/** Keys added by add-ons through the `itsdesk_widget_config` filter. */
	pro?: Record< string, unknown >;
};

export type HelpArticle = {
	id: number;
	title: string;
	url: string;
	summary: string;
};

export type TicketMessage = {
	id: string;
	author: string;
	body: string;
	internal?: boolean;
	created_at: string;
	attachments?: Array< {
		id: string;
		filename: string;
		mime?: string;
		size?: number;
		url: string;
	} >;
};

export type Ticket = {
	id: string;
	status: string;
	category: string;
	subject: string;
	order_id?: number | null;
	unread?: boolean;
	form_answers?: FormAnswer[];
	created_at: string;
	updated_at: string;
	messages: TicketMessage[];
};

export type OrderSummary = {
	id: number;
	number: string;
	status: string;
	total: string;
	currency: string;
	date_created: string;
};

export type OrderDetail = OrderSummary & {
	status_label?: string;
	payment_method_title?: string;
	shipping_method?: string;
	view_order_url?: string;
	tracking?: Array< { number: string; provider?: string } >;
	items?: Array< { name: string; quantity: number; sku?: string } >;
};

export type Category = { id: string; label: string };

/** An extra question on the new ticket form. */
export type FormField = {
	id: string;
	label: string;
	type: 'text' | 'select' | 'checkbox' | string;
	options: string[];
	required: boolean;
};

/** A customer's answer, copied onto the ticket with the question as it was then. */
export type FormAnswer = {
	id: string;
	label: string;
	type: string;
	value: string;
};

declare global {
	interface Window {
		itsdeskWidget?: WidgetConfig;
	}

	// eslint-disable-next-line no-var
	var __webpack_public_path__: string;
}

export {};
