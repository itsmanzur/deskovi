export type BuiltInScreen =
	| 'overview'
	| 'tickets'
	| 'widget'
	| 'privacy'
	| 'notifications'
	| 'macros'
	| 'docs'
	| 'diagnostics'
	| 'activity'
	| 'help';

/** Built-in screen ids, or the id of a screen registered by an add-on. */
export type Screen = BuiltInScreen | ( string & {} );

export type HelpData = {
	settings: { page_id: number; contact_url: string };
	page: { id: number; title: string; status: string; url: string; edit_url: string; has_block: boolean } | null;
	pages: Array< { id: number; title: string } >;
	counts: { published: number; drafts: number; topics: number };
	contact_default: string;
	links: { articles: string; new_article: string; topics: string };
	can_publish_pages: boolean;
};

export type TicketAttachment = {
	id: string;
	message_id?: string | null;
	filename: string;
	mime_type: string;
	size_bytes: number;
	uploaded_by: string;
	created_at: string;
};

export type TicketMessage = {
	id: string;
	author: string;
	body: string;
	internal: boolean;
	created_at: string;
	attachments?: TicketAttachment[];
};

export type Ticket = {
	id: string;
	status: string;
	priority: string;
	category: string;
	subject: string;
	order_id?: number | null;
	order_snapshot?: OrderSnapshot | null;
	form_answers?: FormAnswer[];
	customer_user_id: number;
	customer_email: string;
	customer_name: string;
	idempotency_key?: string;
	assigned_agent_id?: number | null;
	assigned_agent_name?: string | null;
	created_at: string;
	updated_at: string;
	messages: TicketMessage[];
	attachments?: TicketAttachment[];
};

export type Agent = {
	id: number;
	name: string;
	avatar_url?: string;
};

export type OrderTimelineEntry = {
	at: string;
	type: string;
	message: string;
};

export type OrderAddress = {
	first_name?: string;
	last_name?: string;
	company?: string;
	address_1?: string;
	address_2?: string;
	city?: string;
	state?: string;
	postcode?: string;
	country?: string;
	email?: string;
};

export type OrderSnapshot = {
	id: number;
	number: string;
	status: string;
	date_created: string;
	currency: string;
	total: string;
	payment_method_title?: string;
	shipping_method?: string;
	items: Array< { name: string; quantity: number; sku?: string } >;
	billing?: OrderAddress | null;
	shipping?: OrderAddress | null;
	phone?: string | null;
	timeline?: OrderTimelineEntry[];
};

export type TicketOrderResponse = {
	linked: boolean;
	order_id?: number | null;
	order: OrderSnapshot | null;
	error?: string;
	ticket?: Ticket;
};

export type TicketCategory = {
	/** Hidden from forms by the store; still used to label and filter older tickets. */
	hidden?: boolean;
	id: string;
	label: string;
};

export type WidgetSettings = {
	enabled: boolean;
	placement: string;
	theme: string;
	launcher_label: string;
	account_portal: boolean;
	help_suggestions: boolean;
};

export type CannedReply = {
	id: string;
	title: string;
	body: string;
	created_at: string;
	updated_at: string;
};

export type NotificationSettings = {
	agent_new_ticket: boolean;
	agent_new_reply: boolean;
	customer_reply: boolean;
	agent_assigned: boolean;
	/** Extra address (shared inbox) that gets the same alerts as the agents; '' for none. */
	team_email?: string;
};

export type CategoryConfig = {
	builtin: Array< { id: string; label: string; enabled: boolean } >;
	custom: Array< { id: string; label: string } >;
	max_custom: number;
};

export type FormFieldType = 'text' | 'select' | 'checkbox';

/** An extra question customers answer on the new ticket form. */
export type FormField = {
	id?: string;
	label: string;
	type: FormFieldType;
	options: string[];
	required: boolean;
};

export type FormFieldConfig = {
	fields: FormField[];
	max_fields: number;
	max_options: number;
};

/** A customer's answer, stored on the ticket with the question as it was then. */
export type FormAnswer = {
	id: string;
	label: string;
	type: string;
	value: string;
};

export type SetupInfo = {
	state: 'pending' | 'done' | 'dismissed';
	agents: number;
};

export type PrivacySettings = {
	sync_billing_address: boolean;
	sync_phone: boolean;
	diagnostics_consent: boolean;
	historical_import: string;
	retention_days: number;
};

export type OverviewData = {
	hpos_enabled?: boolean;
	widget: WidgetSettings;
	privacy: PrivacySettings;
	desk?: DeskStats;
	setup?: SetupInfo;
};

export type DeskStats = {
	open: number;
	pending: number;
	unassigned: number;
	/** Seconds the longest-waiting open or pending ticket has been there. */
	oldest_waiting: number | null;
	new_7d: number;
	days: Array< { date: string; count: number } >;
};

export type DiagnosticsData = {
	wordpress: string;
	woocommerce: string;
	php: string;
	plugin: string;
	theme: string;
	checks: Array<{ name: string; value: string; status: string }>;
	errors: Array<{ time?: string; code?: string; message?: string }>;
};

export type ActivityData = {
	activity: Array<{ when: string; type: string; event: string; result: string }>;
};

declare global {
	interface Window {
		itsdeskAdmin?: {
			restRoot: string;
			nonce: string;
			version: string;
			apiVersion: number;
			pluginUrl: string;
			currentUserId: number;
			currentUserName: string;
			canManageOrders: boolean;
			capabilities: Record< string, boolean >;
			/** Add-ons append their own keys through the itsdesk_admin_config filter. */
			[ key: string ]: unknown;
		};
	}
}

export {};
