/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/widget/api.ts"
/*!***************************!*\
  !*** ./src/widget/api.ts ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   apiGet: () => (/* binding */ apiGet),
/* harmony export */   apiPost: () => (/* binding */ apiPost),
/* harmony export */   createTicket: () => (/* binding */ createTicket),
/* harmony export */   fetchCategories: () => (/* binding */ fetchCategories),
/* harmony export */   fetchOrder: () => (/* binding */ fetchOrder),
/* harmony export */   fetchOrders: () => (/* binding */ fetchOrders),
/* harmony export */   fetchTicket: () => (/* binding */ fetchTicket),
/* harmony export */   fetchTickets: () => (/* binding */ fetchTickets),
/* harmony export */   fetchUnread: () => (/* binding */ fetchUnread),
/* harmony export */   guestConfirm: () => (/* binding */ guestConfirm),
/* harmony export */   guestStart: () => (/* binding */ guestStart),
/* harmony export */   isAuthed: () => (/* binding */ isAuthed),
/* harmony export */   replyTicket: () => (/* binding */ replyTicket),
/* harmony export */   searchHelp: () => (/* binding */ searchHelp)
/* harmony export */ });
function cfg() {
  const c = window.itsdeskWidget;
  if (!c) {
    throw new Error('itsdeskWidget bootstrap missing');
  }
  return c;
}
function join(path) {
  const root = cfg().restRoot.replace(/\/?$/, '/');
  let clean = path.replace(/^\//, '');
  // With plain permalinks the root already holds a query (?rest_route=/), so a path's own
  // query has to continue it.
  if (root.includes('?') && clean.includes('?')) {
    clean = clean.replace('?', '&');
  }
  return root + clean;
}
async function request(path, options = {}) {
  const c = cfg();
  const headers = {
    Accept: 'application/json',
    ...options.headers
  };
  if (c.nonce) {
    headers['X-WP-Nonce'] = c.nonce;
  }
  if (options.body && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }
  const res = await fetch(join(path), {
    credentials: 'same-origin',
    ...options,
    headers
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data && (data.message || data.code) || c.i18n.error || 'Request failed';
    throw new Error(String(msg));
  }
  return data;
}

/** Help articles that may answer the customer's question. */
function searchHelp(question) {
  return request(`itsdesk/v1/help/search?q=${encodeURIComponent(question)}`);
}

/** Generic calls for add-on slots. */
function apiGet(path) {
  return request(path);
}
function apiPost(path, data) {
  return request(path, {
    method: 'POST',
    body: data === undefined ? undefined : JSON.stringify(data)
  });
}
function isAuthed(c = cfg()) {
  return !!c.loggedIn || !!c.guestAuthenticated;
}
function fetchTickets() {
  return request('itsdesk/v1/customer/tickets');
}
function fetchUnread() {
  return request('itsdesk/v1/customer/unread');
}
function fetchTicket(id) {
  return request(`itsdesk/v1/customer/tickets/${encodeURIComponent(id)}`);
}
function createTicket(data) {
  return request('itsdesk/v1/customer/tickets', {
    method: 'POST',
    body: JSON.stringify(data)
  });
}
function replyTicket(id, body) {
  return request(`itsdesk/v1/customer/tickets/${encodeURIComponent(id)}/replies`, {
    method: 'POST',
    body: JSON.stringify({
      body
    })
  });
}

/** What the new ticket form offers: the categories and the store's extra questions. */
async function fetchCategories() {
  const res = await request('itsdesk/v1/tickets/categories');
  // Categories the store hid stay valid for old tickets but are not offered to customers.
  return {
    categories: (res.categories || []).filter(c => !c.hidden),
    fields: Array.isArray(res.fields) ? res.fields : []
  };
}
function fetchOrders() {
  return request('itsdesk/v1/customer/orders');
}
function fetchOrder(id) {
  return request(`itsdesk/v1/customer/orders/${id}`);
}
function guestStart(orderId, email) {
  return request('itsdesk/v1/guest/verify/start', {
    method: 'POST',
    body: JSON.stringify({
      order_id: orderId,
      email
    })
  });
}
function guestConfirm(orderId, email, code) {
  return request('itsdesk/v1/guest/verify/confirm', {
    method: 'POST',
    body: JSON.stringify({
      order_id: orderId,
      email,
      code
    })
  });
}

/***/ },

/***/ "./src/widget/extensions.ts"
/*!**********************************!*\
  !*** ./src/widget/extensions.ts ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WIDGET_API_VERSION: () => (/* binding */ WIDGET_API_VERSION),
/* harmony export */   exposeWidgetApi: () => (/* binding */ exposeWidgetApi),
/* harmony export */   getSlots: () => (/* binding */ getSlots),
/* harmony export */   registerSlot: () => (/* binding */ registerSlot),
/* harmony export */   slotApi: () => (/* binding */ slotApi)
/* harmony export */ });
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ "./src/widget/api.ts");
/**
 * Public extension API of the storefront widget (contracts/extensions-v1.md).
 *
 * Add-on scripts depend on the `itsdesk-widget` script handle and call
 * `window.itsdesk.widget.registerSlot()`. The widget bootstraps this API
 * synchronously when its loader runs, long before the (lazy) panel opens.
 */

/** Bumped only on a breaking change to this contract. */
const WIDGET_API_VERSION = 1;
const slots = new Map();
function registerSlot(name, registration) {
  if (name !== 'ticket.create.aside' || !registration || !registration.id || typeof registration.mount !== 'function') {
    return;
  }
  const bucket = slots.get(name) ?? new Map();
  bucket.set(registration.id, registration);
  slots.set(name, bucket);
}
function getSlots(name) {
  return Array.from(slots.get(name)?.values() ?? []).sort((a, b) => (a.order ?? 100) - (b.order ?? 100));
}
const slotApi = {
  get: _api__WEBPACK_IMPORTED_MODULE_0__.apiGet,
  post: _api__WEBPACK_IMPORTED_MODULE_0__.apiPost
};

/** Make `window.itsdesk.widget` available to add-on scripts. */
function exposeWidgetApi() {
  const root = window;
  root.itsdesk = root.itsdesk ?? {};
  root.itsdesk.widget = {
    apiVersion: WIDGET_API_VERSION,
    registerSlot
  };
}

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter/value functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			if(Array.isArray(definition)) {
/******/ 				var i = 0;
/******/ 				while(i < definition.length) {
/******/ 					var key = definition[i++];
/******/ 					var binding = definition[i++];
/******/ 					if(!__webpack_require__.o(exports, key)) {
/******/ 						if(binding === 0) {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, value: definition[i++] });
/******/ 						} else {
/******/ 							Object.defineProperty(exports, key, { enumerable: true, get: binding });
/******/ 						}
/******/ 					} else if(binding === 0) { i++; }
/******/ 				}
/******/ 			} else {
/******/ 				for(var key in definition) {
/******/ 					if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 						Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 					}
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "" + chunkId + ".js";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get mini-css chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.miniCssF = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return undefined;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		const inProgress = {};
/******/ 		const dataWebpackPrefix = "deskovi:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			let script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					const s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			const onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				const doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode?.removeChild(script);
/******/ 				doneFns?.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			const timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		let scriptUrl;
/******/ 		if (globalThis.importScripts) scriptUrl = globalThis.location + "";
/******/ 		const document = globalThis.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript?.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				const scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					let i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		const installedChunks = {
/******/ 			"loader": 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				let installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							const promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// start chunk loading
/******/ 							const url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							const error = new Error();
/******/ 							const loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										const errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										const realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		// no on chunks loaded
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		const webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			let [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 		
/******/ 		}
/******/ 		
/******/ 		const chunkLoadingGlobal = globalThis["webpackChunkdeskovi"] ||= [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!******************************!*\
  !*** ./src/widget/loader.ts ***!
  \******************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api */ "./src/widget/api.ts");
/* harmony import */ var _extensions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./extensions */ "./src/widget/extensions.ts");


function getConfig() {
  return window.itsdeskWidget || null;
}
function applyPublicPath(cfg) {
  if (cfg.assetUrl) {
    // eslint-disable-next-line camelcase
    __webpack_require__.p = cfg.assetUrl.endsWith('/') ? cfg.assetUrl : cfg.assetUrl + '/';
  }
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
const FAB_CSS = `
:host{all:initial;font-family:var(--dk-widget-font,-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Bengali", "Nirmala UI", sans-serif)}
.dk-fab{position:fixed;z-index:99999;bottom:20px;min-width:52px;max-width:min(240px, calc(100vw - 40px));height:52px;padding:0 14px;border-radius:999px;border:none;cursor:pointer;background:#0f766e;color:#fff;box-shadow:0 8px 24px rgba(16,42,51,.22);display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:13px;font-weight:700}
.dk-fab:hover{background:#0d5f59}
.dk-fab.is-left{left:20px;right:auto}
.dk-fab.is-right{right:20px;left:auto}
.dk-fab.is-icon-only{width:52px;min-width:52px;max-width:52px;padding:0;border-radius:50%}
.dk-fab-icon{display:flex;flex-shrink:0}
.dk-fab-icon svg{display:block}
.dk-fab-label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.dk-badge{min-width:18px;flex-shrink:0;height:18px;padding:0 5px;border-radius:999px;background:#b42318;color:#fff;font-size:11px;line-height:18px;font-weight:700}
:host([data-theme="dark"]) .dk-fab{background:#2dd4bf;color:#102a33}
`;
const FAB_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">' + '<path d="M4 7.5C4 5.567 5.567 4 7.5 4H16.5C18.433 4 20 5.567 20 7.5V13.5C20 15.433 18.433 17 16.5 17H11L7 20V17H7.5C5.567 17 4 15.433 4 13.5V7.5Z" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>' + '<path d="M8 9.5H16M8 12.5H13" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>' + '</svg>';
class DeskoviSupport extends HTMLElement {
  #shadow;
  #open = false;
  #loading = false;
  #cfg = null;
  #unread = 0;
  #poll = null;
  #btn = null;
  #badge = null;
  constructor() {
    super();
    this.#shadow = this.attachShadow({
      mode: 'open'
    });
  }
  connectedCallback() {
    this.#cfg = getConfig();
    if (!this.#cfg) {
      return;
    }
    applyPublicPath(this.#cfg);
    const pageFont = document.body ? getComputedStyle(document.body).fontFamily : '';
    if (pageFont) {
      // The store's own font, then fallbacks that also cover Bengali.
      this.style.setProperty('--dk-widget-font', `${pageFont}, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans Bengali", "Nirmala UI", sans-serif`);
    }
    this.setAttribute('data-theme', resolveTheme(this.#cfg.theme));
    if (this.hasAttribute('data-inline')) {
      // My Account → Support: the panel lives in the page, no launcher button.
      void this.mountInline();
      return;
    }
    this.renderFab();
    this.onKey = this.onKey.bind(this);
    document.addEventListener('keydown', this.onKey);
    if ((0,_api__WEBPACK_IMPORTED_MODULE_0__.isAuthed)(this.#cfg)) {
      void this.refreshUnread();
    }
  }
  disconnectedCallback() {
    document.removeEventListener('keydown', this.onKey);
    this.stopPoll();
  }
  onKey(ev) {
    if (ev.key === 'Escape' && this.#open) {
      this.closePanel();
    }
  }
  renderFab() {
    const cfg = this.#cfg;
    if (!cfg) {
      return;
    }
    this.#shadow.innerHTML = '';
    const style = document.createElement('style');
    style.textContent = FAB_CSS;
    this.#shadow.appendChild(style);
    const label = (cfg.launcherLabel || '').trim();
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dk-fab ' + (cfg.placement === 'bottom-left' ? 'is-left' : 'is-right') + (label ? '' : ' is-icon-only');
    btn.setAttribute('aria-label', label || cfg.i18n.support || 'Support');
    btn.setAttribute('aria-expanded', 'false');
    const icon = document.createElement('span');
    icon.className = 'dk-fab-icon';
    icon.innerHTML = FAB_ICON;
    btn.append(icon);
    if (label) {
      const labelEl = document.createElement('span');
      labelEl.className = 'dk-fab-label';
      labelEl.textContent = label;
      btn.append(labelEl);
    }
    btn.addEventListener('click', () => {
      void this.toggle();
    });
    this.#btn = btn;
    this.#shadow.appendChild(btn);
    this.renderBadge();
  }
  renderBadge() {
    if (!this.#btn) {
      return;
    }
    this.#badge?.remove();
    this.#badge = null;
    if (this.#unread <= 0) {
      return;
    }
    const badge = document.createElement('span');
    badge.className = 'dk-badge';
    badge.textContent = this.#unread > 9 ? '9+' : String(this.#unread);
    badge.setAttribute('aria-label', String(this.#unread));
    this.#btn.appendChild(badge);
    this.#badge = badge;
  }
  async refreshUnread() {
    if (!this.#cfg || !(0,_api__WEBPACK_IMPORTED_MODULE_0__.isAuthed)(this.#cfg)) {
      return;
    }
    try {
      const res = await (0,_api__WEBPACK_IMPORTED_MODULE_0__.fetchUnread)();
      this.#unread = res.count || 0;
      this.renderBadge();
    } catch {
      // ignore poll errors
    }
  }
  startPoll() {
    this.stopPoll();
    this.#poll = setInterval(() => {
      void this.refreshUnread();
    }, 30000);
  }
  stopPoll() {
    if (this.#poll) {
      clearInterval(this.#poll);
      this.#poll = null;
    }
  }
  closePanel() {
    const panel = this.#shadow.querySelector('.dk-panel');
    panel?.remove();
    this.#open = false;
    this.#btn?.setAttribute('aria-expanded', 'false');
    this.#btn?.focus();
    this.stopPoll();
    void this.refreshUnread();
  }
  async mountInline() {
    const cfg = this.#cfg;
    if (!cfg) {
      return;
    }
    try {
      const mod = await __webpack_require__.e(/*! import() | panel */ "panel").then(__webpack_require__.bind(__webpack_require__, /*! ./panel */ "./src/widget/panel.ts"));
      const orderId = parseInt(this.getAttribute('data-order') || '0', 10) || 0;
      const view = this.getAttribute('data-view') === 'new' ? 'new' : 'tickets';
      mod.mountPanel(this, this.#shadow, cfg, () => {}, {
        inline: true,
        orderId,
        view
      });
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('[Deskovi] failed to load support panel', e);
    }
  }
  async toggle() {
    if (this.#open) {
      this.closePanel();
      return;
    }
    if (this.#loading || !this.#cfg) {
      return;
    }
    this.#loading = true;
    try {
      applyPublicPath(this.#cfg);
      const mod = await __webpack_require__.e(/*! import() | panel */ "panel").then(__webpack_require__.bind(__webpack_require__, /*! ./panel */ "./src/widget/panel.ts"));
      mod.mountPanel(this, this.#shadow, this.#cfg, () => {
        this.#open = false;
        this.#btn?.setAttribute('aria-expanded', 'false');
        this.#btn?.focus();
        this.stopPoll();
        void this.refreshUnread();
      });
      this.#open = true;
      this.#btn?.setAttribute('aria-expanded', 'true');
      if ((0,_api__WEBPACK_IMPORTED_MODULE_0__.isAuthed)(this.#cfg)) {
        this.startPoll();
        void this.refreshUnread();
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('[Deskovi] failed to load support panel', e);
    } finally {
      this.#loading = false;
    }
  }
}

// Available to add-on scripts as soon as the loader runs (before boot and before the panel).
(0,_extensions__WEBPACK_IMPORTED_MODULE_1__.exposeWidgetApi)();
function boot() {
  const cfg = getConfig();
  if (!cfg) {
    return;
  }
  applyPublicPath(cfg);
  if (!customElements.get('deskovi-support')) {
    customElements.define('deskovi-support', DeskoviSupport);
  }

  // wp_localize_script turns false into "", so test truthiness; older configs have no key at all.
  const launcher = cfg.launcher === undefined || !!cfg.launcher;
  if (launcher && !document.querySelector('deskovi-support')) {
    document.body.appendChild(document.createElement('deskovi-support'));
  }
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
})();

/******/ })()
;
//# sourceMappingURL=loader.js.map