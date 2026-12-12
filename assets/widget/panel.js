"use strict";
(globalThis["webpackChunkdeskovi"] = globalThis["webpackChunkdeskovi"] || []).push([["panel"],{

/***/ "./src/widget/panel-styles.ts"
/*!************************************!*\
  !*** ./src/widget/panel-styles.ts ***!
  \************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   panelStyles: () => (/* binding */ panelStyles)
/* harmony export */ });
const panelStyles = ":host {\n\tall: initial;\n\tfont-family: var(--dk-widget-font, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Noto Sans Bengali', 'Nirmala UI', sans-serif);\n\tfont-size: 14px;\n\tline-height: 1.45;\n\tcolor: var(--dk-ink, #102a33);\n\t--dk-ink: #102a33;\n\t--dk-muted: #475467;\n\t--dk-line: #e4e7ec;\n\t--dk-accent: #0f766e;\n\t--dk-accent-hover: #0d5f59;\n\t--dk-surface: #ffffff;\n\t--dk-canvas: #f4f6f8;\n\t--dk-danger: #b42318;\n}\n\n:host([data-theme='dark']) {\n\t--dk-ink: #f2f4f7;\n\t--dk-muted: #98a2b3;\n\t--dk-line: #344054;\n\t--dk-accent: #2dd4bf;\n\t--dk-accent-hover: #5eead4;\n\t--dk-surface: #1d2939;\n\t--dk-canvas: #101828;\n\t--dk-danger: #f97066;\n}\n\n* {\n\tbox-sizing: border-box;\n}\n\n.dk-panel {\n\tposition: fixed;\n\tz-index: 100000;\n\tbottom: 84px;\n\twidth: min(380px, calc(100vw - 24px));\n\tmax-height: min(560px, calc(100vh - 120px));\n\tbackground: var(--dk-surface);\n\tcolor: var(--dk-ink);\n\tborder: 1px solid var(--dk-line);\n\tborder-radius: 14px;\n\tbox-shadow: 0 16px 40px rgba(16, 42, 51, 0.18);\n\tdisplay: flex;\n\tflex-direction: column;\n\toverflow: hidden;\n}\n\n.dk-panel.is-left {\n\tleft: 20px;\n\tright: auto;\n}\n\n.dk-panel.is-right {\n\tright: 20px;\n\tleft: auto;\n}\n\n.dk-head {\n\tdisplay: flex;\n\talign-items: center;\n\tjustify-content: space-between;\n\tgap: 8px;\n\tpadding: 12px 14px;\n\tbackground: var(--dk-ink);\n\tcolor: #fff;\n}\n\n.dk-head h2 {\n\tmargin: 0;\n\tfont-size: 15px;\n\tfont-weight: 700;\n}\n\n.dk-icon-btn {\n\tborder: none;\n\tbackground: transparent;\n\tcolor: inherit;\n\tcursor: pointer;\n\tfont-size: 18px;\n\tline-height: 1;\n\tpadding: 4px;\n\topacity: 0.9;\n}\n\n.dk-body {\n\tflex: 1 1 auto;\n\toverflow: auto;\n\tpadding: 12px 14px;\n\tbackground: var(--dk-canvas);\n}\n\n.dk-foot {\n\tpadding: 10px 14px;\n\tborder-top: 1px solid var(--dk-line);\n\tbackground: var(--dk-surface);\n\tdisplay: flex;\n\tflex-direction: column;\n\tgap: 8px;\n}\n\n.dk-btn {\n\tdisplay: inline-flex;\n\talign-items: center;\n\tjustify-content: center;\n\tgap: 6px;\n\tborder-radius: 8px;\n\tpadding: 8px 12px;\n\tmin-height: 36px;\n\tfont-size: 13px;\n\tfont-weight: 600;\n\tcursor: pointer;\n\tborder: 1px solid transparent;\n\tfont-family: inherit;\n}\n\n.dk-btn:disabled {\n\topacity: 0.55;\n\tcursor: not-allowed;\n}\n\n.dk-btn-primary {\n\tbackground: var(--dk-accent);\n\tcolor: #fff;\n}\n\n.dk-btn-primary:hover:not(:disabled) {\n\tbackground: var(--dk-accent-hover);\n}\n\n.dk-btn-secondary {\n\tbackground: var(--dk-surface);\n\tborder-color: var(--dk-line);\n\tcolor: var(--dk-ink);\n}\n\n.dk-btn-ghost {\n\tbackground: transparent;\n\tcolor: var(--dk-accent);\n\tpadding-left: 4px;\n\tpadding-right: 4px;\n}\n\n.dk-muted {\n\tcolor: var(--dk-muted);\n\tfont-size: 13px;\n\tmargin: 0;\n}\n\n.dk-error {\n\tcolor: var(--dk-danger);\n\tfont-size: 13px;\n\tmargin: 0 0 8px;\n}\n\n.dk-row {\n\tdisplay: flex;\n\tgap: 8px;\n\tflex-wrap: wrap;\n\talign-items: center;\n}\n\n.dk-ticket {\n\tdisplay: block;\n\twidth: 100%;\n\ttext-align: left;\n\tborder: 1px solid var(--dk-line);\n\tborder-radius: 10px;\n\tpadding: 10px 12px;\n\tbackground: var(--dk-surface);\n\tcursor: pointer;\n\tmargin-bottom: 8px;\n\tfont: inherit;\n\tcolor: inherit;\n}\n\n.dk-ticket strong {\n\tdisplay: block;\n\tfont-size: 14px;\n\tmargin-bottom: 4px;\n}\n\n.dk-ticket span {\n\tfont-size: 12px;\n\tcolor: var(--dk-muted);\n}\n\n.dk-field {\n\tmargin-bottom: 10px;\n}\n\n.dk-field label {\n\tdisplay: block;\n\tfont-size: 12px;\n\tfont-weight: 650;\n\tcolor: var(--dk-muted);\n\tmargin-bottom: 4px;\n}\n\n.dk-field input,\n.dk-field select,\n.dk-field textarea {\n\twidth: 100%;\n\tborder: 1px solid var(--dk-line);\n\tborder-radius: 8px;\n\tpadding: 8px 10px;\n\tfont: inherit;\n\tcolor: var(--dk-ink);\n\tbackground: var(--dk-surface);\n}\n\n.dk-field textarea {\n\tmin-height: 88px;\n\tresize: vertical;\n}\n\n.dk-bubble {\n\tborder: 1px solid var(--dk-line);\n\tborder-radius: 10px;\n\tpadding: 8px 10px;\n\tbackground: var(--dk-surface);\n\tmargin-bottom: 8px;\n}\n\n.dk-bubble.is-agent {\n\tbackground: var(--dk-canvas);\n}\n\n.dk-bubble__meta {\n\tfont-size: 11px;\n\tcolor: var(--dk-muted);\n\tmargin-bottom: 4px;\n}\n\n.dk-bubble p {\n\tmargin: 0;\n\twhite-space: pre-wrap;\n\tfont-size: 13px;\n}\n\n.dk-req {\n\tfont-weight: 400;\n}\n\n.dk-field .dk-check {\n\tdisplay: flex;\n\talign-items: center;\n\tgap: 8px;\n\tfont-size: 13px;\n\tfont-weight: 400;\n\tcolor: var(--dk-ink);\n\tcursor: pointer;\n}\n\n.dk-field .dk-check input {\n\twidth: auto;\n\tmargin: 0;\n\tflex: 0 0 auto;\n}\n\n.dk-answers {\n\tmargin: 0 0 10px;\n\tpadding: 8px 10px;\n\tborder: 1px solid var(--dk-line);\n\tborder-radius: 10px;\n\tbackground: var(--dk-surface);\n\tfont-size: 13px;\n}\n\n.dk-answers div {\n\tdisplay: flex;\n\tflex-wrap: wrap;\n\tgap: 0 6px;\n}\n\n.dk-answers dt {\n\tcolor: var(--dk-muted);\n}\n\n.dk-answers dd {\n\tmargin: 0;\n\toverflow-wrap: anywhere;\n}\n";

/***/ },

/***/ "./src/widget/panel.ts"
/*!*****************************!*\
  !*** ./src/widget/panel.ts ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   mountPanel: () => (/* binding */ mountPanel),
/* harmony export */   resolveTheme: () => (/* binding */ resolveTheme)
/* harmony export */ });
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ "./src/widget/api.ts");
/* harmony import */ var _extensions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./extensions */ "./src/widget/extensions.ts");
/* harmony import */ var _panel_styles__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./panel-styles */ "./src/widget/panel-styles.ts");



function t(cfg, key) {
  return cfg.i18n[key] || key;
}
function resolveTheme(theme) {
  if (theme === 'dark' || theme === 'light') {
    return theme;
  }
  if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}
function formatWhen(value) {
  if (!value) {
    return '';
  }
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) {
    return value;
  }
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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
/**
 * Mount conversation UI into an existing shadow root.
 */
function mountPanel(host, shadow, cfg, onClose, opts = {}) {
  const inline = !!opts.inline;
  const panel = document.createElement('div');
  panel.className = inline ? 'dk-panel is-inline' : 'dk-panel ' + (cfg.placement === 'bottom-left' ? 'is-left' : 'is-right');
  panel.setAttribute('role', inline ? 'region' : 'dialog');
  panel.setAttribute('aria-label', t(cfg, 'support'));
  const state = {
    view: (0,_api__WEBPACK_IMPORTED_MODULE_0__.isAuthed)(cfg) ? 'list' : 'welcome',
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
    orderId: cfg.guestOrderId ? String(cfg.guestOrderId) : '',
    reply: '',
    guestOrder: cfg.guestOrderId ? String(cfg.guestOrderId) : '',
    guestEmail: '',
    guestCode: '',
    guestStep: 'form',
    help: [],
    helpQuery: ''
  };
  const styleEl = document.createElement('style');
  styleEl.textContent = _panel_styles__WEBPACK_IMPORTED_MODULE_2__.panelStyles + inlineStyles;
  if (!shadow.querySelector('style[data-dk-panel]')) {
    styleEl.setAttribute('data-dk-panel', '1');
    shadow.appendChild(styleEl);
  }
  shadow.appendChild(panel);

  // ---- Add-on slots in the new-ticket form (window.itsdesk.widget.registerSlot) ----
  const slotHosts = new Map();
  const formListeners = new Set();
  const currentForm = () => ({
    subject: state.subject,
    body: state.body,
    category: state.category,
    order_id: state.orderId ? parseInt(state.orderId, 10) || null : null
  });
  const notifyForm = () => {
    if (state.view !== 'create') {
      return;
    }
    formListeners.forEach(cb => {
      try {
        cb(currentForm());
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('[Deskovi] slot listener failed', e);
      }
    });
  };
  const teardownSlots = () => {
    slotHosts.forEach(entry => {
      try {
        entry.cleanup?.();
      } catch (e) {
        // eslint-disable-next-line no-console
        console.error('[Deskovi] slot cleanup failed', e);
      }
      entry.host.remove();
    });
    slotHosts.clear();
    formListeners.clear();
  };

  // A slot is mounted once per visit to the form; render() only moves its element into the fresh markup.
  const attachSlots = () => {
    if (state.view !== 'create') {
      teardownSlots();
      return;
    }
    const holder = panel.querySelector('[data-slot="ticket.create.aside"]');
    if (!holder) {
      return;
    }
    for (const reg of (0,_extensions__WEBPACK_IMPORTED_MODULE_1__.getSlots)('ticket.create.aside')) {
      let entry = slotHosts.get(reg.id);
      if (!entry) {
        const host = document.createElement('div');
        host.className = 'dk-slot-host';
        entry = {
          host
        };
        slotHosts.set(reg.id, entry);
        try {
          const cleanup = reg.mount(host, {
            config: cfg,
            form: currentForm,
            onChange: cb => {
              formListeners.add(cb);
              return () => formListeners.delete(cb);
            },
            api: _extensions__WEBPACK_IMPORTED_MODULE_1__.slotApi,
            dismiss: () => {
              void loadList();
            }
          });
          if (typeof cleanup === 'function') {
            entry.cleanup = cleanup;
          }
        } catch (e) {
          // eslint-disable-next-line no-console
          console.error('[Deskovi] slot failed', reg.id, e);
        }
      }
      holder.appendChild(entry.host);
    }
  };
  const withBusy = async fn => {
    state.busy = true;
    state.error = '';
    render();
    try {
      await fn();
    } catch (e) {
      state.error = e instanceof Error ? e.message : t(cfg, 'error');
    } finally {
      state.busy = false;
      render();
    }
  };
  const loadList = () => withBusy(async () => {
    const res = await (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchTickets)();
    state.tickets = res.tickets || [];
    state.view = 'list';
    state.selected = null;
  });

  /** Categories and extra questions for a fresh form; earlier answers are cleared. */
  const useFormOptions = opts => {
    state.categories = opts.categories || [];
    state.fields = opts.fields || [];
    state.answers = {};
  };
  const openCreate = () => withBusy(async () => {
    const [cats, orders] = await Promise.all([(0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchCategories)(), (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchOrders)()]);
    useFormOptions(cats);
    state.orders = orders.orders || [];
    if (state.categories[0]) {
      state.category = state.categories[0].id;
    }
    if (!state.orderId && state.orders[0]) {
      state.orderId = String(state.orders[0].id);
    }
    state.view = 'create';
    state.subject = '';
    state.body = '';
  });

  /** "Get help" on an order: list first (for earlier tickets about it), then the form for that order. */
  const openForOrder = orderId => withBusy(async () => {
    const [list, cats, orders] = await Promise.all([(0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchTickets)(), (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchCategories)(), (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchOrders)()]);
    state.tickets = list.tickets || [];
    useFormOptions(cats);
    state.orders = orders.orders || [];
    let order = state.orders.find(o => o.id === orderId) || null;
    if (!order) {
      // Older than the recent-orders window: fetch it so the form can still select it.
      const detail = await (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchOrder)(orderId);
      order = detail;
      state.orders = [detail, ...state.orders];
    }
    const hasOrderCat = state.categories.some(c => c.id === 'order');
    state.category = hasOrderCat ? 'order' : state.categories[0]?.id || 'order';
    state.orderId = String(order.id);
    state.subject = t(cfg, 'helpWithOrder').replace('%s', order.number);
    state.body = '';
    state.selected = null;
    state.view = 'create';
  });
  const openOrders = () => withBusy(async () => {
    const res = await (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchOrders)();
    state.orders = res.orders || [];
    state.view = 'orders';
    state.orderDetail = null;
  });
  const openOrder = id => withBusy(async () => {
    state.orderDetail = await (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchOrder)(id);
    state.view = 'order';
  });
  const requestFromOrder = kind => withBusy(async () => {
    const order = state.orderDetail;
    if (!order) {
      return;
    }
    const [cats, orders] = await Promise.all([(0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchCategories)(), (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchOrders)()]);
    useFormOptions(cats);
    state.orders = orders.orders || [];
    // The store may have turned the return or cancel category off.
    state.category = state.categories.some(c => c.id === kind) ? kind : state.categories[0]?.id || 'other';
    state.orderId = String(order.id);
    state.subject = kind === 'cancel' ? `Cancel request for order #${order.number}` : `Return request for order #${order.number}`;
    state.body = kind === 'cancel' ? `I would like to cancel order #${order.number}.` : `I would like to return items from order #${order.number}.`;
    state.view = 'create';
  });
  const openThread = id => withBusy(async () => {
    const ticket = await (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchTicket)(id);
    state.selected = ticket;
    state.view = 'thread';
    state.reply = '';
  });
  const submitCreate = () => withBusy(async () => {
    if (!state.subject.trim() || !state.body.trim()) {
      state.error = t(cfg, 'error');
      return;
    }
    const missing = state.fields.find(f => f.required && !(state.answers[f.id] || '').trim());
    if (missing) {
      state.error = (t(cfg, 'answerRequired') || '%s').replace('%s', missing.label);
      return;
    }
    const fields = {};
    state.fields.forEach(f => {
      const value = (state.answers[f.id] || '').trim();
      if (value) {
        fields[f.id] = value;
      }
    });
    const payload = {
      subject: state.subject.trim(),
      body: state.body.trim(),
      category: state.category,
      fields
    };
    if (state.orderId) {
      payload.order_id = parseInt(state.orderId, 10);
    }
    const ticket = await (0,_api__WEBPACK_IMPORTED_MODULE_0__.createTicket)(payload);
    state.selected = ticket;
    state.view = 'thread';
  });
  const submitReply = () => withBusy(async () => {
    if (!state.selected || !state.reply.trim()) {
      return;
    }
    const ticket = await (0,_api__WEBPACK_IMPORTED_MODULE_0__.replyTicket)(state.selected.id, state.reply.trim());
    state.selected = ticket;
    state.reply = '';
  });
  const sendGuestCode = () => withBusy(async () => {
    const orderId = parseInt(state.guestOrder, 10);
    await (0,_api__WEBPACK_IMPORTED_MODULE_0__.guestStart)(orderId, state.guestEmail.trim());
    state.guestStep = 'code';
    state.error = '';
  });
  const confirmGuest = () => withBusy(async () => {
    const orderId = parseInt(state.guestOrder, 10);
    await (0,_api__WEBPACK_IMPORTED_MODULE_0__.guestConfirm)(orderId, state.guestEmail.trim(), state.guestCode.trim());
    cfg.guestAuthenticated = true;
    cfg.guestOrderId = orderId;
    state.orderId = String(orderId);
    await loadList();
  });
  function renderHead(title, showBack) {
    const close = inline ? '' : `<button type="button" class="dk-icon-btn" data-act="close" aria-label="${esc(t(cfg, 'close'))}">×</button>`;
    return `
			<div class="dk-head">
				<div class="dk-row">
					${showBack ? `<button type="button" class="dk-icon-btn" data-act="back" aria-label="${esc(t(cfg, 'back'))}">←</button>` : ''}
					<h2>${esc(title)}</h2>
				</div>
				${close}
			</div>
		`;
  }

  /** Open tickets already linked to the order being asked about, so the customer can continue one. */
  function renderRelated() {
    const orderId = parseInt(state.orderId, 10) || 0;
    if (!orderId) {
      return '';
    }
    const related = state.tickets.filter(tk => Number(tk.order_id) === orderId && tk.status !== 'closed' && tk.status !== 'resolved');
    if (!related.length) {
      return '';
    }
    const rows = related.map(tk => `
				<button type="button" class="dk-ticket" data-act="open" data-id="${esc(tk.id)}">
					<strong>${esc(tk.subject)}</strong>
					<span>${esc(tk.status)} · ${esc(formatWhen(tk.updated_at))}</span>
				</button>`).join('');
    return `<div class="dk-related"><p class="dk-muted">${esc(t(cfg, 'orderTickets'))}</p>${rows}</div>`;
  }
  function renderWelcome() {
    return `
			${renderHead(t(cfg, 'support'), false)}
			<div class="dk-body">
				<p><strong>${esc(t(cfg, 'loginTitle'))}</strong></p>
				<p class="dk-muted">${esc(t(cfg, 'loginBody'))}</p>
				${state.error ? `<p class="dk-error">${esc(state.error)}</p>` : ''}
			</div>
			<div class="dk-foot">
				<a class="dk-btn dk-btn-primary" href="${esc(cfg.loginUrl)}">${esc(t(cfg, 'loginAction'))}</a>
				<button type="button" class="dk-btn dk-btn-secondary" data-act="guest">
					${esc(t(cfg, 'guestAction'))}
				</button>
			</div>
		`;
  }
  function renderGuest() {
    if (state.guestStep === 'code') {
      return `
				${renderHead(t(cfg, 'guestAction'), true)}
				<div class="dk-body">
					<p class="dk-muted">${esc(t(cfg, 'guestSent'))}</p>
					${state.error ? `<p class="dk-error">${esc(state.error)}</p>` : ''}
					<div class="dk-field">
						<label>${esc(t(cfg, 'guestCode'))}</label>
						<input type="text" inputmode="numeric" data-field="guestCode" value="${esc(state.guestCode)}" />
					</div>
				</div>
				<div class="dk-foot">
					<button type="button" class="dk-btn dk-btn-primary" data-act="guest-confirm" ${state.busy ? 'disabled' : ''}>${esc(t(cfg, 'guestConfirm'))}</button>
				</div>
			`;
    }
    return `
			${renderHead(t(cfg, 'guestAction'), true)}
			<div class="dk-body">
				${state.error ? `<p class="dk-error">${esc(state.error)}</p>` : ''}
				<div class="dk-field">
					<label>${esc(t(cfg, 'guestOrder'))}</label>
					<input type="text" data-field="guestOrder" value="${esc(state.guestOrder)}" />
				</div>
				<div class="dk-field">
					<label>${esc(t(cfg, 'guestEmail'))}</label>
					<input type="email" data-field="guestEmail" value="${esc(state.guestEmail)}" />
				</div>
			</div>
			<div class="dk-foot">
				<button type="button" class="dk-btn dk-btn-primary" data-act="guest-send" ${state.busy ? 'disabled' : ''}>${esc(t(cfg, 'guestSendCode'))}</button>
			</div>
		`;
  }
  function renderList() {
    const rows = state.tickets.length === 0 ? `<p class="dk-muted">${esc(t(cfg, 'empty'))}</p>` : state.tickets.map(ticket => `
					<button type="button" class="dk-ticket" data-act="open" data-id="${esc(ticket.id)}">
						<strong>${esc(ticket.subject)}${ticket.unread ? ` · ${esc(t(cfg, 'unread'))}` : ''}</strong>
						<span>${esc(ticket.status)} · ${esc(formatWhen(ticket.updated_at))}</span>
					</button>`).join('');
    return `
			${renderHead(t(cfg, 'tickets'), false)}
			<div class="dk-body">
				${state.error ? `<p class="dk-error">${esc(state.error)}</p>` : ''}
				${state.busy ? `<p class="dk-muted">${esc(t(cfg, 'loading'))}</p>` : rows}
			</div>
			<div class="dk-foot">
				<button type="button" class="dk-btn dk-btn-secondary" data-act="orders" ${state.busy ? 'disabled' : ''}>${esc(t(cfg, 'orders'))}</button>
				<button type="button" class="dk-btn dk-btn-primary" data-act="create" ${state.busy ? 'disabled' : ''}>${esc(t(cfg, 'newTicket'))}</button>
			</div>
		`;
  }
  function renderOrders() {
    const rows = state.orders.length === 0 ? `<p class="dk-muted">${esc(t(cfg, 'emptyOrders'))}</p>` : state.orders.map(o => `
					<button type="button" class="dk-ticket" data-act="open-order" data-id="${o.id}">
						<strong>#${esc(o.number)}</strong>
						<span>${esc(o.status)} · ${esc(o.currency)} ${esc(o.total)}</span>
					</button>`).join('');
    return `
			${renderHead(t(cfg, 'orders'), true)}
			<div class="dk-body">
				${state.error ? `<p class="dk-error">${esc(state.error)}</p>` : ''}
				${state.busy ? `<p class="dk-muted">${esc(t(cfg, 'loading'))}</p>` : rows}
			</div>
		`;
  }
  function renderOrderDetail() {
    const order = state.orderDetail;
    if (!order) {
      return renderOrders();
    }
    const tracking = order.tracking && order.tracking.length ? order.tracking.map(tr => `<p class="dk-muted"><strong>${esc(t(cfg, 'tracking'))}</strong>: ${tr.provider ? esc(tr.provider) + ' · ' : ''}${esc(tr.number)}</p>`).join('') : `<p class="dk-muted">${esc(t(cfg, 'noTracking'))}</p>`;
    const items = (order.items || []).map(item => `<li>${esc(String(item.quantity || 1))}× ${esc(item.name)}</li>`).join('');
    return `
			${renderHead(t(cfg, 'orderDetail'), true)}
			<div class="dk-body">
				${state.error ? `<p class="dk-error">${esc(state.error)}</p>` : ''}
				<p><strong>#${esc(order.number)}</strong> · ${esc(order.status_label || order.status)}</p>
				<p class="dk-muted">${esc(order.currency)} ${esc(order.total)}${order.payment_method_title ? ` · ${esc(order.payment_method_title)}` : ''}</p>
				${tracking}
				${items ? `<ul>${items}</ul>` : ''}
				${order.view_order_url ? `<p><a class="dk-btn dk-btn-secondary" href="${esc(order.view_order_url)}" target="_blank" rel="noopener">${esc(t(cfg, 'viewOrder'))}</a></p>` : ''}
			</div>
			<div class="dk-foot">
				<button type="button" class="dk-btn dk-btn-secondary" data-act="request-return" ${state.busy ? 'disabled' : ''}>${esc(t(cfg, 'requestReturn'))}</button>
				<button type="button" class="dk-btn dk-btn-primary" data-act="request-cancel" ${state.busy ? 'disabled' : ''}>${esc(t(cfg, 'requestCancel'))}</button>
			</div>
		`;
  }

  /** One of the store's extra questions. Answers live in state.answers, keyed by field id. */
  function renderFormField(field) {
    const value = state.answers[field.id] || '';
    const attr = `data-answer="${esc(field.id)}"${field.required ? ' required aria-required="true"' : ''}`;
    if (field.type === 'checkbox') {
      return `
				<div class="dk-field">
					<label class="dk-check">
						<input type="checkbox" ${attr} ${value ? 'checked' : ''} />
						<span>${esc(field.label)}</span>
					</label>
				</div>`;
    }
    const req = field.required ? ` <span class="dk-req">(${esc(t(cfg, 'required') || 'required')})</span>` : '';
    if (field.type === 'select') {
      const opts = `<option value="">${esc(t(cfg, 'choose') || '')}</option>` + field.options.map(o => `<option value="${esc(o)}" ${o === value ? 'selected' : ''}>${esc(o)}</option>`).join('');
      return `
				<div class="dk-field">
					<label>${esc(field.label)}${req}</label>
					<select ${attr}>${opts}</select>
				</div>`;
    }
    return `
			<div class="dk-field">
				<label>${esc(field.label)}${req}</label>
				<input type="text" maxlength="500" ${attr} value="${esc(value)}" />
			</div>`;
  }

  /** The customer's own answers at the top of a ticket. */
  function renderAnswers(ticket) {
    const answers = ticket.form_answers || [];
    if (!answers.length) {
      return '';
    }
    return `<dl class="dk-answers">${answers.map(a => `<div><dt>${esc(a.label)}:</dt><dd>${esc(a.type === 'checkbox' ? t(cfg, 'yes') || '✓' : a.value)}</dd></div>`).join('')}</dl>`;
  }
  function renderCreate() {
    const catOpts = state.categories.map(c => `<option value="${esc(c.id)}" ${c.id === state.category ? 'selected' : ''}>${esc(c.label)}</option>`).join('');
    const orderOpts = `<option value="">${esc(t(cfg, 'orderNone'))}</option>` + state.orders.map(o => `<option value="${o.id}" ${String(o.id) === state.orderId ? 'selected' : ''}>#${esc(o.number)} · ${esc(o.status)} · ${esc(o.currency)} ${esc(o.total)}</option>`).join('');
    return `
			${renderHead(t(cfg, 'newTicket'), true)}
			<div class="dk-body">
				${state.error ? `<p class="dk-error">${esc(state.error)}</p>` : ''}
				${renderRelated()}
				<div class="dk-field">
					<label>${esc(t(cfg, 'subject'))}</label>
					<input type="text" data-field="subject" value="${esc(state.subject)}" />
				</div>
				<div class="dk-helpsug" data-help-suggest aria-live="polite">${renderHelp()}</div>
				<div class="dk-field">
					<label>${esc(t(cfg, 'category'))}</label>
					<select data-field="category">${catOpts}</select>
				</div>
				<div class="dk-field">
					<label>${esc(t(cfg, 'order'))}</label>
					<select data-field="orderId">${orderOpts}</select>
				</div>
				${state.fields.map(renderFormField).join('')}
				<div class="dk-field">
					<label>${esc(t(cfg, 'message'))}</label>
					<textarea data-field="body">${esc(state.body)}</textarea>
				</div>
				<div class="dk-slots" data-slot="ticket.create.aside"></div>
			</div>
			<div class="dk-foot">
				<button type="button" class="dk-btn dk-btn-primary" data-act="submit-create" ${state.busy ? 'disabled' : ''}>${esc(t(cfg, 'create'))}</button>
			</div>
		`;
  }

  /** Articles that may answer the question, while the customer writes it. */
  function renderHelp() {
    if (!state.help.length) {
      return '';
    }
    const newTab = `<span class="dk-sr"> ${esc(t(cfg, 'helpNewTab'))}</span>`;
    const items = state.help.map(a => `<li><a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.title)}${newTab}</a>${a.summary ? `<span>${esc(a.summary)}</span>` : ''}</li>`).join('');
    const all = cfg.help?.url ? `<a class="dk-helpsug__all" href="${esc(cfg.help.url)}" target="_blank" rel="noopener">${esc(t(cfg, 'helpBrowse'))}${newTab}</a>` : '';
    return `<p>${esc(t(cfg, 'helpSuggest'))}</p><ul>${items}</ul>${all}`;
  }

  // Search once the customer pauses: from the subject, or the start of the message while
  // there is no subject yet. Only the suggestion box is redrawn, so typing is never interrupted.
  let helpTimer;
  function scheduleHelp() {
    const help = cfg.help;
    if (!help || !help.suggest) {
      return;
    }
    if (helpTimer) {
      clearTimeout(helpTimer);
    }
    helpTimer = setTimeout(() => {
      const min = help.minChars || 4;
      const subject = state.subject.trim();
      const body = state.body.trim();
      const query = subject.length >= min ? subject : body.length >= min * 3 ? body.slice(0, 80) : '';
      if (query === state.helpQuery) {
        return;
      }
      state.helpQuery = query;
      if (!query) {
        showHelp([]);
        return;
      }
      (0,_api__WEBPACK_IMPORTED_MODULE_0__.searchHelp)(query).then(res => {
        // Ignore an answer that arrives after the customer typed something else.
        if (state.helpQuery === query) {
          showHelp(Array.isArray(res.articles) ? res.articles : []);
        }
      }).catch(() => undefined);
    }, 450);
  }
  function showHelp(articles) {
    state.help = articles;
    const box = panel.querySelector('[data-help-suggest]');
    if (box) {
      box.innerHTML = renderHelp();
    }
  }
  function renderThread() {
    const ticket = state.selected;
    if (!ticket) {
      return renderList();
    }
    const bubbles = (ticket.messages || []).map(m => {
      const files = (m.attachments || []).map(a => `<div class="dk-attach"><a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.filename)}</a></div>`).join('');
      return `
				<div class="dk-bubble ${m.author === 'agent' ? 'is-agent' : ''}">
					<div class="dk-bubble__meta">${esc(m.author)} · ${esc(formatWhen(m.created_at))}</div>
					<p>${esc(m.body)}</p>
					${files}
				</div>`;
    }).join('');
    return `
			${renderHead(ticket.subject, true)}
			<div class="dk-body">
				${state.error ? `<p class="dk-error">${esc(state.error)}</p>` : ''}
				<p class="dk-muted">${esc(ticket.status)}${ticket.order_id ? ` · Order #${ticket.order_id}` : ''}</p>
				${renderAnswers(ticket)}
				${bubbles || `<p class="dk-muted">${esc(t(cfg, 'loading'))}</p>`}
			</div>
			<div class="dk-foot">
				<textarea data-field="reply" placeholder="${esc(t(cfg, 'reply'))}" rows="2">${esc(state.reply)}</textarea>
				<button type="button" class="dk-btn dk-btn-primary" data-act="submit-reply" ${state.busy ? 'disabled' : ''}>${esc(t(cfg, 'send'))}</button>
			</div>
		`;
  }

  /**
   * The markup is built as strings, so tie each label to its control, announce errors and name the
   * reply box here, once per render, instead of repeating it in every template.
   */
  function improveAccessibility() {
    panel.querySelectorAll('.dk-field').forEach((field, index) => {
      const label = field.querySelector('label');
      const control = field.querySelector('input, select, textarea');
      if (label && control && !label.hasAttribute('for')) {
        const id = 'dk-field-' + (control.getAttribute('data-field') || String(index));
        control.setAttribute('id', id);
        label.setAttribute('for', id);
      }
    });
    panel.querySelectorAll('.dk-error').forEach(el => el.setAttribute('role', 'alert'));
    panel.querySelectorAll('textarea[data-field="reply"]').forEach(el => {
      if (!el.hasAttribute('aria-label')) {
        el.setAttribute('aria-label', el.getAttribute('placeholder') || t(cfg, 'reply'));
      }
    });
  }
  function render() {
    if (state.view === 'welcome') {
      panel.innerHTML = renderWelcome();
    } else if (state.view === 'guest') {
      panel.innerHTML = renderGuest();
    } else if (state.view === 'create') {
      panel.innerHTML = renderCreate();
    } else if (state.view === 'thread') {
      panel.innerHTML = renderThread();
    } else if (state.view === 'orders') {
      panel.innerHTML = renderOrders();
    } else if (state.view === 'order') {
      panel.innerHTML = renderOrderDetail();
    } else {
      panel.innerHTML = renderList();
    }
    improveAccessibility();
    attachSlots();
  }
  panel.addEventListener('click', ev => {
    const target = ev.target;
    if (!target) {
      return;
    }
    const actEl = target.closest('[data-act]');
    if (!actEl) {
      return;
    }
    const act = actEl.getAttribute('data-act');
    if (act === 'close') {
      teardownSlots();
      panel.remove();
      onClose();
      return;
    }
    if (act === 'back') {
      if (state.view === 'guest' && state.guestStep === 'code') {
        state.guestStep = 'form';
        render();
        return;
      }
      if (state.view === 'guest') {
        state.view = 'welcome';
        render();
        return;
      }
      if (state.view === 'order') {
        state.view = 'orders';
        state.orderDetail = null;
        render();
        return;
      }
      if (state.view === 'orders') {
        void loadList();
        return;
      }
      if (state.view === 'thread' || state.view === 'create') {
        void loadList();
      }
      return;
    }
    if (act === 'guest') {
      state.view = 'guest';
      state.guestStep = 'form';
      render();
      return;
    }
    if (act === 'guest-send') {
      void sendGuestCode();
      return;
    }
    if (act === 'guest-confirm') {
      void confirmGuest();
      return;
    }
    if (act === 'create') {
      void openCreate();
      return;
    }
    if (act === 'orders') {
      void openOrders();
      return;
    }
    if (act === 'open-order') {
      const id = parseInt(actEl.getAttribute('data-id') || '', 10);
      if (id) {
        void openOrder(id);
      }
      return;
    }
    if (act === 'request-return') {
      void requestFromOrder('refund');
      return;
    }
    if (act === 'request-cancel') {
      void requestFromOrder('cancel');
      return;
    }
    if (act === 'open') {
      const id = actEl.getAttribute('data-id');
      if (id) {
        void openThread(id);
      }
      return;
    }
    if (act === 'submit-create') {
      void submitCreate();
      return;
    }
    if (act === 'submit-reply') {
      void submitReply();
    }
  });

  /** Store an answer to one of the extra questions; false when the control is not one. */
  const readAnswer = target => {
    const id = target.getAttribute('data-answer');
    if (!id) {
      return false;
    }
    const input = target;
    state.answers[id] = input.type === 'checkbox' ? input.checked ? '1' : '' : input.value;
    return true;
  };
  panel.addEventListener('input', ev => {
    const target = ev.target;
    if (!target) {
      return;
    }
    if (readAnswer(target)) {
      return;
    }
    const field = target.getAttribute('data-field');
    if (!field) {
      return;
    }
    const map = {
      subject: 'subject',
      body: 'body',
      category: 'category',
      orderId: 'orderId',
      reply: 'reply',
      guestOrder: 'guestOrder',
      guestEmail: 'guestEmail',
      guestCode: 'guestCode'
    };
    const key = map[field];
    if (key) {
      state[key] = target.value;
      notifyForm();
      if (state.view === 'create' && (field === 'subject' || field === 'body')) {
        scheduleHelp();
      }
    }
  });
  panel.addEventListener('change', ev => {
    const target = ev.target;
    if (!target || readAnswer(target)) {
      return;
    }
    const field = target.getAttribute('data-field');
    if (field === 'category') {
      state.category = target.value;
    } else if (field === 'orderId') {
      state.orderId = target.value;
    }
    notifyForm();
  });
  host.setAttribute('data-theme', resolveTheme(cfg.theme));
  render();
  if (!inline) {
    panel.setAttribute('tabindex', '-1');
    panel.focus({
      preventScroll: true
    });
  }
  if ((0,_api__WEBPACK_IMPORTED_MODULE_0__.isAuthed)(cfg)) {
    if (opts.orderId && opts.orderId > 0) {
      void openForOrder(opts.orderId);
    } else if (opts.view === 'new') {
      void openCreate();
    } else {
      void loadList();
    }
  }
}


/***/ }

}]);
//# sourceMappingURL=panel.js.map