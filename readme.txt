=== Deskovi ===
Contributors: getwpkit
Tags: woocommerce, helpdesk, support, tickets, customer-service
Requires at least: 6.6
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 1.6.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

A lightweight WooCommerce helpdesk: tickets, order context for agents, and an optional customer chat widget — all stored locally on your site.

== Description ==

Deskovi adds a self-contained support ticket system to your WooCommerce store. Customers can open tickets (logged in or as a verified guest), agents reply from a dashboard inside wp-admin, and every ticket can be linked to the relevant order automatically.

**Features**

* Ticket system with replies, status, priority, and file attachments
* WooCommerce order context for agents (HPOS-compatible)
* Issue refunds or resend the order invoice email directly from a ticket
* Agent assignment, with per-agent ticket filtering
* Bulk status changes and bulk delete on the admin ticket list
* CSV export of tickets (respects the current search/filter)
* Canned replies (macros): reusable reply templates with one-click insert and placeholder substitution
* Help center: help articles grouped by topic, a public help page with search, and a search block for any page
* Matching help articles suggested in the new ticket form while the customer types
* A Support tab in WooCommerce My Account, "Get help" buttons on orders, and a "Deskovi support" block and shortcode for your own Support page
* Up to 8 questions of your own on the new ticket form, and your own ticket categories
* A three-step setup for new stores
* Bengali, French, German and Spanish translations included
* Configurable email notifications for ticket events
* Optional customer chat widget on the storefront
* Guest email OTP verification for visitors who are not logged in
* Privacy export and erase hooks for WordPress Tools → Export / Erase Personal Data
* Admin diagnostics and activity log

All data — tickets, messages, and attachments — is stored in your own WordPress database. Deskovi does not require an external account or send data to any third-party service.

**Requires** [WooCommerce](https://wordpress.org/plugins/woocommerce/).

== Installation ==

1. Install and activate [WooCommerce](https://wordpress.org/plugins/woocommerce/) if it is not already active.
2. Upload the `deskovi` folder to `/wp-content/plugins/`, or install the zip via Plugins → Add New → Upload Plugin.
3. Activate **Deskovi** through the Plugins menu.
4. Open **Deskovi** in the WordPress admin to configure the widget and privacy settings.

== Frequently Asked Questions ==

= Does this plugin require an account? =

No. Deskovi runs entirely on your own site and does not require signing up for any external service.

= Does it work without WooCommerce? =

No. WooCommerce must be installed and active. Deskovi will not load its features until WooCommerce is available.

= Where is customer data stored? =

All ticket, message, and attachment data is stored in your own WordPress database (custom tables). Nothing is sent off-site.

= How do I remove the chat widget? =

Disable the widget from the Deskovi admin settings. When the widget is off, storefront assets are not loaded, except on pages that show the support panel themselves (the My Account Support tab, the block or the shortcode below).

= Can I put the ticket form on my own Support page? =

Yes. Add the "Deskovi support" block, or the shortcode `[deskovi_support]`, to any page. Logged-in customers see their tickets and can reply; guests can log in or continue with their order number and billing email. Use `[deskovi_support view="new"]` (or "Start on: New ticket form" in the block settings) to open the new-ticket form first. Customers also find the same panel under My Account → Support.

= Can customers find answers themselves? =

Yes. Write help articles under Deskovi → Help articles and group them by topic. Deskovi → Help center creates a public "Help center" page that lists them with a search box (or add the "Deskovi help center" block, or `[deskovi_help]`, to a page of your own). The "Deskovi help search" block puts a search box on any other page. Articles are ordinary WordPress content, so they stay on your site if Deskovi is removed.

= Who can write help articles? =

Help articles use the same permissions as WordPress posts: anyone who may write posts (administrators, shop managers, editors, authors) can write them, and publishing needs the right to publish posts. A role that only handles tickets cannot; give that person the Editor role as well.

= How do privacy requests work? =

Deskovi hooks into WordPress personal data export and erase tools so ticket-related personal data can be included when a user requests export or erasure.

= Are file attachments secure? =

Yes. Uploaded files are stored outside direct web access and are only ever served through an authenticated request that checks the requester actually owns the related ticket.

== Source Code ==

This plugin's admin dashboard and customer widget are built from TypeScript/React source using @wordpress/scripts (webpack). The compiled, minified files shipped in assets/admin and assets/widget are generated from this source.

Full source, build tooling, and build instructions (npm install && npm run build) are publicly available at:
https://github.com/itsmanzur/deskovi

== Screenshots ==

1. Tickets — manage tickets and conversation history from wp-admin
2. Customer widget — optional storefront chat for shoppers

== Fonts ==

The admin screen uses Inter (Latin) and Hind Siliguri (Bengali), both under the SIL Open Font License 1.1. The licence texts are in assets/fonts/.

== Changelog ==

= 1.6.0 =
* Support tab in WooCommerce My Account: customers see, open and reply to their tickets there, and each order gets a "Get help" button that starts a ticket about it (and lists open tickets already about that order). On by default, can be switched off under Widget
* "Deskovi support" block and `[deskovi_support]` shortcode to put the same panel on your own Support page
* Help center: help articles grouped by topic, a public help page with search, a search block, and `[deskovi_help]`
* The new ticket form suggests up to three matching help articles while the customer types
* Your own questions on the new ticket form (up to 8: short text, dropdown or checkbox, optionally required); agents see the answers on the ticket
* Ticket categories can be switched off, and up to 12 of your own added
* A three-step setup for new installs (stores already using Deskovi never see it)
* Notifications: an optional team email address for agent alerts; an invalid address is now reported instead of clearing the saved one
* Bengali, French, German and Spanish translations
* For add-ons: `itsdesk_ticket_exclude_ids`, `itsdesk_help_suggest_post_type`, `itsdesk_help_suggest_browse_url`, `itsdesk_form_fields`, `itsdesk_setup_state` and `itsdesk_account_endpoint` filters
* The database gains one column for form answers; it is added automatically
* Fix: in the dark theme the heading of the support panel was unreadable, and the main button had too little contrast

= 1.5.0 =
* Split a ticket: move a message and everything after it into a new ticket for the same customer and order, with an internal note on both; files go with their message and the customer is not emailed
* Add `TicketService::import()` (a quiet way for add-ons to store finished conversations: nothing is sent and no events fire), `itsdesk_ticket_split` and `itsdesk_ticket_imported` actions, and `itsdesk_ticket_scope` / `itsdesk_can_access_ticket` filters so an add-on can limit an agent to their own tickets
* Docs & Features lists more of what the optional Deskovi Pro add-on offers (team tools, order tools, connections, importer)
* Fix: a 1px vertical scrollbar on tab bars
* Fix: an agent limited to their own tickets could still download attachments from, and see counts for, other agents' tickets

= 1.4.0 =
* New admin design: a grouped side menu (Work, Insights, Automate, Channels, Settings), a real Overview with what is waiting, new tickets per day and the latest tickets, a calmer ticket list and one set of type sizes
* New fonts: Inter for English and Hind Siliguri for Bengali, bundled with the plugin and loaded only on Deskovi's own admin screen (nothing comes from an outside server); Bengali text gets more line spacing
* The chat widget now uses your store's own font
* Merge duplicate tickets: move every message and file of one ticket into another, with an internal note that records it and an action for add-ons
* Ticket list: filter by status (including "Open or pending"), priority and category as well as assignee and search, with the CSV export following the same filters, and saved views per agent (up to 20)
* Store managers are given ticket access once, when Deskovi is activated, instead of on every page load, so an owner can take it away (for example with Deskovi Pro's roles screen)
* Accessibility: ticket rows work with the keyboard, controls have names, the chat widget ties each label to its field, announces errors, takes focus when it opens and returns it to the launcher button when it closes, and the amber status colour now meets the contrast minimum
* Docs & Features is rewritten: every feature and a guide for each, and it shows what the optional Deskovi Pro add-on offers
* Add a documented extension API (hooks, filters, an admin JavaScript registry and a storefront-widget slot) so add-on plugins can attach without modifying Deskovi; screens can be placed in a menu group, bring icons and add cards and guides to Docs & Features
* Add a central permission check (`itsdesk_user_can` filter); default behaviour is unchanged
* Add `itsdesk_ticket_status_changed`, `itsdesk_ticket_priority_changed` and `itsdesk_order_refunded` actions, read-only reporting helpers and `TicketService::list_for_order()` for add-ons
* Fix: the WordPress personal-data eraser now actually deletes a customer's tickets, messages and attachment files
* Fix: attachments belonging to internal notes are no longer listed in, or downloadable through, the customer ticket view
* Fix: creating a ticket now fails with a clear error if it could not be stored, and over-long subjects/names are cut instead of breaking the insert
* Fix: two messages stored within the same second could appear in the wrong order
* Fix: uninstall now also removes notification settings, canned replies, uploaded attachments and the capability from the Shop Manager role
* Improve: faster ticket lists and reports on large stores (new database indexes on the ticket table)
* Improve: the personal-data export now includes customer-visible messages and attachment file names
* Improve: notification emails skip an empty recipient and can carry attachments
* Raise the minimum WordPress version to 6.6 (required by the admin app's JavaScript runtime)

= 1.3.0 =
* Add ticket priority (Low/Normal/High/Urgent)
* Add bulk actions on the admin ticket list: multi-select status change and delete
* Add CSV export of tickets, respecting the current search/assignee filter
* Add issue-refund and resend-invoice actions directly from a ticket's linked order

= 1.2.0 =
* Add server-side pagination to the admin tickets list
* Add ticket search by subject, customer name, or email
* Add server-side assignee filter (All / Unassigned / Assigned to me)

= 1.1.0 =
* Add canned replies (macros): reusable reply templates with one-click insert and placeholder substitution ({customer_name}, {customer_email}, {order_id}, {agent_name})
* Add file attachment upload UI in the agent reply composer
* Add agent assignment and per-agent ticket filtering
* Add configurable email notification settings for ticket events

= 1.0.0 =
* Initial public release
* Local ticket system with order context (HPOS-aware)
* File attachments
* Optional customer chat widget and guest OTP
* Privacy export / erase integration
* Admin diagnostics

== Upgrade Notice ==

= 1.6.0 =
Adds the My Account Support tab, a help center, your own form questions and four translations. The My Account Support tab is on by default; you can switch it off under Widget. Update Deskovi before updating Deskovi Pro to 1.1.

= 1.5.0 =
Adds ticket splitting and the hooks Deskovi Pro 1.0 needs (quiet import, own-tickets-only scope). Update Deskovi before installing Deskovi Pro.

= 1.4.0 =
New admin design, ticket merge, list filters and saved views, accessibility fixes and an extension API for add-ons.

= 1.3.0 =
Adds ticket priority, bulk status/delete actions, CSV export, and order refund/resend-invoice actions from a ticket.

= 1.0.0 =
Initial public release.
