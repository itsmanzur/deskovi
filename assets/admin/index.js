/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/admin/App.tsx"
/*!***************************!*\
  !*** ./src/admin/App.tsx ***!
  \***************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   App: () => (/* binding */ App)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./api */ "./src/admin/api.ts");
/* harmony import */ var _components_Skeleton__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/Skeleton */ "./src/admin/components/Skeleton.tsx");
/* harmony import */ var _components_Toast__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/Toast */ "./src/admin/components/Toast.tsx");
/* harmony import */ var _components_Icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/Icons */ "./src/admin/components/Icons.tsx");
/* harmony import */ var _screens_ActivityScreen__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./screens/ActivityScreen */ "./src/admin/screens/ActivityScreen.tsx");
/* harmony import */ var _screens_DiagnosticsScreen__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./screens/DiagnosticsScreen */ "./src/admin/screens/DiagnosticsScreen.tsx");
/* harmony import */ var _screens_DocsScreen__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./screens/DocsScreen */ "./src/admin/screens/DocsScreen.tsx");
/* harmony import */ var _screens_HelpScreen__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./screens/HelpScreen */ "./src/admin/screens/HelpScreen.tsx");
/* harmony import */ var _screens_MacrosScreen__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./screens/MacrosScreen */ "./src/admin/screens/MacrosScreen.tsx");
/* harmony import */ var _screens_NotificationsScreen__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./screens/NotificationsScreen */ "./src/admin/screens/NotificationsScreen.tsx");
/* harmony import */ var _screens_OverviewScreen__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./screens/OverviewScreen */ "./src/admin/screens/OverviewScreen.tsx");
/* harmony import */ var _screens_PrivacyScreen__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./screens/PrivacyScreen */ "./src/admin/screens/PrivacyScreen.tsx");
/* harmony import */ var _screens_TicketsScreen__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./screens/TicketsScreen */ "./src/admin/screens/TicketsScreen.tsx");
/* harmony import */ var _screens_WidgetScreen__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./screens/WidgetScreen */ "./src/admin/screens/WidgetScreen.tsx");
/* harmony import */ var _extensions__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./extensions */ "./src/admin/extensions.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__);


















const GROUPS = [{
  id: 'work',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Work', 'deskovi')
}, {
  id: 'insights',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Insights', 'deskovi')
}, {
  id: 'automate',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Automate', 'deskovi')
}, {
  id: 'channels',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Channels', 'deskovi')
}, {
  id: 'settings',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Settings', 'deskovi')
}];
const BUILT_IN_NAV = [{
  id: 'tickets',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Tickets', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconTicket, {
    size: 17
  }),
  group: 'work',
  order: 10
}, {
  id: 'macros',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Canned Replies', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconQueue, {
    size: 17
  }),
  group: 'work',
  order: 20
}, {
  id: 'help',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help center', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconBook, {
    size: 17
  }),
  group: 'work',
  order: 30
}, {
  id: 'activity',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Activity', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconActivity, {
    size: 17
  }),
  group: 'insights',
  order: 10
}, {
  id: 'widget',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Widget', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconWidget, {
    size: 17
  }),
  group: 'channels',
  order: 10
}, {
  id: 'notifications',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Notifications', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconBell, {
    size: 17
  }),
  group: 'settings',
  order: 10
}, {
  id: 'privacy',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Data & Privacy', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconShield, {
    size: 17
  }),
  group: 'settings',
  order: 20
}, {
  id: 'diagnostics',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Diagnostics', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconPulse, {
    size: 17
  }),
  group: 'settings',
  order: 30
}, {
  id: 'docs',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Docs & Features', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconFileGeneric, {
    size: 17
  }),
  group: 'settings',
  order: 40
}];
const OVERVIEW_ITEM = {
  id: 'overview',
  label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Overview', 'deskovi'),
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconOverview, {
    size: 17
  })
};
function screenFromHash() {
  const id = window.location.hash.replace(/^#\/?/, '');
  return /^[a-z0-9_-]{1,40}$/.test(id) ? id : 'overview';
}
function App() {
  (0,_extensions__WEBPACK_IMPORTED_MODULE_16__.useExtensions)();
  const extensionItems = (0,_extensions__WEBPACK_IMPORTED_MODULE_16__.getExtensionScreens)().map(item => ({
    id: item.id,
    label: item.label,
    icon: item.icon ?? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconFileGeneric, {
      size: 17
    }),
    group: GROUPS.some(g => g.id === item.group) ? item.group : 'settings',
    order: item.order ?? 500
  }));
  const allItems = [...BUILT_IN_NAV, ...extensionItems];
  const sections = GROUPS.map(group => ({
    ...group,
    items: allItems.filter(item => item.group === group.id).sort((a, b) => a.order - b.order)
  })).filter(group => group.items.length > 0);
  const [screen, setScreenState] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(screenFromHash);
  const setScreen = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)(id => {
    setScreenState(id);
    window.history.replaceState(null, '', id === 'overview' ? window.location.pathname + window.location.search : '#/' + id);
  }, []);
  const [overview, setOverview] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [error, setError] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [loading, setLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const [toast, setToast] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [toastTone, setToastTone] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('ok');
  const showToast = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)((message, tone = 'ok') => {
    setToastTone(tone);
    setToast(message);
  }, []);
  const reloadOverview = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    setLoading(true);
    setError(null);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchOverview)().then(data => {
      setOverview(data);
      setLoading(false);
    }).catch(err => {
      setError(err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Failed to load Deskovi admin data.', 'deskovi'));
      setLoading(false);
    });
  }, []);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    reloadOverview();
  }, [reloadOverview]);

  // Links such as "Open" on the Docs page change the hash.
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const onHash = () => setScreenState(screenFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  let body = null;
  if (loading && !overview) {
    body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Skeleton__WEBPACK_IMPORTED_MODULE_3__.SkeletonPanel, {});
  } else if (error && !overview) {
    body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("div", {
      className: "itsdesk-admin__error",
      children: error
    });
  } else if (overview) {
    switch (screen) {
      case 'tickets':
        body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_TicketsScreen__WEBPACK_IMPORTED_MODULE_14__.TicketsScreen, {
          onToast: showToast
        });
        break;
      case 'widget':
        body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_WidgetScreen__WEBPACK_IMPORTED_MODULE_15__.WidgetScreen, {
          initial: overview.widget,
          onSaved: widget => {
            setOverview({
              ...overview,
              widget
            });
            showToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Widget settings saved.', 'deskovi'));
          },
          onError: msg => showToast(msg, 'danger'),
          onToast: showToast
        });
        break;
      case 'privacy':
        body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_PrivacyScreen__WEBPACK_IMPORTED_MODULE_13__.PrivacyScreen, {
          initial: overview.privacy,
          onSaved: privacy => {
            setOverview({
              ...overview,
              privacy
            });
            showToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Privacy settings saved.', 'deskovi'));
          },
          onError: msg => showToast(msg, 'danger')
        });
        break;
      case 'notifications':
        body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_NotificationsScreen__WEBPACK_IMPORTED_MODULE_11__.NotificationsScreen, {
          onToast: showToast
        });
        break;
      case 'help':
        body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_HelpScreen__WEBPACK_IMPORTED_MODULE_9__.HelpScreen, {
          onToast: showToast
        });
        break;
      case 'macros':
        body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_MacrosScreen__WEBPACK_IMPORTED_MODULE_10__.MacrosScreen, {
          onToast: showToast
        });
        break;
      case 'diagnostics':
        body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_DiagnosticsScreen__WEBPACK_IMPORTED_MODULE_7__.DiagnosticsScreen, {
          onToast: showToast
        });
        break;
      case 'activity':
        body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_ActivityScreen__WEBPACK_IMPORTED_MODULE_6__.ActivityScreen, {});
        break;
      case 'docs':
        body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_DocsScreen__WEBPACK_IMPORTED_MODULE_8__.DocsScreen, {});
        break;
      default:
        body = (0,_extensions__WEBPACK_IMPORTED_MODULE_16__.getExtensionScreen)(screen) ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_extensions__WEBPACK_IMPORTED_MODULE_16__.ExtensionScreen, {
          id: screen,
          onToast: showToast
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_screens_OverviewScreen__WEBPACK_IMPORTED_MODULE_12__.OverviewScreen, {
          data: overview,
          onNavigate: setScreen,
          onRefresh: reloadOverview
        });
    }
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
    className: "itsdesk-admin",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
      className: "itsdesk-admin__shell",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("aside", {
        className: "itsdesk-admin__side",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
          className: "itsdesk-admin__brand",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("div", {
            className: "itsdesk-admin__logo",
            "aria-hidden": "true",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_5__.IconMark, {
              size: 20
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("h1", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deskovi', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
              className: "itsdesk-admin__version",
              children: 'v' + (window.itsdeskAdmin?.version ?? '')
            })]
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("nav", {
          className: "itsdesk-admin__nav",
          "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deskovi sections', 'deskovi'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("div", {
            className: "itsdesk-admin__nav-group",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("button", {
              type: "button",
              className: 'itsdesk-admin__nav-btn' + (screen === OVERVIEW_ITEM.id ? ' is-active' : ''),
              "aria-current": screen === OVERVIEW_ITEM.id ? 'page' : undefined,
              onClick: () => setScreen(OVERVIEW_ITEM.id),
              children: [OVERVIEW_ITEM.icon, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
                children: OVERVIEW_ITEM.label
              })]
            }, OVERVIEW_ITEM.id)
          }), sections.map(section => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("div", {
            className: "itsdesk-admin__nav-group",
            role: "group",
            "aria-label": section.label,
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
              className: "itsdesk-admin__nav-label",
              children: section.label
            }), section.items.map(item => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsxs)("button", {
              type: "button",
              className: 'itsdesk-admin__nav-btn' + (screen === item.id ? ' is-active' : ''),
              "aria-current": screen === item.id ? 'page' : undefined,
              onClick: () => setScreen(item.id),
              children: [item.icon, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("span", {
                children: item.label
              })]
            }, item.id))]
          }, section.id))]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("main", {
        className: "itsdesk-admin__main",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)("div", {
          className: "itsdesk-admin__panel",
          children: body
        }, screen)
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_17__.jsx)(_components_Toast__WEBPACK_IMPORTED_MODULE_4__.Toast, {
      message: toast,
      tone: toastTone,
      onDismiss: () => setToast(null)
    })]
  });
}

/***/ },

/***/ "./src/admin/api.ts"
/*!**************************!*\
  !*** ./src/admin/api.ts ***!
  \**************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   apiDelete: () => (/* binding */ apiDelete),
/* harmony export */   apiErrorMessage: () => (/* binding */ apiErrorMessage),
/* harmony export */   apiGet: () => (/* binding */ apiGet),
/* harmony export */   apiPost: () => (/* binding */ apiPost),
/* harmony export */   assignTicket: () => (/* binding */ assignTicket),
/* harmony export */   bulkDeleteTickets: () => (/* binding */ bulkDeleteTickets),
/* harmony export */   bulkSetTicketStatus: () => (/* binding */ bulkSetTicketStatus),
/* harmony export */   createHelpPage: () => (/* binding */ createHelpPage),
/* harmony export */   createMacro: () => (/* binding */ createMacro),
/* harmony export */   createTicket: () => (/* binding */ createTicket),
/* harmony export */   deleteMacro: () => (/* binding */ deleteMacro),
/* harmony export */   deleteView: () => (/* binding */ deleteView),
/* harmony export */   fetchActivity: () => (/* binding */ fetchActivity),
/* harmony export */   fetchAgents: () => (/* binding */ fetchAgents),
/* harmony export */   fetchCategoryConfig: () => (/* binding */ fetchCategoryConfig),
/* harmony export */   fetchDiagnostics: () => (/* binding */ fetchDiagnostics),
/* harmony export */   fetchFormFields: () => (/* binding */ fetchFormFields),
/* harmony export */   fetchHelp: () => (/* binding */ fetchHelp),
/* harmony export */   fetchMacros: () => (/* binding */ fetchMacros),
/* harmony export */   fetchNotificationSettings: () => (/* binding */ fetchNotificationSettings),
/* harmony export */   fetchOrder: () => (/* binding */ fetchOrder),
/* harmony export */   fetchOverview: () => (/* binding */ fetchOverview),
/* harmony export */   fetchPrivacy: () => (/* binding */ fetchPrivacy),
/* harmony export */   fetchTicket: () => (/* binding */ fetchTicket),
/* harmony export */   fetchTicketCategories: () => (/* binding */ fetchTicketCategories),
/* harmony export */   fetchTicketOrder: () => (/* binding */ fetchTicketOrder),
/* harmony export */   fetchTickets: () => (/* binding */ fetchTickets),
/* harmony export */   fetchViews: () => (/* binding */ fetchViews),
/* harmony export */   fetchWidget: () => (/* binding */ fetchWidget),
/* harmony export */   formatBytes: () => (/* binding */ formatBytes),
/* harmony export */   linkTicketOrder: () => (/* binding */ linkTicketOrder),
/* harmony export */   mergeTicket: () => (/* binding */ mergeTicket),
/* harmony export */   refundOrder: () => (/* binding */ refundOrder),
/* harmony export */   replyTicket: () => (/* binding */ replyTicket),
/* harmony export */   resendOrderInvoice: () => (/* binding */ resendOrderInvoice),
/* harmony export */   saveCategoryConfig: () => (/* binding */ saveCategoryConfig),
/* harmony export */   saveFormFields: () => (/* binding */ saveFormFields),
/* harmony export */   saveHelp: () => (/* binding */ saveHelp),
/* harmony export */   saveNotificationSettings: () => (/* binding */ saveNotificationSettings),
/* harmony export */   savePrivacy: () => (/* binding */ savePrivacy),
/* harmony export */   saveSetupState: () => (/* binding */ saveSetupState),
/* harmony export */   saveView: () => (/* binding */ saveView),
/* harmony export */   saveWidget: () => (/* binding */ saveWidget),
/* harmony export */   splitTicket: () => (/* binding */ splitTicket),
/* harmony export */   ticketsExportUrl: () => (/* binding */ ticketsExportUrl),
/* harmony export */   updateMacro: () => (/* binding */ updateMacro),
/* harmony export */   updateTicketPriority: () => (/* binding */ updateTicketPriority),
/* harmony export */   updateTicketStatus: () => (/* binding */ updateTicketStatus),
/* harmony export */   uploadTicketAttachment: () => (/* binding */ uploadTicketAttachment)
/* harmony export */ });
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/api-fetch */ "@wordpress/api-fetch");
/* harmony import */ var _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0__);

const config = window.itsdeskAdmin;
if (config?.nonce && config?.restRoot) {
  _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default().use(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default().createNonceMiddleware(config.nonce));
  _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default().use(_wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default().createRootURLMiddleware(config.restRoot));
}
const base = '/itsdesk/v1';
function apiErrorMessage(err) {
  if (err && typeof err === 'object') {
    const e = err;
    return e.message || e.data?.message || 'Request failed.';
  }
  return 'Request failed.';
}
function fetchOverview() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/overview`
  });
}
function fetchWidget() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/widget`
  });
}
function saveWidget(data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/widget`,
    method: 'POST',
    data
  });
}
function fetchPrivacy() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/privacy`
  });
}
function savePrivacy(data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/privacy`,
    method: 'POST',
    data
  });
}
function fetchNotificationSettings() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/notifications`
  });
}
function saveNotificationSettings(data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/notifications`,
    method: 'POST',
    data
  });
}
function saveSetupState(state) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/setup`,
    method: 'POST',
    data: {
      state
    }
  });
}
function fetchCategoryConfig() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/categories`
  });
}
function saveCategoryConfig(data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/categories`,
    method: 'POST',
    data
  });
}
function fetchHelp() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/help`
  });
}
function saveHelp(data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/help`,
    method: 'POST',
    data
  });
}
function createHelpPage() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/help/page`,
    method: 'POST'
  });
}
function fetchFormFields() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/form-fields`
  });
}
function saveFormFields(fields) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/form-fields`,
    method: 'POST',
    data: {
      fields
    }
  });
}
function fetchMacros() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/macros`
  });
}
function createMacro(data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/macros`,
    method: 'POST',
    data
  });
}
function updateMacro(id, data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/macros/${id}`,
    method: 'POST',
    data
  });
}
function deleteMacro(id) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/macros/${id}`,
    method: 'DELETE'
  });
}
function fetchDiagnostics() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/diagnostics`
  });
}
function fetchActivity() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/activity`
  });
}

/** What the ticket list can be narrowed by. `x` carries add-on filters (for example a tag). */

function addFilters(query, params) {
  if (params.search) query.set('search', params.search);
  if (params.assignee && params.assignee !== 'all') query.set('assignee', params.assignee);
  if (params.status) query.set('status', params.status);
  if (params.priority) query.set('priority', params.priority);
  if (params.category) query.set('category', params.category);
  Object.entries(params.x ?? {}).forEach(([key, value]) => {
    if (value) query.set(`x[${key}]`, value);
  });
}
function fetchTickets(params = {}) {
  const query = new URLSearchParams();
  if (params.page) query.set('page', String(params.page));
  if (params.per_page) query.set('per_page', String(params.per_page));
  addFilters(query, params);
  const qs = query.toString();
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets${qs ? `?${qs}` : ''}`
  });
}
function fetchTicket(id) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${id}`
  });
}
function fetchTicketCategories() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/categories`
  });
}
function createTicket(data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets`,
    method: 'POST',
    data
  });
}
function replyTicket(id, data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${id}/replies`,
    method: 'POST',
    data
  });
}
function updateTicketStatus(id, status) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${id}/status`,
    method: 'POST',
    data: {
      status
    }
  });
}

/** Merge a ticket into another: its messages move there and it is deleted. Returns the ticket that stays. */
function mergeTicket(id, into) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${id}/merge`,
    method: 'POST',
    data: {
      into
    }
  });
}

/** Split a ticket: the chosen message and everything after it become a new ticket. */
function splitTicket(id, messageId, subject) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${id}/split`,
    method: 'POST',
    data: {
      message_id: messageId,
      subject
    }
  });
}
function updateTicketPriority(id, priority) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${id}/priority`,
    method: 'POST',
    data: {
      priority
    }
  });
}
function bulkDeleteTickets(ids) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/bulk`,
    method: 'POST',
    data: {
      ids,
      action: 'delete'
    }
  });
}
function bulkSetTicketStatus(ids, status) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/bulk`,
    method: 'POST',
    data: {
      ids,
      action: 'set_status',
      status
    }
  });
}
function ticketsExportUrl(params = {}) {
  const query = new URLSearchParams();
  addFilters(query, params);
  query.set('_wpnonce', config?.nonce ?? '');
  const qs = query.toString();
  return `${(config?.restRoot ?? '').replace(/\/$/, '')}${base}/tickets/export${qs ? `?${qs}` : ''}`;
}
function fetchViews() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/views`
  });
}
function saveView(name, filters) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/views`,
    method: 'POST',
    data: {
      name,
      filters
    }
  });
}
function deleteView(id) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/views/${id}`,
    method: 'DELETE'
  });
}
function fetchAgents() {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/agents`
  });
}
function assignTicket(id, agentId) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${id}/assign`,
    method: 'POST',
    data: {
      agent_id: agentId
    }
  });
}
function uploadTicketAttachment(id, file, messageId) {
  const formData = new FormData();
  formData.append('file', file);
  if (messageId) {
    formData.append('message_id', messageId);
  }
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${id}/attachments`,
    method: 'POST',
    body: formData
  });
}
function fetchTicketOrder(ticketId) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${ticketId}/order`
  });
}
function linkTicketOrder(ticketId, orderId) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${ticketId}/order`,
    method: 'POST',
    data: {
      order_id: orderId
    }
  });
}
function refundOrder(ticketId, amount, reason) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${ticketId}/order/refund`,
    method: 'POST',
    data: {
      amount,
      reason
    }
  });
}
function resendOrderInvoice(ticketId) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/tickets/${ticketId}/order/resend-invoice`,
    method: 'POST'
  });
}
function fetchOrder(orderId) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path: `${base}/orders/${orderId}`
  });
}

/**
 * Format a byte count into a human-readable string (e.g. "245 KB", "1.2 MB").
 * Used by the attachment chip display in TicketsScreen.
 */
function formatBytes(bytes) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * Generic helpers for add-ons (exposed through window.itsdesk.admin.ctx.api).
 * `path` is relative to the REST root, e.g. `/my-addon/v1/things`.
 */
function apiGet(path) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path
  });
}
function apiPost(path, data) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path,
    method: 'POST',
    data
  });
}
function apiDelete(path) {
  return _wordpress_api_fetch__WEBPACK_IMPORTED_MODULE_0___default()({
    path,
    method: 'DELETE'
  });
}


/***/ },

/***/ "./src/admin/components/Categories.tsx"
/*!*********************************************!*\
  !*** ./src/admin/components/Categories.tsx ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CategoriesCard: () => (/* binding */ CategoriesCard),
/* harmony export */   CategoriesEditor: () => (/* binding */ CategoriesEditor),
/* harmony export */   draftFrom: () => (/* binding */ draftFrom)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);




function draftFrom(config) {
  return {
    disabled: config.builtin.filter(c => !c.enabled).map(c => c.id),
    custom: config.custom.map(c => ({
      id: c.id,
      label: c.label
    }))
  };
}
/**
 * Which categories customers choose from: built-ins on or off, plus the store's own.
 * Hidden ones stay on older tickets; they only leave the forms.
 */
function CategoriesEditor({
  config,
  draft,
  onChange,
  idPrefix
}) {
  const [adding, setAdding] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const full = draft.custom.length >= config.max_custom;
  const toggle = (id, on) => {
    const disabled = on ? draft.disabled.filter(d => d !== id) : [...draft.disabled, id];
    onChange({
      ...draft,
      disabled
    });
  };
  const add = () => {
    const label = adding.trim();
    if (!label || full) {
      return;
    }
    onChange({
      ...draft,
      custom: [...draft.custom, {
        label
      }]
    });
    setAdding('');
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: "itsdesk-cats",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("fieldset", {
      className: "itsdesk-cats__group",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("legend", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Built in', 'deskovi')
      }), config.builtin.map(c => {
        const id = `${idPrefix}-cat-${c.id}`;
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("label", {
          htmlFor: id,
          className: "itsdesk-cats__check",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("input", {
            id: id,
            type: "checkbox",
            checked: !draft.disabled.includes(c.id),
            onChange: e => toggle(c.id, e.target.checked)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
            children: c.label
          })]
        }, c.id);
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("fieldset", {
      className: "itsdesk-cats__group",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("legend", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Your own', 'deskovi')
      }), draft.custom.length === 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "itsdesk-admin__muted",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('None yet.', 'deskovi')
      }), draft.custom.map((c, i) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "itsdesk-cats__row",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("input", {
          className: "itsdesk-input",
          "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Category name', 'deskovi'),
          maxLength: 40,
          value: c.label,
          onChange: e => {
            const custom = draft.custom.slice();
            custom[i] = {
              ...c,
              label: e.target.value
            };
            onChange({
              ...draft,
              custom
            });
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--ghost",
          onClick: () => onChange({
            ...draft,
            custom: draft.custom.filter((_, j) => j !== i)
          }),
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Remove', 'deskovi')
        })]
      }, c.id || `new-${i}`)), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "itsdesk-cats__row",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("input", {
          id: `${idPrefix}-cat-new`,
          className: "itsdesk-input",
          "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('New category name', 'deskovi'),
          placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('For example: Wholesale', 'deskovi'),
          maxLength: 40,
          value: adding,
          disabled: full,
          onChange: e => setAdding(e.target.value),
          onKeyDown: e => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--secondary",
          disabled: full || !adding.trim(),
          onClick: add,
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add', 'deskovi')
        })]
      }), full && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "itsdesk-admin__muted",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: maximum number of own categories */
        (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('You can add up to %d categories of your own.', 'deskovi'), config.max_custom)
      })]
    })]
  });
}
/** Self-contained card for the Widget screen: loads, edits and saves the categories. */
function CategoriesCard({
  onToast
}) {
  const [config, setConfig] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [draft, setDraft] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [saving, setSaving] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchCategoryConfig)().then(c => {
      setConfig(c);
      setDraft(draftFrom(c));
    }).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const onSave = () => {
    if (!draft) {
      return;
    }
    setSaving(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveCategoryConfig)(draft).then(c => {
      setConfig(c);
      setDraft(draftFrom(c));
      setSaving(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Categories saved.', 'deskovi'));
    }).catch(err => {
      setSaving(false);
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: "itsdesk-card",
    style: {
      marginTop: 16
    },
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "itsdesk-card__head",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h3", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Ticket categories', 'deskovi')
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
      className: "itsdesk-admin__muted",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('What customers pick from when they open a ticket. Turning one off keeps it on older tickets.', 'deskovi')
    }), config && draft ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(CategoriesEditor, {
        config: config,
        draft: draft,
        onChange: setDraft,
        idPrefix: "widget"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        className: "itsdesk-admin__actions",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--primary",
          disabled: saving,
          onClick: onSave,
          children: saving ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saving…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save categories', 'deskovi')
        })
      })]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
      className: "itsdesk-admin__muted",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loading…', 'deskovi')
    })]
  });
}

/***/ },

/***/ "./src/admin/components/FormFields.tsx"
/*!*********************************************!*\
  !*** ./src/admin/components/FormFields.tsx ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FormAnswers: () => (/* binding */ FormAnswers),
/* harmony export */   FormFieldsCard: () => (/* binding */ FormFieldsCard)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);




/** A field while it is edited: dropdown choices as one line each. */

let nextKey = 0;
function toDraft(field) {
  nextKey += 1;
  return {
    key: field.id || `new-${nextKey}`,
    id: field.id,
    label: field.label,
    type: field.type,
    choices: field.options.join('\n'),
    required: field.required
  };
}
function fromDraft(draft) {
  return {
    id: draft.id,
    label: draft.label.trim(),
    type: draft.type,
    options: draft.type === 'select' ? draft.choices.split('\n').map(o => o.trim()).filter(Boolean) : [],
    required: draft.type === 'checkbox' ? false : draft.required
  };
}
function typeLabel(type) {
  switch (type) {
    case 'select':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Dropdown', 'deskovi');
    case 'checkbox':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Checkbox', 'deskovi');
    default:
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Short text', 'deskovi');
  }
}
/** Widget screen card: the extra questions customers answer when they open a ticket. */
function FormFieldsCard({
  onToast
}) {
  const [config, setConfig] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [drafts, setDrafts] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [saving, setSaving] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const load = c => {
    setConfig(c);
    setDrafts(c.fields.map(toDraft));
  };
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchFormFields)().then(load).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const update = (index, patch) => {
    setDrafts(list => list.map((d, i) => i === index ? {
      ...d,
      ...patch
    } : d));
  };
  const move = (index, by) => {
    setDrafts(list => {
      const to = index + by;
      if (to < 0 || to >= list.length) {
        return list;
      }
      const copy = list.slice();
      [copy[index], copy[to]] = [copy[to], copy[index]];
      return copy;
    });
  };
  const add = () => {
    setDrafts(list => [...list, toDraft({
      label: '',
      type: 'text',
      options: [],
      required: false
    })]);
  };
  const onSave = () => {
    setSaving(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveFormFields)(drafts.map(fromDraft)).then(c => {
      load(c);
      setSaving(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Form fields saved.', 'deskovi'));
    }).catch(err => {
      setSaving(false);
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
    });
  };
  const full = !!config && drafts.length >= config.max_fields;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: "itsdesk-card",
    style: {
      marginTop: 16
    },
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "itsdesk-card__head",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h3", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Questions on the ticket form', 'deskovi')
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
      className: "itsdesk-admin__muted",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Ask for what you always need, such as a phone model or a size. Customers see these on the new ticket form; their answers show at the top of the ticket. Changing a question later does not change answers already given.', 'deskovi')
    }), !config && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
      className: "itsdesk-admin__muted",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loading…', 'deskovi')
    }), config && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
      children: [drafts.length === 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "itsdesk-admin__muted",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No extra questions. The form asks only for a subject, category, order and message.', 'deskovi')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("ol", {
        className: "itsdesk-ff",
        children: drafts.map((d, i) => {
          const id = `itsdesk-ff-${d.key}`;
          return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("li", {
            className: "itsdesk-ff__item",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
              className: "itsdesk-ff__row",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
                className: "itsdesk-field itsdesk-ff__label",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("label", {
                  htmlFor: `${id}-label`,
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Question', 'deskovi')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("input", {
                  id: `${id}-label`,
                  className: "itsdesk-input",
                  maxLength: 60,
                  placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('For example: Which phone model?', 'deskovi'),
                  value: d.label,
                  onChange: e => update(i, {
                    label: e.target.value
                  })
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
                className: "itsdesk-field itsdesk-ff__type",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("label", {
                  htmlFor: `${id}-type`,
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Answer type', 'deskovi')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("select", {
                  id: `${id}-type`,
                  className: "itsdesk-select",
                  value: d.type,
                  onChange: e => update(i, {
                    type: e.target.value
                  }),
                  children: ['text', 'select', 'checkbox'].map(t => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("option", {
                    value: t,
                    children: typeLabel(t)
                  }, t))
                })]
              })]
            }), d.type === 'select' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
              className: "itsdesk-field",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("label", {
                htmlFor: `${id}-choices`,
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Choices, one per line', 'deskovi')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("textarea", {
                id: `${id}-choices`,
                className: "itsdesk-input",
                rows: 3,
                value: d.choices,
                onChange: e => update(i, {
                  choices: e.target.value
                })
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
              className: "itsdesk-ff__actions",
              children: [d.type !== 'checkbox' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("label", {
                htmlFor: `${id}-req`,
                className: "itsdesk-cats__check",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("input", {
                  id: `${id}-req`,
                  type: "checkbox",
                  checked: d.required,
                  onChange: e => update(i, {
                    required: e.target.checked
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Required', 'deskovi')
                })]
              }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
                className: "itsdesk-admin__muted",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Customers can leave it unticked.', 'deskovi')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
                className: "itsdesk-admin__spacer"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
                type: "button",
                className: "itsdesk-btn itsdesk-btn--ghost",
                disabled: i === 0,
                onClick: () => move(i, -1),
                "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Move up', 'deskovi'),
                children: "\u2191"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
                type: "button",
                className: "itsdesk-btn itsdesk-btn--ghost",
                disabled: i === drafts.length - 1,
                onClick: () => move(i, 1),
                "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Move down', 'deskovi'),
                children: "\u2193"
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
                type: "button",
                className: "itsdesk-btn itsdesk-btn--ghost",
                onClick: () => setDrafts(list => list.filter((_, j) => j !== i)),
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Remove', 'deskovi')
              })]
            })]
          }, d.key);
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        className: "itsdesk-admin__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--secondary",
          disabled: full,
          onClick: add,
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add a question', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--primary",
          disabled: saving,
          onClick: onSave,
          children: saving ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saving…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save questions', 'deskovi')
        })]
      }), full && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
        className: "itsdesk-admin__muted",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: maximum number of questions */
        (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('You can add up to %d questions.', 'deskovi'), config.max_fields)
      })]
    })]
  });
}

/** The customer's answers at the top of a ticket, for agents. */
function FormAnswers({
  answers
}) {
  if (!answers || answers.length === 0) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dl", {
    className: "itsdesk-answers",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Answers from the ticket form', 'deskovi'),
    children: answers.map(a => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dt", {
        children: a.label
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("dd", {
        children: a.type === 'checkbox' ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Yes', 'deskovi') : a.value
      })]
    }, a.id + a.label))
  });
}

/***/ },

/***/ "./src/admin/components/Icons.tsx"
/*!****************************************!*\
  !*** ./src/admin/components/Icons.tsx ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   IconActivity: () => (/* binding */ IconActivity),
/* harmony export */   IconBell: () => (/* binding */ IconBell),
/* harmony export */   IconBolt: () => (/* binding */ IconBolt),
/* harmony export */   IconBook: () => (/* binding */ IconBook),
/* harmony export */   IconCart: () => (/* binding */ IconCart),
/* harmony export */   IconChart: () => (/* binding */ IconChart),
/* harmony export */   IconCheck: () => (/* binding */ IconCheck),
/* harmony export */   IconClock: () => (/* binding */ IconClock),
/* harmony export */   IconExternal: () => (/* binding */ IconExternal),
/* harmony export */   IconFileGeneric: () => (/* binding */ IconFileGeneric),
/* harmony export */   IconFlag: () => (/* binding */ IconFlag),
/* harmony export */   IconGear: () => (/* binding */ IconGear),
/* harmony export */   IconLink: () => (/* binding */ IconLink),
/* harmony export */   IconMail: () => (/* binding */ IconMail),
/* harmony export */   IconMark: () => (/* binding */ IconMark),
/* harmony export */   IconOverview: () => (/* binding */ IconOverview),
/* harmony export */   IconPaperclip: () => (/* binding */ IconPaperclip),
/* harmony export */   IconPulse: () => (/* binding */ IconPulse),
/* harmony export */   IconQueue: () => (/* binding */ IconQueue),
/* harmony export */   IconRefund: () => (/* binding */ IconRefund),
/* harmony export */   IconShield: () => (/* binding */ IconShield),
/* harmony export */   IconSparkle: () => (/* binding */ IconSparkle),
/* harmony export */   IconStar: () => (/* binding */ IconStar),
/* harmony export */   IconSync: () => (/* binding */ IconSync),
/* harmony export */   IconTicket: () => (/* binding */ IconTicket),
/* harmony export */   IconWidget: () => (/* binding */ IconWidget)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

function IconMark({
  size = 22,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M4 7.5C4 5.567 5.567 4 7.5 4H16.5C18.433 4 20 5.567 20 7.5V13.5C20 15.433 18.433 17 16.5 17H11L7 20V17H7.5C5.567 17 4 15.433 4 13.5V7.5Z",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinejoin: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M8 9.5H16M8 12.5H13",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    })]
  });
}
function IconLink({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M9 12a4 4 0 0 0 4 4h2a4 4 0 0 0 0-8h-.5M15 12a4 4 0 0 0-4-4H9a4 4 0 1 0 0 8h.5",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    })
  });
}
function IconWidget({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", {
      x: "4",
      y: "4",
      width: "16",
      height: "16",
      rx: "3",
      stroke: "currentColor",
      strokeWidth: "1.75"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M8 15h4",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("circle", {
      cx: "15.5",
      cy: "9.5",
      r: "1.5",
      fill: "currentColor"
    })]
  });
}
function IconShield({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M12 3L5 6v5c0 4.5 2.9 7.9 7 9 4.1-1.1 7-4.5 7-9V6l-7-3Z",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinejoin: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M9.5 12l1.8 1.8L14.8 10",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })]
  });
}
function IconPulse({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M3 12h3.2l2.1-5.2L12.5 18l2.8-6H21",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })
  });
}
function IconActivity({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M4 6h16M4 12h10M4 18h13",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    })
  });
}
function IconOverview({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", {
      x: "3.5",
      y: "3.5",
      width: "7",
      height: "7",
      rx: "1.5",
      stroke: "currentColor",
      strokeWidth: "1.75"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", {
      x: "13.5",
      y: "3.5",
      width: "7",
      height: "7",
      rx: "1.5",
      stroke: "currentColor",
      strokeWidth: "1.75"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", {
      x: "3.5",
      y: "13.5",
      width: "7",
      height: "7",
      rx: "1.5",
      stroke: "currentColor",
      strokeWidth: "1.75"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", {
      x: "13.5",
      y: "13.5",
      width: "7",
      height: "7",
      rx: "1.5",
      stroke: "currentColor",
      strokeWidth: "1.75"
    })]
  });
}
function IconSync({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M19 8a7 7 0 0 0-12.5-3M5 16a7 7 0 0 0 12.5 3",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M5 4v4h4M19 20v-4h-4",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })]
  });
}
function IconCart({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M3 5h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2H17a1.5 1.5 0 0 0 1.45-1.1L20 8H7",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("circle", {
      cx: "9.5",
      cy: "19.5",
      r: "1.2",
      fill: "currentColor"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("circle", {
      cx: "16.5",
      cy: "19.5",
      r: "1.2",
      fill: "currentColor"
    })]
  });
}
function IconCheck({
  size = 16,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M5 12.5l5 5L19 7",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })
  });
}
function IconExternal({
  size = 14,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M14 5h5v5M19 5l-9 9",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M10 5H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    })]
  });
}
function IconQueue({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M4 7h16M4 12h16M4 17h10",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    })
  });
}
function IconTicket({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M4 8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8Z",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinejoin: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M10 8v8",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeDasharray: "2 3"
    })]
  });
}
function IconPaperclip({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M21 11.5L12.5 20a5.657 5.657 0 0 1-8-8L13 3.5a3.771 3.771 0 0 1 5.334 5.334L9.83 17.34a1.886 1.886 0 0 1-2.667-2.667L15 7",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })
  });
}
function IconBell({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M6 10a6 6 0 0 1 12 0v4.5l1.5 3H4.5L6 14.5V10Z",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinejoin: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M9.5 20a2.5 2.5 0 0 0 5 0",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    })]
  });
}
function IconFlag({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M5 3v18",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M5 4.5h11.5c1.4 0 2.1 1.7 1.1 2.7L15 9.5l2.6 2.3c1 1 .3 2.7-1.1 2.7H5V4.5Z",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinejoin: "round"
    })]
  });
}
function IconRefund({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M4.5 10a7.5 7.5 0 1 1 1.8 7.4",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M4.5 5v5h5",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M12 8.3v7.4M9.8 10h3.2a1.6 1.6 0 0 1 0 3.2h-2a1.6 1.6 0 0 0 0 3.2h3.3",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    })]
  });
}
function IconFileGeneric({
  size = 16,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    className: className,
    "aria-hidden": "true",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinejoin: "round"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M14 2v6h6M16 13H8M16 17H8M10 9H8",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round"
    })]
  });
}
const svgProps = (size, className) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  className,
  'aria-hidden': true
});
const stroke = {
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};
function IconBolt({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
    ...svgProps(size, className),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z",
      ...stroke
    })
  });
}
function IconClock({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    ...svgProps(size, className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("circle", {
      cx: "12",
      cy: "12",
      r: "8.5",
      ...stroke
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M12 7.5V12l3 2",
      ...stroke
    })]
  });
}
function IconSparkle({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    ...svgProps(size, className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M11 4c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6Z",
      ...stroke
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M18 15.5c.3 1.6 1 2.3 2.5 2.5-1.5.2-2.2.9-2.5 2.5-.3-1.6-1-2.3-2.5-2.5 1.5-.2 2.2-.9 2.5-2.5Z",
      ...stroke
    })]
  });
}
function IconBook({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    ...svgProps(size, className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M5 5.5A1.5 1.5 0 0 1 6.5 4H19v13H6.5A1.5 1.5 0 0 0 5 18.5v-13Z",
      ...stroke
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M5 18.5A1.5 1.5 0 0 0 6.5 20H19v-3M9 8h6",
      ...stroke
    })]
  });
}
function IconChart({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    ...svgProps(size, className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M4 20V4M4 20h16",
      ...stroke
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M8 16v-4M12 16V8M16 16v-6",
      ...stroke
    })]
  });
}
function IconMail({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    ...svgProps(size, className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("rect", {
      x: "3.5",
      y: "5.5",
      width: "17",
      height: "13",
      rx: "2",
      ...stroke
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "m4.5 7.5 7.5 6 7.5-6",
      ...stroke
    })]
  });
}
function IconStar({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
    ...svgProps(size, className),
    children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "m12 4 2.4 5 5.4.7-4 3.7 1 5.4L12 16.2 7.2 18.8l1-5.4-4-3.7 5.4-.7L12 4Z",
      ...stroke
    })
  });
}
function IconGear({
  size = 18,
  className
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    ...svgProps(size, className),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("circle", {
      cx: "12",
      cy: "12",
      r: "3",
      ...stroke
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
      d: "M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18",
      ...stroke
    })]
  });
}

/***/ },

/***/ "./src/admin/components/MetricCard.tsx"
/*!*********************************************!*\
  !*** ./src/admin/components/MetricCard.tsx ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MetricCard: () => (/* binding */ MetricCard)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

function MetricCard({
  label,
  value,
  hint,
  icon,
  tone = 'default',
  onClick
}) {
  const className = `itsdesk-metric itsdesk-metric--${tone}${onClick ? ' is-clickable' : ''}`;
  const body = /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
      className: "itsdesk-metric__top",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
        className: "itsdesk-metric__label",
        children: label
      }), icon && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
        className: "itsdesk-metric__icon",
        children: icon
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
      className: "itsdesk-metric__value",
      children: value
    }), hint && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
      className: "itsdesk-metric__hint",
      children: hint
    })]
  });
  if (onClick) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
      type: "button",
      className: className,
      onClick: onClick,
      children: body
    });
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
    className: className,
    children: body
  });
}

/***/ },

/***/ "./src/admin/components/SetupCard.tsx"
/*!********************************************!*\
  !*** ./src/admin/components/SetupCard.tsx ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SetupCard: () => (/* binding */ SetupCard)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _Categories__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Categories */ "./src/admin/components/Categories.tsx");
/* harmony import */ var _Toggle__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Toggle */ "./src/admin/components/Toggle.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);






const STEPS = 3;

/**
 * First-run setup on the Overview: the widget, who gets the alerts, and the categories.
 * Nothing is saved until "Finish"; "Skip setup" hides it for good.
 */
function SetupCard({
  info,
  widget,
  onClose
}) {
  const [step, setStep] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [widgetOn, setWidgetOn] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(widget.enabled);
  const [teamEmail, setTeamEmail] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [config, setConfig] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [draft, setDraft] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [busy, setBusy] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [error, setError] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchCategoryConfig)().then(c => {
      setConfig(c);
      setDraft((0,_Categories__WEBPACK_IMPORTED_MODULE_3__.draftFrom)(c));
    }).catch(err => setError((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err)));
  }, []);
  const finish = async () => {
    setBusy(true);
    setError('');
    try {
      await (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveWidget)({
        enabled: widgetOn
      });
      await (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveNotificationSettings)({
        team_email: teamEmail.trim()
      });
      if (draft) {
        await (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveCategoryConfig)(draft);
      }
      await (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveSetupState)('done');
      onClose();
    } catch (err) {
      setError((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err));
    } finally {
      setBusy(false);
    }
  };
  const skip = async () => {
    setBusy(true);
    setError('');
    try {
      await (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveSetupState)('dismissed');
      onClose();
    } catch (err) {
      setError((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err));
    } finally {
      setBusy(false);
    }
  };
  const titles = [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Let customers reach you', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Who gets new ticket emails', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('What customers can ask about', 'deskovi')];
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("section", {
    className: "itsdesk-card itsdesk-setup",
    "aria-labelledby": "itsdesk-setup-title",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "itsdesk-card__head",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
          className: "itsdesk-setup__count",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: current step, 2: number of steps */
          (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Setup · step %1$d of %2$d', 'deskovi'), step + 1, STEPS)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
          id: "itsdesk-setup-title",
          children: titles[step]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--ghost",
        disabled: busy,
        onClick: skip,
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Skip setup', 'deskovi')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("ol", {
      className: "itsdesk-setup__dots",
      "aria-hidden": "true",
      children: titles.map((t, i) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("li", {
        className: i <= step ? 'is-on' : ''
      }, t))
    }), error && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
      className: "itsdesk-setup__error",
      role: "alert",
      children: error
    }), step === 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_Toggle__WEBPACK_IMPORTED_MODULE_4__.Toggle, {
        id: "itsdesk-setup-widget",
        checked: widgetOn,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Show the support button on your store', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('A small button in the corner of every page except cart and checkout. Customers can also always reach you from My Account → Support.', 'deskovi'),
        onChange: setWidgetOn
      })
    }), step === 1 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
        className: "itsdesk-admin__muted",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: number of people who can answer tickets */
        (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__._n)('New tickets and replies are emailed to the %d person who can answer tickets.', 'New tickets and replies are emailed to the %d people who can answer tickets.', info.agents, 'deskovi'), info.agents)
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "itsdesk-field",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("label", {
          htmlFor: "itsdesk-setup-team-email",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Also send them to (optional)', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("input", {
          id: "itsdesk-setup-team-email",
          type: "email",
          className: "itsdesk-input",
          placeholder: "support@example.com",
          value: teamEmail,
          onChange: e => setTeamEmail(e.target.value)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('For example a shared support inbox. You can change this later under Notifications.', 'deskovi')
        })]
      })]
    }), step === 2 && (config && draft ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_Categories__WEBPACK_IMPORTED_MODULE_3__.CategoriesEditor, {
      config: config,
      draft: draft,
      onChange: setDraft,
      idPrefix: "setup"
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
      className: "itsdesk-admin__muted",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loading…', 'deskovi')
    })), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "itsdesk-admin__actions",
      children: [step > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--secondary",
        disabled: busy,
        onClick: () => setStep(step - 1),
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Back', 'deskovi')
      }), step < STEPS - 1 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--primary",
        disabled: busy,
        onClick: () => setStep(step + 1),
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Next', 'deskovi')
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--primary",
        disabled: busy || !draft,
        onClick: () => void finish(),
        children: busy ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saving…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Finish', 'deskovi')
      })]
    })]
  });
}

/***/ },

/***/ "./src/admin/components/Skeleton.tsx"
/*!*******************************************!*\
  !*** ./src/admin/components/Skeleton.tsx ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SkeletonPanel: () => (/* binding */ SkeletonPanel)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

function SkeletonPanel() {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
    className: "itsdesk-skeleton",
    "aria-busy": "true",
    "aria-live": "polite",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
      className: "itsdesk-skeleton__hero"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
      className: "itsdesk-skeleton__row",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {})]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
      className: "itsdesk-skeleton__block"
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
      className: "itsdesk-skeleton__block itsdesk-skeleton__block--short"
    })]
  });
}

/***/ },

/***/ "./src/admin/components/StatusBadge.tsx"
/*!**********************************************!*\
  !*** ./src/admin/components/StatusBadge.tsx ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StatusBadge: () => (/* binding */ StatusBadge)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

function StatusBadge({
  tone = 'neutral',
  pulse = false,
  children
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
    className: `itsdesk-badge itsdesk-badge--${tone}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
      className: `itsdesk-badge__dot${pulse ? ' is-pulse' : ''}`
    }), children]
  });
}

/***/ },

/***/ "./src/admin/components/Toast.tsx"
/*!****************************************!*\
  !*** ./src/admin/components/Toast.tsx ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Toast: () => (/* binding */ Toast)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__);



function Toast({
  message,
  tone = 'ok',
  onDismiss
}) {
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!message) {
      return;
    }
    const id = window.setTimeout(onDismiss, 3200);
    return () => window.clearTimeout(id);
  }, [message, onDismiss]);
  if (!message) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("div", {
    className: `itsdesk-toast itsdesk-toast--${tone}`,
    role: tone === 'danger' ? 'alert' : 'status',
    children: [message, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("button", {
      type: "button",
      className: "itsdesk-toast__close",
      "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Dismiss', 'deskovi'),
      onClick: onDismiss,
      children: "\xD7"
    })]
  });
}

/***/ },

/***/ "./src/admin/components/Toggle.tsx"
/*!*****************************************!*\
  !*** ./src/admin/components/Toggle.tsx ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Toggle: () => (/* binding */ Toggle)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

function Toggle({
  id,
  checked,
  disabled,
  onChange,
  label,
  description
}) {
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
    className: `itsdesk-toggle${disabled ? ' is-disabled' : ''}`,
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
      className: "itsdesk-toggle__copy",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("label", {
        htmlFor: id,
        className: "itsdesk-toggle__label",
        children: label
      }), description && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("p", {
        className: "itsdesk-toggle__desc",
        children: description
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("button", {
      id: id,
      type: "button",
      role: "switch",
      "aria-checked": checked,
      disabled: disabled,
      className: `itsdesk-switch${checked ? ' is-on' : ''}`,
      onClick: () => onChange(!checked),
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("span", {
        className: "itsdesk-switch__thumb"
      })
    })]
  });
}

/***/ },

/***/ "./src/admin/extensions.tsx"
/*!**********************************!*\
  !*** ./src/admin/extensions.tsx ***!
  \**********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   API_VERSION: () => (/* binding */ API_VERSION),
/* harmony export */   ExtensionScreen: () => (/* binding */ ExtensionScreen),
/* harmony export */   Slot: () => (/* binding */ Slot),
/* harmony export */   adminContext: () => (/* binding */ adminContext),
/* harmony export */   getBulkActions: () => (/* binding */ getBulkActions),
/* harmony export */   getDocsFeatures: () => (/* binding */ getDocsFeatures),
/* harmony export */   getDocsSections: () => (/* binding */ getDocsSections),
/* harmony export */   getExtensionScreen: () => (/* binding */ getExtensionScreen),
/* harmony export */   getExtensionScreens: () => (/* binding */ getExtensionScreens),
/* harmony export */   useExtensions: () => (/* binding */ useExtensions)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./api */ "./src/admin/api.ts");
/* harmony import */ var _components_Icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/Icons */ "./src/admin/components/Icons.tsx");
/* harmony import */ var _components_MetricCard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/MetricCard */ "./src/admin/components/MetricCard.tsx");
/* harmony import */ var _components_Skeleton__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/Skeleton */ "./src/admin/components/Skeleton.tsx");
/* harmony import */ var _components_StatusBadge__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/StatusBadge */ "./src/admin/components/StatusBadge.tsx");
/* harmony import */ var _components_Toggle__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/Toggle */ "./src/admin/components/Toggle.tsx");
/* harmony import */ var _screens_ProTeaserScreen__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./screens/ProTeaserScreen */ "./src/admin/screens/ProTeaserScreen.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__);
/**
 * Public extension API of the Deskovi admin app (contracts/extensions-v1.md).
 *
 * Add-on plugins load their own bundle after this one (script dependency on
 * the `itsdesk-admin` handle) and call `window.itsdesk.admin.register*()`.
 * Registrations may arrive before or after the React tree has mounted — the
 * store is subscribable and the app re-renders when it changes.
 */









/** Bumped only on a breaking change to this contract. Mirrors ITSDESK_API_VERSION. */
const API_VERSION = 1;

/** A card on the Features tab of Docs & Features. */

/** A guide on the Documentation tab of Docs & Features. */

const DEFAULT_ORDER = 100;
const screens = new Map();
const slots = new Map();
const bulkActions = new Map();
const docsFeatures = new Map();
const docsSections = new Map();
const listeners = new Set();
let version = 0;
function emit() {
  version++;
  listeners.forEach(listener => listener());
}
function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function getVersion() {
  return version;
}

/** Re-render the calling component whenever an add-on registers something. */
function useExtensions() {
  return (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useSyncExternalStore)(subscribe, getVersion);
}
function byOrder(a, b) {
  return (a.order ?? DEFAULT_ORDER) - (b.order ?? DEFAULT_ORDER) || a.id.localeCompare(b.id);
}
const adminContext = {
  apiVersion: API_VERSION,
  config: window.itsdeskAdmin ?? {},
  api: {
    get: _api__WEBPACK_IMPORTED_MODULE_1__.apiGet,
    post: _api__WEBPACK_IMPORTED_MODULE_1__.apiPost,
    del: _api__WEBPACK_IMPORTED_MODULE_1__.apiDelete,
    errorMessage: _api__WEBPACK_IMPORTED_MODULE_1__.apiErrorMessage
  },
  components: {
    Toggle: _components_Toggle__WEBPACK_IMPORTED_MODULE_6__.Toggle,
    StatusBadge: _components_StatusBadge__WEBPACK_IMPORTED_MODULE_5__.StatusBadge,
    MetricCard: _components_MetricCard__WEBPACK_IMPORTED_MODULE_3__.MetricCard,
    SkeletonPanel: _components_Skeleton__WEBPACK_IMPORTED_MODULE_4__.SkeletonPanel,
    Icons: _components_Icons__WEBPACK_IMPORTED_MODULE_2__
  }
};
function getExtensionScreens() {
  return Array.from(screens.values()).sort((a, b) => byOrder(a, b));
}
function getExtensionScreen(id) {
  return screens.get(id);
}
function getDocsFeatures() {
  return Array.from(docsFeatures.values()).sort((a, b) => byOrder(a, b));
}
function getDocsSections() {
  return Array.from(docsSections.values()).sort((a, b) => byOrder(a, b));
}
function getBulkActions() {
  return Array.from(bulkActions.values()).sort((a, b) => byOrder(a, b));
}
function getSlotRegistrations(name) {
  return Array.from(slots.get(name)?.values() ?? []).sort((a, b) => byOrder(a, b));
}

/**
 * A faulty add-on component must never take the whole Deskovi admin down.
 */
class Boundary extends _wordpress_element__WEBPACK_IMPORTED_MODULE_0__.Component {
  state = {
    failed: false
  };
  static getDerivedStateFromError() {
    return {
      failed: true
    };
  }
  componentDidCatch(error) {
    // eslint-disable-next-line no-console
    console.error(`Deskovi extension "${this.props.label}" failed to render.`, error);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Render a registered add-on screen, or null if the id is unknown.
function ExtensionScreen({
  id,
  onToast
}) {
  useExtensions();
  const screen = getExtensionScreen(id);
  if (!screen) {
    return null;
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(Boundary, {
    label: id,
    children: screen.render({
      onToast,
      ctx: adminContext
    })
  });
}

// Render everything add-ons registered for a named slot.
function Slot({
  name,
  context
}) {
  useExtensions();
  const registrations = getSlotRegistrations(name);
  if (registrations.length === 0) {
    return null;
  }
  const props = {
    ...context,
    ctx: adminContext
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.Fragment, {
    children: registrations.map(registration => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(Boundary, {
        label: `${name}:${registration.id}`,
        children: registration.render(props)
      })
    }, registration.id))
  });
}
const api = {
  apiVersion: API_VERSION,
  ctx: adminContext,
  registerScreen(screen) {
    screens.set(screen.id, screen);
    emit();
  },
  registerSlot(slot, registration) {
    const bucket = slots.get(slot) ?? new Map();
    bucket.set(registration.id, registration);
    slots.set(slot, bucket);
    emit();
  },
  registerBulkAction(action) {
    bulkActions.set(action.id, action);
    emit();
  },
  registerDocsFeature(feature) {
    docsFeatures.set(feature.id, feature);
    emit();
  },
  registerDocsSection(section) {
    docsSections.set(section.id, section);
    emit();
  }
};
window.itsdesk = window.itsdesk || {};
window.itsdesk.admin = api;

// Stores without Deskovi Pro see what it offers. Pro registers its own "pro" screen, which replaces this one.
screens.set('pro', {
  id: 'pro',
  label: 'Pro',
  icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconStar, {
    size: 17
  }),
  group: 'settings',
  order: 900,
  render: props => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_screens_ProTeaserScreen__WEBPACK_IMPORTED_MODULE_7__.ProTeaserScreen, {
    ...props
  })
});

/***/ },

/***/ "./src/admin/proCatalog.ts"
/*!*********************************!*\
  !*** ./src/admin/proCatalog.ts ***!
  \*********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getProCatalog: () => (/* binding */ getProCatalog)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

/**
 * What the Deskovi Pro add-on offers, shown to stores that do not have it.
 * Plain text only: this list never changes behaviour. When Pro is active it registers the
 * real entries under the same ids and these are no longer shown.
 */
function getProCatalog() {
  return [{
    id: 'pro-email',
    icon: 'IconMail',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Email channel', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Customers write to your support address and the mail becomes a ticket. Your replies go back as email and thread with the customer’s own mail.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Gmail / Google Workspace, Microsoft 365 / Outlook or any IMAP mailbox, with your own app, no relay server', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Replies are matched to the right ticket, quoted history and signatures are removed, attachments are saved', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Agents can answer a notification by replying to the email', 'deskovi')]
  }, {
    id: 'pro-automation',
    icon: 'IconBolt',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Automation', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Rules that assign, prioritise and annotate tickets for you when something happens.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Assign to one agent, in turn, or to whoever has the fewest open tickets', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Practice mode shows what a rule would do before it changes anything', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Rules never email customers, refund or delete anything', 'deskovi')]
  }, {
    id: 'pro-tags',
    icon: 'IconQueue',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Tags', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Put your own labels on tickets and find them again.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Labels such as “vip” or “damaged-item”, shown in the ticket list', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Filter the list by tag, save it as a view, and let automation rules add tags', 'deskovi')]
  }, {
    id: 'pro-fields',
    icon: 'IconFileGeneric',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Custom fields', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Add your own details to tickets, such as the return reason or the carrier.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Text, number, dropdown, checkbox and date fields that only your team sees', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('They move with a merge and are deleted with the ticket', 'deskovi')]
  }, {
    id: 'pro-roles',
    icon: 'IconShield',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Roles & permissions', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Decide which role may refund, see reports, set up rules or manage mailboxes.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('A Support Manager role next to the Support Agent role', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('One table that shows what every role may do', 'deskovi')]
  }, {
    id: 'pro-sla',
    icon: 'IconClock',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Response times (SLA)', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('First-reply and resolution targets per priority, counted in your working hours.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Timers on every ticket and a “Needs attention” queue', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('The clock can pause while you wait for the customer', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('One-time warning and breach emails to your team', 'deskovi')]
  }, {
    id: 'pro-team',
    icon: 'IconTicket',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Team tools', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Work on tickets together without stepping on each other.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('A notice when a colleague has the same ticket open or is writing a reply', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('@mentions in internal notes, reply drafts, and handover with a note', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Star and watch tickets, log the time you spend, and work from the keyboard', 'deskovi')]
  }, {
    id: 'pro-orders',
    icon: 'IconCart',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Order tools', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Do more with the order without leaving the ticket.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Refund chosen items or an amount, change the status, cancel, add a note or fix the shipping address', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('A customer card with lifetime value, orders and earlier tickets', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Send a replacement order or a one-time coupon', 'deskovi')]
  }, {
    id: 'pro-import',
    icon: 'IconFileGeneric',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Import tickets', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Move your history from another helpdesk without emailing a single customer.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Bring in a CSV export from Help Scout, Zendesk, Freshdesk and others', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Check first, keep the original dates and tags, and never import the same ticket twice', 'deskovi')]
  }, {
    id: 'pro-connections',
    icon: 'IconLink',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Connections and API', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Tell the other tools you use what happens in your helpdesk.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Signed webhooks for Zapier, Make or your CRM, and messages to Slack, Discord, Teams or Telegram', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('A REST API with read and write keys, a customer lookup for your CRM, and a hook for your own code', 'deskovi')]
  }, {
    id: 'pro-selfservice',
    icon: 'IconBook',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Self-service', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Before a customer sends a ticket, the chat widget shows where their order is and pages of your store that may already answer the question.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Order status and tracking for the customer’s own order', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Suggested public pages, then “Did this answer your question?”', 'deskovi')]
  }, {
    id: 'pro-ai',
    icon: 'IconSparkle',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('AI assistant', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Order-aware reply drafts, summaries, translation and suggestions inside the ticket, with your own OpenAI or Anthropic key.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Customer details are masked before anything leaves your site', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Drafts only: nothing is sent or changed unless an agent does it', 'deskovi')]
  }, {
    id: 'pro-reports',
    icon: 'IconChart',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Reports and satisfaction', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('How fast you answer, what is waiting, who is busy and how customers feel, plus store views such as tickets per product.', 'deskovi'),
    bullets: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Optional one-click satisfaction survey when a ticket is resolved', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Weekly or monthly summary email and optional deletion of old tickets', 'deskovi')]
  }];
}

/***/ },

/***/ "./src/admin/screens/ActivityScreen.tsx"
/*!**********************************************!*\
  !*** ./src/admin/screens/ActivityScreen.tsx ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ActivityScreen: () => (/* binding */ ActivityScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _components_Skeleton__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/Skeleton */ "./src/admin/components/Skeleton.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);





function ActivityScreen() {
  const [data, setData] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [error, setError] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [loading, setLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchActivity)().then(payload => {
      setData(payload);
      setLoading(false);
    }).catch(err => {
      setError(err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Failed to load activity.', 'deskovi'));
      setLoading(false);
    });
  }, []);
  if (loading) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_Skeleton__WEBPACK_IMPORTED_MODULE_3__.SkeletonPanel, {});
  }
  if (error || !data) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "itsdesk-admin__error",
      children: error || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No activity data.', 'deskovi')
    });
  }
  const resultTone = result => {
    const r = result.toLowerCase();
    if (r === 'ok' || r === 'success') {
      return 'ok';
    }
    if (r === 'fail' || r === 'failed') {
      return 'danger';
    }
    return 'neutral';
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "itsdesk-admin__row",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Activity', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('A running log of ticket and account events on this site.', 'deskovi')
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("table", {
      className: "itsdesk-table",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("thead", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('When', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Type', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Event', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Result', 'deskovi')
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("tbody", {
        children: data.activity.map((row, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("td", {
            children: row.when
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("td", {
            className: "itsdesk-table__area",
            children: row.type
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("td", {
            children: row.event
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("td", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("span", {
              className: 'itsdesk-badge itsdesk-badge--' + resultTone(row.result),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
                className: "itsdesk-badge__dot"
              }), row.result]
            })
          })]
        }, index))
      })]
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/DiagnosticsScreen.tsx"
/*!*************************************************!*\
  !*** ./src/admin/screens/DiagnosticsScreen.tsx ***!
  \*************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DiagnosticsScreen: () => (/* binding */ DiagnosticsScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _components_MetricCard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/MetricCard */ "./src/admin/components/MetricCard.tsx");
/* harmony import */ var _components_Skeleton__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/Skeleton */ "./src/admin/components/Skeleton.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);






function DiagnosticsScreen({
  onToast
}) {
  const [data, setData] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [error, setError] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [loading, setLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const load = () => {
    setLoading(true);
    setError(null);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchDiagnostics)().then(report => {
      setData(report);
      setLoading(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Diagnostics refreshed.', 'deskovi'));
    }).catch(err => {
      setError(err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Failed to load diagnostics.', 'deskovi'));
      setLoading(false);
    });
  };
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchDiagnostics)().then(report => {
      setData(report);
      setLoading(false);
    }).catch(err => {
      setError(err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Failed to load diagnostics.', 'deskovi'));
      setLoading(false);
    });
    // Initial load should not toast.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const copyReport = () => {
    if (!data) {
      return;
    }
    void navigator.clipboard.writeText(JSON.stringify(data, null, 2)).then(() => onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Report copied to clipboard.', 'deskovi')), () => onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Could not copy report.', 'deskovi'), 'danger'));
  };
  if (loading && !data) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_Skeleton__WEBPACK_IMPORTED_MODULE_4__.SkeletonPanel, {});
  }
  if (error && !data) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "itsdesk-admin__error",
      children: error
    });
  }
  if (!data) {
    return null;
  }
  const statusTone = status => {
    if (status === 'pass' || status === 'ok') {
      return 'ok';
    }
    if (status === 'fail') {
      return 'danger';
    }
    return 'info';
  };
  const statusLabel = status => {
    if (status === 'pass') {
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pass', 'deskovi');
    }
    if (status === 'ok') {
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('OK', 'deskovi');
    }
    if (status === 'fail') {
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Fail', 'deskovi');
    }
    if (status === 'info') {
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Info', 'deskovi');
    }
    return status;
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "itsdesk-admin__row",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h2", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Diagnostics', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Support-safe environment snapshot. Share intentionally — never automatic full log upload.', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "itsdesk-admin__spacer"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--secondary",
        onClick: copyReport,
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Copy report', 'deskovi')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--primary",
        onClick: load,
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Run health check', 'deskovi')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "itsdesk-metrics",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_MetricCard__WEBPACK_IMPORTED_MODULE_3__.MetricCard, {
        label: "WordPress",
        value: data.wordpress
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_MetricCard__WEBPACK_IMPORTED_MODULE_3__.MetricCard, {
        label: "WooCommerce",
        value: data.woocommerce || '—'
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_MetricCard__WEBPACK_IMPORTED_MODULE_3__.MetricCard, {
        label: "PHP",
        value: data.php
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_MetricCard__WEBPACK_IMPORTED_MODULE_3__.MetricCard, {
        label: "Deskovi",
        value: data.plugin
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("table", {
      className: "itsdesk-table",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("thead", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Check', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Value', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Status', 'deskovi')
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("tbody", {
        children: [data.checks.map(check => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
            className: "itsdesk-table__area",
            children: check.name
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
            children: check.value
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
              className: 'itsdesk-badge itsdesk-badge--' + statusTone(check.status),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
                className: "itsdesk-badge__dot"
              }), statusLabel(check.status)]
            })
          })]
        }, check.name)), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
            className: "itsdesk-table__area",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Active theme', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
            children: data.theme
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("span", {
              className: "itsdesk-badge itsdesk-badge--info",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
                className: "itsdesk-badge__dot"
              }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Info', 'deskovi')]
            })
          })]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
      className: "itsdesk-admin__section",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Sanitized recent errors', 'deskovi')
    }), data.errors.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
      className: "itsdesk-admin__muted",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No diagnostic errors recorded.', 'deskovi')
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("table", {
      className: "itsdesk-table",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("thead", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Time', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Code', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Message', 'deskovi')
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("tbody", {
        children: data.errors.map((row, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
            children: row.time || '—'
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
            children: row.code || '—'
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("td", {
            children: row.message || '—'
          })]
        }, index))
      })]
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/DocsScreen.tsx"
/*!******************************************!*\
  !*** ./src/admin/screens/DocsScreen.tsx ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DocsScreen: () => (/* binding */ DocsScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_Icons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/Icons */ "./src/admin/components/Icons.tsx");
/* harmony import */ var _extensions__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../extensions */ "./src/admin/extensions.tsx");
/* harmony import */ var _proCatalog__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../proCatalog */ "./src/admin/proCatalog.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);






function openScreen(id) {
  window.location.hash = '#/' + id;
}
function freeFeatures() {
  const i = Icon => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(Icon, {
    size: 16
  });
  return [{
    id: 'tickets',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconTicket),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Support tickets', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Customers open tickets, logged in or as a verified guest. Every ticket has a conversation, a status (Open, Pending, Resolved, Closed) and optional attachments.', 'deskovi'),
    screen: 'tickets'
  }, {
    id: 'orders',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconCart),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Order-aware support', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Link a ticket to a WooCommerce order and see its items, total, shipping, status and timeline beside the conversation.', 'deskovi')
  }, {
    id: 'refunds',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconRefund),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Refunds from a ticket', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Issue a full or partial refund, or resend the order invoice email, without opening the order.', 'deskovi')
  }, {
    id: 'filters',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconQueue),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Filters and saved views', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Narrow the ticket list by status, priority, category, assignee or search, and save a combination as a view you can open with one click.', 'deskovi'),
    screen: 'tickets'
  }, {
    id: 'merge',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconLink),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Merge duplicate tickets', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('When a customer writes twice about the same thing, merge one ticket into the other: every message and file moves, and the conversation stays in one place.', 'deskovi'),
    screen: 'tickets'
  }, {
    id: 'priority',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconFlag),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Priority and assignment', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Mark tickets Low, Normal, High or Urgent, hand them to an agent, and filter by Unassigned or Assigned to me.', 'deskovi')
  }, {
    id: 'notes',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconQueue),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Internal notes', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Leave a note only your team can see. It is never shown to the customer and its attachments stay private too.', 'deskovi')
  }, {
    id: 'macros',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconQueue),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Canned replies', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save reusable answers with placeholders such as {customer_name} and {order_id}, and insert one with a click.', 'deskovi'),
    screen: 'macros'
  }, {
    id: 'help-center',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconBook),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help center', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Write help articles in the WordPress editor, group them by topic and publish a help page with a search box. Matching articles also appear while a customer writes a new ticket.', 'deskovi'),
    screen: 'help'
  }, {
    id: 'attachments',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconPaperclip),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Attachments', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Customers and agents can attach JPG, PNG, GIF, WebP, PDF and TXT files, up to 5 MB each. Files are served only to people who may see the ticket.', 'deskovi')
  }, {
    id: 'bulk',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconCheck),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Bulk actions and CSV export', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Change the status of, or delete, many tickets at once. Export the list you are looking at to a spreadsheet.', 'deskovi')
  }, {
    id: 'notifications',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconBell),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Email notifications', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Switch on or off the emails for a new ticket, a customer reply, an agent reply and an assignment. They are sent by WordPress itself.', 'deskovi'),
    screen: 'notifications'
  }, {
    id: 'widget',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconWidget),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Storefront chat widget', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('A small launcher on your store. It loads only after it is clicked and never on the cart or checkout. Visitors who are not logged in confirm with a code sent to their email.', 'deskovi'),
    screen: 'widget'
  }, {
    id: 'overview',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconOverview),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Overview', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('One screen with what is open, pending and unassigned, how long the oldest ticket has been waiting, new tickets per day and the latest tickets.', 'deskovi'),
    screen: 'overview'
  }, {
    id: 'privacy',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconShield),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Privacy by design', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Everything stays in your WordPress database. Choose what order details agents see, and use WordPress’s own export and erase tools for personal data.', 'deskovi'),
    screen: 'privacy'
  }, {
    id: 'diagnostics',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconPulse),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Diagnostics and activity log', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Health checks for your setup and a log of what Deskovi has done, so a problem is easy to explain and fix.', 'deskovi'),
    screen: 'diagnostics'
  }, {
    id: 'addons',
    icon: i(_components_Icons__WEBPACK_IMPORTED_MODULE_2__.IconLink),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Built for add-ons', 'deskovi'),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Other plugins can add screens, buttons and panels through a documented extension API, without changing Deskovi.', 'deskovi')
  }];
}
function freeDocs() {
  return [{
    id: 'find-deskovi',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Finding your way around', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open “Deskovi” in the WordPress admin menu. The menu on the left of the Deskovi screen is grouped: Work (Tickets, Canned Replies, Help center), Insights (Activity, and Reports with Pro), Automate (Pro), Channels (Widget, and Mailboxes with Pro) and Settings (Notifications, Data & Privacy, Diagnostics, Docs & Features). Overview is the first item.', 'deskovi')
  }, {
    id: 'overview',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Reading the Overview', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The four numbers at the top are the tickets that need you. Open and Pending count the tickets in those statuses. Unassigned counts the open and pending ones that have no agent, and turns amber when there are any. “Oldest waiting” is how long the longest-waiting ticket has been open. The bars show how many tickets arrived on each of the last 7 days (UTC).', 'deskovi')
  }, {
    id: 'how-customers-open-tickets',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('How customers open a ticket', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Customers use the chat widget on your store. If they are logged in they fill in a short form (subject, category, message, an optional order). If they are not, they enter their email and the order number and confirm with a one-time code sent to that email, so no account is needed.', 'deskovi')
  }, {
    id: 'reply-to-a-ticket',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Replying to a ticket', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open Deskovi → Tickets and click a ticket. The conversation is on the right.', 'deskovi'),
    steps: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Write your answer in the reply box. Insert a canned reply from the menu above it if you have one.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Tick “Internal note (not visible to customer)” for a message only your team should see.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Click “Send reply”. The customer is emailed if the “Agent reply” notification is on. When an agent replies to an open ticket it moves to Pending; when a customer replies to a resolved ticket it opens again.', 'deskovi')]
  }, {
    id: 'help-articles',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help articles and the help center', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help articles are answers to common questions that customers can read on your site at any time. They are ordinary WordPress content: anyone who can write posts can write them, and they are kept when Deskovi is removed.', 'deskovi'),
    steps: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open Deskovi → Help center and click “Create the help center page”, or choose a page of your own that holds the “Deskovi help center” block or the [deskovi_help] shortcode.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Click “Write an article”. Give it a title, write the answer and pick one or more topics in the sidebar. An excerpt, if you write one, is used as the summary in search results.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The help page lists every topic with its first five articles, then the articles without a topic, each list in alphabetical order.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Customers can search titles and text. Put the “Deskovi help search” block anywhere else on your site, for example on the shop or contact page; its results open on the help page.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('While a customer writes a new ticket, up to three articles that match the subject (or the start of the message) appear under it and open in a new tab, so the form is not lost. Switch this off under Widget → Help articles.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Each article shows a way back to its topic, up to three related articles and a “Contact support” link, which leads to the Support tab in My Account unless you enter another address.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Articles live at /help-center/article-name/. A developer can change that with the itsdesk_help_article_base filter (then save Settings → Permalinks once).', 'deskovi')]
  }, {
    id: 'filters-views',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Filters and saved views', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Above the ticket list, choose a status (including “Open or pending”, which is what still needs work), a priority and a category, use the Unassigned and Assigned to me buttons, or search by subject, name or email. They combine, and the list, the count and Export CSV all follow them.', 'deskovi'),
    steps: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Set the filters you use often, for example status “Open or pending” and priority “Urgent”.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Click “Save this view”, give it a name and press Enter. It appears as a button above the list.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Click a view to apply it again. The × on a view deletes it. Views belong to you: other agents never see or change them, and each agent can keep up to 20.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add-ons can add their own filters beside the built-in ones (Deskovi Pro adds a tag filter).', 'deskovi')]
  }, {
    id: 'merge-tickets',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Merging duplicate tickets', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open the ticket that should go away, click “Merge into another ticket…” under the status buttons, find the ticket it belongs to (the customer’s other tickets are listed first, or search by subject, name or email) and click “Merge into this”. Deskovi asks you to confirm because it cannot be undone.', 'deskovi'),
    steps: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All messages (including internal notes) and attachments move to the ticket you chose, in the order they were written. The merged ticket is deleted.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The ticket that stays keeps its customer and subject. It takes the higher priority, gets the merged ticket’s agent if it had none, and is opened again if it was resolved or closed while the merged ticket was still active.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('An internal note on it records which ticket was merged, when and by whom. Nobody is emailed.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Merging tickets of two different customers is allowed, so check the email address before you confirm.', 'deskovi')]
  }, {
    id: 'status-priority',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Status and priority', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Use the four buttons under the ticket to set Open, Pending, Resolved or Closed. Pending means you are waiting for the customer. Use the Priority menu (Low, Normal, High, Urgent) to show what needs attention first. Both are saved at once.', 'deskovi')
  }, {
    id: 'assign-tickets',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Assigning tickets', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pick an agent in “Assigned to”, or leave it on Unassigned for anyone to take. Above the ticket list, “Unassigned” and “Assigned to me” filter the list. The assigned agent is the one emailed about customer replies. Agents are people who may manage Deskovi (administrators and shop managers by default).', 'deskovi')
  }, {
    id: 'link-order',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Linking a ticket to an order', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('If the customer chose an order it is linked already. Otherwise type a WooCommerce order number into “Order ID” and click “Link order”. The ticket then shows the order’s items, total, payment and shipping method and timeline. Billing address and phone only appear if you allowed them under Data & Privacy.', 'deskovi')
  }, {
    id: 'refunds',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Issuing a refund or resending an invoice', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('You need the permission to edit WooCommerce orders. In the linked order card:', 'deskovi'),
    steps: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Leave the amount empty to refund what is left of the order, or type a smaller amount for a partial refund.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add a short reason if you like; it is saved with the refund.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Click “Issue refund”. If the payment gateway can refund, the money is returned there; if not, the refund is recorded in WooCommerce and you return the money yourself. A note in the ticket says which happened.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('To send the customer their order email again instead, click “Resend invoice”. No money moves.', 'deskovi')]
  }, {
    id: 'attachments',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Attachments', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Click “Attach” under the reply box. Allowed files: JPG, PNG, GIF, WebP, PDF and TXT, up to 5 MB each. Files are checked on upload and are downloadable only by the customer who owns the ticket and by agents. Attachments on internal notes are never visible to the customer.', 'deskovi')
  }, {
    id: 'canned-replies',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Canned replies', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Answers you give again and again.', 'deskovi'),
    steps: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Go to Deskovi → Canned Replies and click “Add canned reply”.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Write a title and the message. Placeholders such as {customer_name} and {order_id} are filled in for the ticket you use it on.', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('In a ticket, choose it from “Insert canned reply”. It is added to your draft, so you can still edit it before sending.', 'deskovi')]
  }, {
    id: 'bulk-export',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Bulk actions and CSV export', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Tick the box beside several tickets to change their status or delete them together; deleting also removes their messages and files and cannot be undone. To export, search or filter the list, then click “Export CSV”: the file contains exactly the tickets you are looking at.', 'deskovi')
  }, {
    id: 'notifications',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Email notifications', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deskovi → Notifications has four switches: a new ticket (emailed to every agent), a customer reply (to the assigned agent, or all agents if nobody is assigned), an agent reply (to the customer) and an assignment (to the agent). Emails are sent by WordPress, so they need a working mail setup on your server; a mail plugin with SMTP makes delivery more reliable.', 'deskovi')
  }, {
    id: 'widget-setup',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Setting up the chat widget', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deskovi → Widget. Turn on “Enable support widget”, choose the corner (placement), a light or dark theme, and an optional text for the button; leave the text empty for an icon only. The widget does not load on the cart or checkout, and when it is off nothing at all is added to your store. It uses your store’s own font.', 'deskovi')
  }, {
    id: 'privacy-data',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Privacy and your data', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Tickets, messages and attachments live in your own WordPress database; Deskovi sends nothing to an outside service. Under Data & Privacy you choose whether agents may see the billing address and phone number, whether to share diagnostics (only with your consent), the historical import window (off by default) and how long synced order context is kept. Deskovi adds a privacy-policy suggestion and works with Tools → Export / Erase Personal Data: an erase request deletes that customer’s tickets, messages and files.', 'deskovi')
  }, {
    id: 'diagnostics-activity',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Diagnostics and the activity log', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Diagnostics lists the versions of WordPress, WooCommerce and PHP and runs checks on your setup; copy its report when you ask for help. Activity is a short log of what Deskovi did (replies, assignments, refunds, errors). Use these two before contacting support.', 'deskovi')
  }, {
    id: 'permissions',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Who can use Deskovi', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Administrators and shop managers get the “manage_itsdesk” permission when the plugin is activated, and they can use every Deskovi screen. Refunds also need the WooCommerce permission to edit orders. To give another role access, add the manage_itsdesk capability to it with a role editor plugin. Customers never see the admin screens.', 'deskovi')
  }, {
    id: 'addons',
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('For developers: add-ons', 'deskovi'),
    intro: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add-on plugins can hook into tickets, notifications, refunds and the widget, and can add screens, panels and bulk actions to this admin app. The contract is documented in contracts/extensions-v1.md in the plugin, and it is what Deskovi Pro is built on.', 'deskovi')
  }];
}
function toCard(feature) {
  return {
    id: feature.id,
    icon: feature.icon,
    title: feature.title,
    description: feature.description,
    screen: feature.screen
  };
}
function DocsScreen() {
  (0,_extensions__WEBPACK_IMPORTED_MODULE_3__.useExtensions)();
  const [tab, setTab] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('features');
  const registeredFeatures = (0,_extensions__WEBPACK_IMPORTED_MODULE_3__.getDocsFeatures)();
  const registeredSections = (0,_extensions__WEBPACK_IMPORTED_MODULE_3__.getDocsSections)();
  const proFeatures = registeredFeatures.filter(f => f.plan === 'pro');
  const proSections = registeredSections.filter(s => s.plan === 'pro');
  const proActive = proFeatures.length > 0 || proSections.length > 0;
  const free = [...freeFeatures(), ...registeredFeatures.filter(f => f.plan !== 'pro').map(toCard)];
  const proCards = proActive ? proFeatures.map(toCard) : (0,_proCatalog__WEBPACK_IMPORTED_MODULE_4__.getProCatalog)().map(item => {
    const Icon = _components_Icons__WEBPACK_IMPORTED_MODULE_2__[item.icon];
    return {
      id: item.id,
      icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(Icon, {
        size: 16
      }),
      title: item.title,
      description: item.description,
      locked: true
    };
  });
  const freeDocsList = [...freeDocs(), ...registeredSections.filter(s => s.plan !== 'pro')];
  const renderCard = (card, pro) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: 'itsdesk-feature' + (card.locked ? ' is-locked' : ''),
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "itsdesk-feature__icon",
      children: card.icon
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("strong", {
      children: [card.title, pro && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("span", {
        className: "itsdesk-pro-tag",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pro', 'deskovi')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
      children: card.description
    }), card.screen && !card.locked && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("button", {
      type: "button",
      className: "itsdesk-link",
      onClick: () => openScreen(card.screen),
      children: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open', 'deskovi'), " \u2192"]
    })]
  }, card.id);
  const renderSection = section => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "itsdesk-card",
    id: `itsdesk-doc-${section.id}`,
    style: {
      marginTop: 14
    },
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "itsdesk-card__head",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
        className: "itsdesk-card__title",
        children: section.title
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
      children: section.intro
    }), section.steps && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("ol", {
      style: {
        margin: '8px 0 0',
        paddingLeft: 18
      },
      children: section.steps.map((step, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("li", {
        style: {
          marginBottom: 6
        },
        children: step
      }, index))
    })]
  }, section.id);
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h2", {
        className: "itsdesk-page-title",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Docs & Features', 'deskovi')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
        className: "itsdesk-admin__muted",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('What Deskovi can do and how to set it up. Everything is stored in your own WordPress database; there is no outside account.', 'deskovi')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "itsdesk-tabs",
      role: "tablist",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: 'itsdesk-tab' + (tab === 'features' ? ' is-active' : ''),
        role: "tab",
        "aria-selected": tab === 'features',
        onClick: () => setTab('features'),
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Features', 'deskovi')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: 'itsdesk-tab' + (tab === 'documentation' ? ' is-active' : ''),
        role: "tab",
        "aria-selected": tab === 'documentation',
        onClick: () => setTab('documentation'),
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Documentation', 'deskovi')
      })]
    }), tab === 'features' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.Fragment, {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
        className: "itsdesk-admin__section",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deskovi', 'deskovi')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "itsdesk-features",
        children: free.map(card => renderCard(card, false))
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
        className: "itsdesk-admin__section",
        children: proActive ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deskovi Pro', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Available with Deskovi Pro', 'deskovi')
      }), !proActive && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("p", {
        className: "itsdesk-admin__muted",
        children: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deskovi Pro is a separate add-on. These features turn on when it is installed; they are not part of the free plugin.', 'deskovi'), ' ', /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("button", {
          type: "button",
          className: "itsdesk-link",
          onClick: () => openScreen('pro'),
          children: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('See what Pro adds', 'deskovi'), " \u2192"]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "itsdesk-features",
        children: proCards.map(card => renderCard(card, true))
      })]
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "itsdesk-card",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
          className: "itsdesk-card__head",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('On this page', 'deskovi')
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("ul", {
          style: {
            margin: '8px 0',
            paddingLeft: 18,
            columns: 2
          },
          children: [...freeDocsList, ...proSections].map(section => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("li", {
            style: {
              marginBottom: 6
            },
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("a", {
              href: `#itsdesk-doc-${section.id}`,
              onClick: e => {
                e.preventDefault();
                document.getElementById(`itsdesk-doc-${section.id}`)?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
                });
              },
              children: section.title
            })
          }, section.id))
        })]
      }), freeDocsList.map(renderSection), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
        className: "itsdesk-admin__section",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deskovi Pro', 'deskovi')
      }), proActive ? proSections.map(renderSection) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "itsdesk-card",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The guides for Deskovi Pro (connecting Gmail or Microsoft 365, automation rules, response times, the AI assistant, reports and more) appear here once the add-on is installed. The features it adds are listed under Features.', 'deskovi')
        })
      })]
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/HelpScreen.tsx"
/*!******************************************!*\
  !*** ./src/admin/screens/HelpScreen.tsx ***!
  \******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HelpScreen: () => (/* binding */ HelpScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _components_Skeleton__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/Skeleton */ "./src/admin/components/Skeleton.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);





function HelpScreen({
  onToast
}) {
  const [data, setData] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [pageId, setPageId] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [contact, setContact] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [busy, setBusy] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const apply = next => {
    setData(next);
    setPageId(next.settings.page_id);
    setContact(next.settings.contact_url);
  };
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchHelp)().then(apply).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!data) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_Skeleton__WEBPACK_IMPORTED_MODULE_3__.SkeletonPanel, {});
  }
  const save = () => {
    setBusy('save');
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveHelp)({
      page_id: pageId,
      contact_url: contact.trim()
    }).then(next => {
      apply(next);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help center settings saved.', 'deskovi'));
    }).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger')).finally(() => setBusy(null));
  };
  const create = () => {
    setBusy('create');
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.createHelpPage)().then(next => {
      apply(next);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The help center page was created and published.', 'deskovi'));
    }).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger')).finally(() => setBusy(null));
  };
  const {
    counts,
    page,
    links
  } = data;
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "itsdesk-admin__row",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help center', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Write answers to common questions once, so customers can find them before they open a ticket. Articles are written in the usual WordPress editor and grouped by topic.', 'deskovi')
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "itsdesk-card",
      style: {
        marginTop: 16
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "itsdesk-card__head",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Articles', 'deskovi')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("p", {
        children: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: number of published help articles */
        (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__._n)('%d published article', '%d published articles', counts.published, 'deskovi'), counts.published), counts.drafts > 0 && ' · ' + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: number of draft help articles */
        (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__._n)('%d draft', '%d drafts', counts.drafts, 'deskovi'), counts.drafts), ' · ' + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: number of help topics */
        (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__._n)('%d topic', '%d topics', counts.topics, 'deskovi'), counts.topics)]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "itsdesk-admin__actions",
        style: {
          justifyContent: 'flex-start',
          marginTop: 8
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("a", {
          className: "itsdesk-btn itsdesk-btn--primary",
          href: links.new_article,
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Write an article', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("a", {
          className: "itsdesk-btn itsdesk-btn--secondary",
          href: links.articles,
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All articles', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("a", {
          className: "itsdesk-btn itsdesk-btn--ghost",
          href: links.topics,
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Topics', 'deskovi')
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "itsdesk-card",
      style: {
        marginTop: 16
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "itsdesk-card__head",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help center page', 'deskovi')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
        className: "itsdesk-admin__muted",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The public page that lists your articles by topic, with a search box. Any page with the “Deskovi help center” block or the [deskovi_help] shortcode works; the “Deskovi help search” block sends its searches here.', 'deskovi')
      }), page && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("p", {
        children: [page.status === 'publish' ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("a", {
          href: page.url,
          target: "_blank",
          rel: "noreferrer",
          children: page.title || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('(no title)', 'deskovi')
        }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          children: page.title || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('(no title)', 'deskovi')
        }), ' · ', /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("a", {
          href: page.edit_url,
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Edit page', 'deskovi')
        }), page.status !== 'publish' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "itsdesk-admin__muted",
          children: ' · ' + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Not published yet, so customers cannot see it.', 'deskovi')
        }), !page.has_block && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          className: "itsdesk-admin__muted",
          children: ' · ' + (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('This page does not show the help center yet: add the “Deskovi help center” block to it.', 'deskovi')
        })]
      }), !page && data.can_publish_pages && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "itsdesk-admin__actions",
        style: {
          justifyContent: 'flex-start'
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--primary",
          disabled: busy !== null,
          onClick: create,
          children: busy === 'create' ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Creating…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Create the help center page', 'deskovi')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "itsdesk-field",
        style: {
          marginTop: 14
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("label", {
          htmlFor: "itsdesk-help-page",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Or choose a page', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("select", {
          id: "itsdesk-help-page",
          className: "itsdesk-select",
          value: pageId,
          onChange: e => setPageId(Number(e.target.value)),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
            value: 0,
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('— None —', 'deskovi')
          }), data.pages.map(p => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
            value: p.id,
            children: p.title || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: page id */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Page #%d', 'deskovi'), p.id)
          }, p.id))]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "itsdesk-field",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("label", {
          htmlFor: "itsdesk-help-contact",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('“Contact support” link', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("input", {
          id: "itsdesk-help-contact",
          type: "url",
          className: "itsdesk-input",
          value: contact,
          placeholder: data.contact_default || 'https://example.com/contact/',
          onChange: e => setContact(e.target.value)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: data.contact_default ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Shown under the help center and every article. Leave empty to use the Support tab in My Account.', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Shown under the help center and every article. Leave empty to hide it.', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "itsdesk-admin__actions",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--primary",
          disabled: busy !== null,
          onClick: save,
          children: busy === 'save' ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saving…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save', 'deskovi')
        })
      })]
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/MacrosScreen.tsx"
/*!********************************************!*\
  !*** ./src/admin/screens/MacrosScreen.tsx ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MacrosScreen: () => (/* binding */ MacrosScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _components_Skeleton__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/Skeleton */ "./src/admin/components/Skeleton.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);





function truncate(value, max) {
  if (value.length <= max) {
    return value;
  }
  return value.slice(0, max).trimEnd() + '…';
}
function MacrosScreen({
  onToast
}) {
  const [replies, setReplies] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [loading, setLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const [showForm, setShowForm] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [editingId, setEditingId] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [formTitle, setFormTitle] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [formBody, setFormBody] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [saving, setSaving] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [deletingId, setDeletingId] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchMacros)().then(data => {
      setReplies(data);
      setLoading(false);
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setLoading(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const openCreateForm = () => {
    setEditingId(null);
    setFormTitle('');
    setFormBody('');
    setShowForm(true);
  };
  const openEditForm = reply => {
    setEditingId(reply.id);
    setFormTitle(reply.title);
    setFormBody(reply.body);
    setShowForm(true);
  };
  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
  };
  const onSave = () => {
    setSaving(true);
    const data = {
      title: formTitle,
      body: formBody
    };
    const request = editingId ? (0,_api__WEBPACK_IMPORTED_MODULE_2__.updateMacro)(editingId, data) : (0,_api__WEBPACK_IMPORTED_MODULE_2__.createMacro)(data);
    request.then(saved => {
      setReplies(current => {
        const list = current || [];
        if (editingId) {
          return list.map(r => r.id === saved.id ? saved : r);
        }
        return [...list, saved];
      });
      setSaving(false);
      setShowForm(false);
      setEditingId(null);
      onToast(editingId ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Canned reply updated.', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Canned reply created.', 'deskovi'));
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setSaving(false);
    });
  };
  const onDelete = reply => {
    // eslint-disable-next-line no-alert
    if (!window.confirm((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Delete this canned reply?', 'deskovi'))) {
      return;
    }
    setDeletingId(reply.id);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.deleteMacro)(reply.id).then(() => {
      setReplies(current => (current || []).filter(r => r.id !== reply.id));
      setDeletingId(null);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Canned reply deleted.', 'deskovi'));
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setDeletingId(null);
    });
  };
  if (loading || !replies) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_Skeleton__WEBPACK_IMPORTED_MODULE_3__.SkeletonPanel, {});
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "itsdesk-admin__row",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Canned Replies', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Reusable reply templates agents can insert into the ticket reply composer with one click.', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "itsdesk-admin__spacer"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--primary",
        onClick: openCreateForm,
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Add canned reply', 'deskovi')
      })]
    }), showForm && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "itsdesk-card",
      style: {
        marginTop: 16
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "itsdesk-card__head",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h3", {
          children: editingId ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Edit canned reply', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('New canned reply', 'deskovi')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "itsdesk-field",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("label", {
          htmlFor: "itsdesk-macro-title",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Title', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("input", {
          id: "itsdesk-macro-title",
          className: "itsdesk-input",
          maxLength: 80,
          value: formTitle,
          onChange: e => setFormTitle(e.target.value)
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "itsdesk-field",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("label", {
          htmlFor: "itsdesk-macro-body",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Body', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("textarea", {
          id: "itsdesk-macro-body",
          className: "itsdesk-textarea",
          rows: 5,
          maxLength: 2000,
          value: formBody,
          onChange: e => setFormBody(e.target.value)
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Available placeholders: {customer_name}, {customer_email}, {order_id}, {agent_name}', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "itsdesk-admin__actions",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--primary",
          disabled: saving || !formTitle || !formBody,
          onClick: onSave,
          children: saving ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saving…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--secondary",
          disabled: saving,
          onClick: closeForm,
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Cancel', 'deskovi')
        })]
      })]
    }), replies.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      className: "itsdesk-admin__muted",
      style: {
        marginTop: 16
      },
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No canned replies yet.', 'deskovi')
    }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("table", {
      className: "itsdesk-table",
      style: {
        marginTop: 16
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("thead", {
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Title', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Preview', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("th", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Actions', 'deskovi')
          })]
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("tbody", {
        children: replies.map(reply => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("tr", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("td", {
            className: "itsdesk-table__area",
            children: reply.title
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("td", {
            children: truncate(reply.body, 80)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("td", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
              className: "itsdesk-admin__actions",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
                type: "button",
                className: "itsdesk-btn itsdesk-btn--secondary",
                onClick: () => openEditForm(reply),
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Edit', 'deskovi')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
                type: "button",
                className: "itsdesk-btn itsdesk-btn--danger",
                disabled: deletingId === reply.id,
                onClick: () => onDelete(reply),
                children: deletingId === reply.id ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deleting…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Delete', 'deskovi')
              })]
            })
          })]
        }, reply.id))
      })]
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/NotificationsScreen.tsx"
/*!***************************************************!*\
  !*** ./src/admin/screens/NotificationsScreen.tsx ***!
  \***************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NotificationsScreen: () => (/* binding */ NotificationsScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _components_Skeleton__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/Skeleton */ "./src/admin/components/Skeleton.tsx");
/* harmony import */ var _components_Toggle__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/Toggle */ "./src/admin/components/Toggle.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__);






function NotificationsScreen({
  onToast
}) {
  const [settings, setSettings] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [loading, setLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const [saving, setSaving] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchNotificationSettings)().then(data => {
      setSettings(data);
      setLoading(false);
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setLoading(false);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const onSave = () => {
    if (!settings) {
      return;
    }
    setSaving(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveNotificationSettings)(settings).then(saved => {
      setSettings(saved);
      setSaving(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Notification settings saved.', 'deskovi'));
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setSaving(false);
    });
  };
  if (loading || !settings) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_Skeleton__WEBPACK_IMPORTED_MODULE_3__.SkeletonPanel, {});
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "itsdesk-admin__row",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h2", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Notifications', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Local email notifications only — sent via wp_mail(), nothing leaves your site.', 'deskovi')
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
      className: "itsdesk-card",
      style: {
        marginTop: 16
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
        className: "itsdesk-card__head",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Ticket event emails', 'deskovi')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_4__.Toggle, {
        id: "itsdesk-notif-agent-new-ticket",
        checked: settings.agent_new_ticket,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('New ticket', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Email every support agent when a customer opens a new ticket.', 'deskovi'),
        onChange: agent_new_ticket => setSettings({
          ...settings,
          agent_new_ticket
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_4__.Toggle, {
        id: "itsdesk-notif-agent-new-reply",
        checked: settings.agent_new_reply,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Customer reply', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Email the assigned agent (or all agents, if unassigned) when a customer replies.', 'deskovi'),
        onChange: agent_new_reply => setSettings({
          ...settings,
          agent_new_reply
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_4__.Toggle, {
        id: "itsdesk-notif-customer-reply",
        checked: settings.customer_reply,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Agent reply', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Email the customer when an agent replies to their ticket.', 'deskovi'),
        onChange: customer_reply => setSettings({
          ...settings,
          customer_reply
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_4__.Toggle, {
        id: "itsdesk-notif-agent-assigned",
        checked: settings.agent_assigned,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Ticket assigned', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Email an agent when a ticket is assigned to them.', 'deskovi'),
        onChange: agent_assigned => setSettings({
          ...settings,
          agent_assigned
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)("div", {
        className: "itsdesk-field",
        style: {
          marginTop: 14
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("label", {
          htmlFor: "itsdesk-notif-team-email",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Also send agent alerts to', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("input", {
          id: "itsdesk-notif-team-email",
          type: "email",
          className: "itsdesk-input",
          placeholder: "support@example.com",
          value: settings.team_email || '',
          onChange: e => setSettings({
            ...settings,
            team_email: e.target.value
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Optional. A shared inbox that gets new ticket and reply emails along with the agents. Leave empty for none.', 'deskovi')
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("div", {
      className: "itsdesk-admin__actions",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--primary",
        disabled: saving,
        onClick: onSave,
        children: saving ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saving…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save notification settings', 'deskovi')
      })
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/OverviewScreen.tsx"
/*!**********************************************!*\
  !*** ./src/admin/screens/OverviewScreen.tsx ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OverviewScreen: () => (/* binding */ OverviewScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _extensions__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../extensions */ "./src/admin/extensions.tsx");
/* harmony import */ var _components_MetricCard__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/MetricCard */ "./src/admin/components/MetricCard.tsx");
/* harmony import */ var _components_SetupCard__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/SetupCard */ "./src/admin/components/SetupCard.tsx");
/* harmony import */ var _components_Icons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/Icons */ "./src/admin/components/Icons.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);








function age(seconds) {
  const minutes = Math.floor(seconds / 60);
  if (minutes < 1) {
    return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('just now', 'deskovi');
  }
  if (minutes < 60) {
    return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: minutes */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__._n)('%d minute', '%d minutes', minutes, 'deskovi'), minutes);
  }
  const hours = Math.floor(minutes / 60);
  if (hours < 48) {
    return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: hours */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__._n)('%d hour', '%d hours', hours, 'deskovi'), hours);
  }
  const days = Math.floor(hours / 24);
  return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: days */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__._n)('%d day', '%d days', days, 'deskovi'), days);
}
function statusTone(status) {
  if (status === 'open') {
    return 'warn';
  }
  if (status === 'pending') {
    return 'info';
  }
  return status === 'resolved' || status === 'closed' ? 'ok' : 'neutral';
}
function statusLabel(status) {
  switch (status) {
    case 'open':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open', 'deskovi');
    case 'pending':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pending', 'deskovi');
    case 'resolved':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Resolved', 'deskovi');
    case 'closed':
      return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Closed', 'deskovi');
    default:
      return status;
  }
}

/** Tickets per day for the last 7 days. */
function WeekChart({
  days
}) {
  const max = Math.max(1, ...days.map(d => d.count));
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
    className: "itsdesk-week",
    role: "img",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('New tickets per day, last 7 days', 'deskovi'),
    children: days.map(day => {
      const label = new Date(day.date + 'T12:00:00Z').toLocaleDateString(undefined, {
        weekday: 'short',
        timeZone: 'UTC'
      });
      return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        className: "itsdesk-week__col",
        title: `${day.date}: ${day.count}`,
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          className: "itsdesk-week__n",
          children: day.count
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          className: "itsdesk-week__bar",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("i", {
            style: {
              height: `${Math.max(day.count > 0 ? 6 : 2, day.count / max * 100)}%`
            }
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
          className: "itsdesk-week__d",
          children: label
        })]
      }, day.date);
    })
  });
}
function OverviewScreen({
  data,
  onNavigate,
  onRefresh
}) {
  const {
    widget,
    privacy,
    desk
  } = data;
  const [recent, setRecent] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    let live = true;
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchTickets)({
      per_page: 6
    }).then(res => live && setRecent(res.tickets)).catch(() => live && setRecent([]));
    return () => {
      live = false;
    };
  }, [data]);
  const waiting = desk ? desk.open + desk.pending : 0;
  const setupPending = data.setup?.state === 'pending';
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "itsdesk-admin__row",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h2", {
          className: "itsdesk-page-title",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Overview', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('What needs you today.', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "itsdesk-admin__spacer"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--ghost",
        onClick: onRefresh,
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Refresh', 'deskovi')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--primary",
        onClick: () => onNavigate('tickets'),
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open tickets', 'deskovi')
      })]
    }), setupPending && data.setup && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_SetupCard__WEBPACK_IMPORTED_MODULE_5__.SetupCard, {
      info: data.setup,
      widget: widget,
      onClose: onRefresh
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_extensions__WEBPACK_IMPORTED_MODULE_3__.Slot, {
      name: "overview.top",
      context: {
        navigate: onNavigate
      }
    }), !widget.enabled && !setupPending && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "itsdesk-callout",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Customers cannot reach you yet', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('The chat widget is off. Turn it on so customers can write to you from your store.', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--secondary",
        onClick: () => onNavigate('widget'),
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Set up the widget', 'deskovi')
      })]
    }), desk && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "itsdesk-metrics",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_MetricCard__WEBPACK_IMPORTED_MODULE_4__.MetricCard, {
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open', 'deskovi'),
        value: desk.open,
        hint: desk.oldest_waiting !== null ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: how long */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('oldest waiting %s', 'deskovi'), age(desk.oldest_waiting)) : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('nothing waiting', 'deskovi'),
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_6__.IconTicket, {}),
        onClick: () => onNavigate('tickets')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_MetricCard__WEBPACK_IMPORTED_MODULE_4__.MetricCard, {
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pending', 'deskovi'),
        value: desk.pending,
        hint: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('waiting for the customer', 'deskovi'),
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_6__.IconPulse, {}),
        onClick: () => onNavigate('tickets')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_MetricCard__WEBPACK_IMPORTED_MODULE_4__.MetricCard, {
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Unassigned', 'deskovi'),
        value: desk.unassigned,
        hint: desk.unassigned > 0 ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('nobody owns these yet', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('everything has an owner', 'deskovi'),
        tone: desk.unassigned > 0 ? 'warn' : 'default',
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_6__.IconShield, {}),
        onClick: () => onNavigate('tickets')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_MetricCard__WEBPACK_IMPORTED_MODULE_4__.MetricCard, {
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('New, last 7 days', 'deskovi'),
        value: desk.new_7d,
        hint: waiting > 0 ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: tickets */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__._n)('%d ticket waiting now', '%d tickets waiting now', waiting, 'deskovi'), waiting) : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('all caught up', 'deskovi'),
        icon: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_6__.IconWidget, {})
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "itsdesk-two",
      children: [desk && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
        className: "itsdesk-box",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('New tickets, last 7 days', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(WeekChart, {
          days: desk.days
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
        className: "itsdesk-box",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "itsdesk-box__head",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Latest tickets', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: "itsdesk-link",
            onClick: () => onNavigate('tickets'),
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('View all', 'deskovi')
          })]
        }), recent === null && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loading…', 'deskovi')
        }), recent !== null && recent.length === 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No tickets yet. They show up here as soon as a customer writes in.', 'deskovi')
        }), recent !== null && recent.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ul", {
          className: "itsdesk-list",
          children: recent.map(t => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("li", {
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
              type: "button",
              onClick: () => onNavigate('tickets'),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
                className: "itsdesk-list__main",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
                  children: t.subject
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                  children: t.customer_name || t.customer_email
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
                className: `itsdesk-badge itsdesk-badge--${statusTone(t.status)}`,
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                  className: "itsdesk-badge__dot"
                }), statusLabel(t.status)]
              })]
            })
          }, t.id))
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
      className: "itsdesk-box",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Setup and status', 'deskovi')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("ul", {
        className: "itsdesk-status-list",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            className: "itsdesk-status-list__icon",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_6__.IconWidget, {
              size: 16
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
            className: "itsdesk-status-list__text",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Support widget', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              children: widget.enabled ? `${widget.placement} · ${widget.theme}` : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Off: customers cannot start a ticket from your store.', 'deskovi')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
            className: `itsdesk-badge itsdesk-badge--${widget.enabled ? 'ok' : 'warn'}`,
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              className: "itsdesk-badge__dot"
            }), widget.enabled ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('On', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Off', 'deskovi')]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: "itsdesk-link",
            onClick: () => onNavigate('widget'),
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Edit', 'deskovi')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            className: "itsdesk-status-list__icon",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_6__.IconShield, {
              size: 16
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
            className: "itsdesk-status-list__text",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Privacy', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: days */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Tickets are kept for %d days.', 'deskovi'), privacy.retention_days)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
            className: "itsdesk-badge itsdesk-badge--ok",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              className: "itsdesk-badge__dot"
            }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Set', 'deskovi')]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: "itsdesk-link",
            onClick: () => onNavigate('privacy'),
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Edit', 'deskovi')
          })]
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            className: "itsdesk-status-list__icon",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_6__.IconCart, {
              size: 16
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
            className: "itsdesk-status-list__text",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Order storage', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Works with WooCommerce high-performance order storage.', 'deskovi')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
            className: "itsdesk-badge itsdesk-badge--ok",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              className: "itsdesk-badge__dot"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_6__.IconCheck, {
              size: 12
            }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Compatible', 'deskovi')]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: "itsdesk-link",
            onClick: () => onNavigate('diagnostics'),
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Diagnostics', 'deskovi')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
        className: "itsdesk-admin__muted",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Everything is stored in your own WordPress database. No outside account is needed.', 'deskovi')
      })]
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/PrivacyScreen.tsx"
/*!*********************************************!*\
  !*** ./src/admin/screens/PrivacyScreen.tsx ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PrivacyScreen: () => (/* binding */ PrivacyScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _components_Toggle__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/Toggle */ "./src/admin/components/Toggle.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);





function PrivacyScreen({
  initial,
  onSaved,
  onError
}) {
  const [settings, setSettings] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(initial);
  const [saving, setSaving] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const onSave = () => {
    setSaving(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.savePrivacy)(settings).then(saved => {
      onSaved(saved);
      setSettings(saved);
      setSaving(false);
    }).catch(err => {
      onError(err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save failed.', 'deskovi'));
      setSaving(false);
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "itsdesk-admin__row",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h2", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Data & Privacy', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Data minimization by default — sync only what agents need. Historical import stays off unless you opt in.', 'deskovi')
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "itsdesk-card",
      style: {
        marginTop: 16
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        className: "itsdesk-card__head",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Customer fields', 'deskovi')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_3__.Toggle, {
        id: "itsdesk-privacy-billing",
        checked: settings.sync_billing_address,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Allow billing address sync', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Useful for shipping disputes. Off by default.', 'deskovi'),
        onChange: sync_billing_address => setSettings({
          ...settings,
          sync_billing_address
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_3__.Toggle, {
        id: "itsdesk-privacy-phone",
        checked: settings.sync_phone,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Allow phone number sync', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Only when agents need to call the customer.', 'deskovi'),
        onChange: sync_phone => setSettings({
          ...settings,
          sync_phone
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_3__.Toggle, {
        id: "itsdesk-privacy-diag",
        checked: settings.diagnostics_consent,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Share diagnostics with consent', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Sanitized environment data only — never automatic full log upload.', 'deskovi'),
        onChange: diagnostics_consent => setSettings({
          ...settings,
          diagnostics_consent
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "itsdesk-grid-2",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "itsdesk-card",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Historical import', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "itsdesk-field",
          style: {
            marginTop: 10
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("label", {
            htmlFor: "itsdesk-privacy-import",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Import window', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("select", {
            id: "itsdesk-privacy-import",
            className: "itsdesk-select",
            value: settings.historical_import,
            onChange: e => setSettings({
              ...settings,
              historical_import: e.target.value
            }),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
              value: "off",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Off (recommended)', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
              value: "30",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Last 30 days', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
              value: "60",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Last 60 days', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
              value: "90",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Last 90 days', 'deskovi')
            })]
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        className: "itsdesk-card",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Retention', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          className: "itsdesk-field",
          style: {
            marginTop: 10
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("label", {
            htmlFor: "itsdesk-privacy-retention",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Synced context retention (days)', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("select", {
            id: "itsdesk-privacy-retention",
            className: "itsdesk-select",
            value: String(settings.retention_days),
            onChange: e => setSettings({
              ...settings,
              retention_days: parseInt(e.target.value, 10)
            }),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
              value: "30",
              children: "30"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
              value: "60",
              children: "60"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
              value: "90",
              children: "90"
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("option", {
              value: "180",
              children: "180"
            })]
          })]
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      className: "itsdesk-health",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("strong", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('WordPress privacy tools', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Deskovi registers a privacy-policy suggestion and ticket export/erase under Tools → Export/Erase Personal Data.', 'deskovi')
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      className: "itsdesk-admin__actions",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--primary",
        disabled: saving,
        onClick: onSave,
        children: saving ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saving…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save privacy settings', 'deskovi')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--secondary",
        disabled: true,
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Request remote data deletion', 'deskovi')
      })]
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/ProTeaserScreen.tsx"
/*!***********************************************!*\
  !*** ./src/admin/screens/ProTeaserScreen.tsx ***!
  \***********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProTeaserScreen: () => (/* binding */ ProTeaserScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_Icons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/Icons */ "./src/admin/components/Icons.tsx");
/* harmony import */ var _proCatalog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../proCatalog */ "./src/admin/proCatalog.ts");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__);




/**
 * Shown to stores without Deskovi Pro. Deskovi Pro registers its own screen under the same id
 * ("pro"), which replaces this one.
 */
function ProTeaserScreen({
  ctx
}) {
  const url = String(ctx.config.proUrl ?? '');
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
      className: "itsdesk-admin__row",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("h2", {
          className: "itsdesk-page-title",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Deskovi Pro', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('A separate add-on for stores with more tickets to handle. It works on top of this plugin and keeps everything on your own site.', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
        className: "itsdesk-admin__spacer"
      }), url && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("a", {
        className: "itsdesk-btn itsdesk-btn--primary",
        href: url,
        target: "_blank",
        rel: "noopener noreferrer",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Learn more', 'deskovi')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      className: "itsdesk-features",
      children: (0,_proCatalog__WEBPACK_IMPORTED_MODULE_2__.getProCatalog)().map(item => {
        const Icon = _components_Icons__WEBPACK_IMPORTED_MODULE_1__[item.icon];
        return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("div", {
          className: "itsdesk-feature is-locked",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
            className: "itsdesk-feature__icon",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Icon, {
              size: 16
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)("strong", {
            children: [item.title, /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("span", {
              className: "itsdesk-pro-tag",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Pro', 'deskovi')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
            children: item.description
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("ul", {
            className: "itsdesk-feature__list",
            children: item.bullets.map(bullet => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("li", {
              children: bullet
            }, bullet))
          })]
        }, item.id);
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("p", {
      className: "itsdesk-admin__muted",
      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)('Everything in Deskovi (free) keeps working as it is. Installing Deskovi Pro turns these features on and replaces this page with their settings.', 'deskovi')
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/TicketsScreen.tsx"
/*!*********************************************!*\
  !*** ./src/admin/screens/TicketsScreen.tsx ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TicketsScreen: () => (/* binding */ TicketsScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _components_FormFields__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/FormFields */ "./src/admin/components/FormFields.tsx");
/* harmony import */ var _components_Icons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/Icons */ "./src/admin/components/Icons.tsx");
/* harmony import */ var _components_Skeleton__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/Skeleton */ "./src/admin/components/Skeleton.tsx");
/* harmony import */ var _extensions__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../extensions */ "./src/admin/extensions.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__);








/**
 * Substitute known canned-reply placeholders using the currently open
 * ticket. Unrecognized {tokens} are left as-is rather than blanked out.
 */
function applyMacroPlaceholders(body, ticket, agentName) {
  return body.split('{customer_name}').join(ticket.customer_name || ticket.customer_email).split('{customer_email}').join(ticket.customer_email).split('{order_id}').join(ticket.order_id ? `#${ticket.order_id}` : '').split('{agent_name}').join(agentName);
}

// Must match AttachmentService::max_size() on the server (default 5 MB).
// If the server-side default changes, update this constant to match.
const MAX_ATTACHMENT_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'pdf', 'txt'];
function statusTone(status) {
  if (status === 'open') {
    return 'warn';
  }
  if (status === 'pending') {
    return 'info';
  }
  if (status === 'resolved' || status === 'closed') {
    return 'ok';
  }
  return 'neutral';
}

// Reuses the same .itsdesk-badge tone classes as statusTone() above —
// warn/danger already read as amber/red, no new badge CSS needed.
function priorityTone(priority) {
  if (priority === 'urgent') {
    return 'danger';
  }
  if (priority === 'high') {
    return 'warn';
  }
  return 'neutral';
}
function labelPriority(priority) {
  if (priority === 'urgent') {
    return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Urgent', 'deskovi');
  }
  if (priority === 'high') {
    return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('High', 'deskovi');
  }
  if (priority === 'low') {
    return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Low', 'deskovi');
  }
  return (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Normal', 'deskovi');
}
function formatWhen(value) {
  if (!value) {
    return '—';
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
function labelStatus(value) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}
function TicketsScreen({
  onToast
}) {
  (0,_extensions__WEBPACK_IMPORTED_MODULE_6__.useExtensions)();
  const [tickets, setTickets] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [totalTickets, setTotalTickets] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [page, setPage] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [totalPages, setTotalPages] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(1);
  const [searchInput, setSearchInput] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [search, setSearch] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const PER_PAGE = 20;
  const [categories, setCategories] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [agents, setAgents] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [assigneeFilter, setAssigneeFilter] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('all');
  const [statusFilter, setStatusFilter] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [priorityFilter, setPriorityFilter] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [categoryFilter, setCategoryFilter] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [extra, setExtraState] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const [views, setViews] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [viewName, setViewName] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [mergeOpen, setMergeOpen] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [mergeSearch, setMergeSearch] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [mergeResults, setMergeResults] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [splitMessageId, setSplitMessageId] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [splitSubject, setSplitSubject] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [selectedId, setSelectedId] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [selected, setSelected] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [loading, setLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const [busy, setBusy] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [showCreate, setShowCreate] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const currentUserId = window.itsdeskAdmin?.currentUserId ?? 0;
  const currentUserName = window.itsdeskAdmin?.currentUserName ?? '';
  const canManageOrders = window.itsdeskAdmin?.canManageOrders ?? false;
  const restRoot = window.itsdeskAdmin?.restRoot ?? '';
  const [subject, setSubject] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [body, setBody] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [category, setCategory] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('order');
  const [orderId, setOrderId] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [replyBody, setReplyBody] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [replyInternal, setReplyInternal] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [orderContext, setOrderContext] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [orderLoading, setOrderLoading] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [refundAmount, setRefundAmount] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [refundReason, setRefundReason] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [linkOrderId, setLinkOrderId] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)('');
  const [showTimeline, setShowTimeline] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [pendingFiles, setPendingFiles] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [uploadingFiles, setUploadingFiles] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const fileInputRef = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [macros, setMacros] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [selectedIds, setSelectedIds] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const resolvedAssignee = assigneeFilter === 'mine' ? String(currentUserId) : assigneeFilter;
  const filters = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    search,
    assignee: resolvedAssignee,
    status: statusFilter,
    priority: priorityFilter,
    category: categoryFilter,
    x: extra
  }), [search, resolvedAssignee, statusFilter, priorityFilter, categoryFilter, extra]);
  const hasFilters = search !== '' || resolvedAssignee !== 'all' || statusFilter !== '' || priorityFilter !== '' || categoryFilter !== '' || Object.keys(extra).length > 0;
  const setExtra = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)((key, value) => {
    setExtraState(cur => {
      const next = {
        ...cur
      };
      if (value) {
        next[key] = value;
      } else {
        delete next[key];
      }
      return next;
    });
  }, []);
  const loadTickets = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    setLoading(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchTickets)({
      page,
      per_page: PER_PAGE,
      ...filters
    }).then(res => {
      setTickets(res.tickets || []);
      setTotalTickets(res.total);
      setTotalPages(res.total_pages || 1);
      setLoading(false);
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setLoading(false);
    });
  }, [page, filters, onToast]);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    loadTickets();
  }, [loadTickets]);

  // One-time lookups, unrelated to ticket list pagination/filtering.
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    Promise.all([(0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchTicketCategories)(), (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchAgents)()]).then(([catRes, agentRes]) => {
      setCategories(catRes.categories || []);
      setAgents(agentRes.agents || []);
      if (catRes.categories?.[0] && !category) {
        setCategory(catRes.categories[0].id);
      }
    }).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchMacros)().then(data => setMacros(data)).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger'));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Debounce search input into the value that actually triggers a fetch.
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const t = setTimeout(() => setSearch(searchInput.trim()), 300);
    return () => clearTimeout(t);
  }, [searchInput]);

  // Reset to page 1 whenever a filter changes.
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setPage(1);
  }, [filters]);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchViews)().then(res => setViews(res.views)).catch(() => setViews([]));
  }, []);
  const clearFilters = () => {
    setSearchInput('');
    setSearch('');
    setAssigneeFilter('all');
    setStatusFilter('');
    setPriorityFilter('');
    setCategoryFilter('');
    setExtraState({});
  };
  const applyView = view => {
    const f = view.filters;
    setSearchInput(f.search);
    setSearch(f.search);
    setAssigneeFilter(f.assignee === 'unassigned' ? 'unassigned' : f.assignee === String(currentUserId) ? 'mine' : 'all');
    setStatusFilter(f.status);
    setPriorityFilter(f.priority);
    setCategoryFilter(f.category);
    setExtraState(f.extra ?? {});
  };
  const onSaveView = () => {
    const name = (viewName ?? '').trim();
    if (!name) {
      return;
    }
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveView)(name, filters).then(res => {
      setViews(res.views);
      setViewName(null);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('View saved.', 'deskovi'));
    }).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger'));
  };
  const onDeleteView = id => {
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.deleteView)(id).then(res => setViews(res.views)).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger'));
  };

  // Clear bulk selection whenever the list reloads (new page/search/filter,
  // or after a bulk action completes) so stale ids from a previous page
  // or state can't silently carry over.
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setSelectedIds([]);
  }, [tickets]);
  const onInsertMacro = macroId => {
    if (!selected || !macroId) {
      return;
    }
    const macro = macros.find(m => m.id === macroId);
    if (!macro) {
      return;
    }
    const inserted = applyMacroPlaceholders(macro.body, selected, currentUserName);
    setReplyBody(current => current ? `${current}\n${inserted}` : inserted);
  };
  const openTicket = id => {
    setSelectedId(id);
    setShowCreate(false);
    setBusy(true);
    setOrderContext(null);
    setShowTimeline(false);
    setLinkOrderId('');
    Promise.all([(0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchTicket)(id), (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchTicketOrder)(id)]).then(([ticket, orderRes]) => {
      setSelected(ticket);
      setOrderContext(orderRes.order || null);
      setLinkOrderId(orderRes.order_id ? String(orderRes.order_id) : '');
      setBusy(false);
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setBusy(false);
    });
  };

  // Candidates to merge into: the customer's other tickets first, then whatever is searched for.
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!mergeOpen || !selected) {
      return;
    }
    const term = mergeSearch.trim() || selected.customer_email;
    const handle = window.setTimeout(() => {
      (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchTickets)({
        per_page: 8,
        search: term
      }).then(res => setMergeResults((res.tickets || []).filter(t => t.id !== selected.id))).catch(() => setMergeResults([]));
    }, 250);
    return () => window.clearTimeout(handle);
  }, [mergeOpen, mergeSearch, selected]);
  (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setMergeOpen(false);
    setMergeSearch('');
    setMergeResults([]);
    setSplitMessageId(null);
  }, [selectedId]);
  const onSplit = () => {
    if (!selected || !splitMessageId) {
      return;
    }
    setBusy(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.splitTicket)(selected.id, splitMessageId, splitSubject.trim()).then(res => {
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Ticket split.', 'deskovi'));
      setSplitMessageId(null);
      loadTickets();
      openTicket(res.new_ticket.id);
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setBusy(false);
    });
  };
  const onMerge = target => {
    if (!selected) {
      return;
    }
    // eslint-disable-next-line no-alert
    if (!window.confirm((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: this ticket, 2: the ticket it goes into */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Move all messages and files of "%1$s" into "%2$s" and delete "%1$s"? This cannot be undone. Nobody is emailed.', 'deskovi'), selected.subject, target.subject))) {
      return;
    }
    setBusy(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.mergeTicket)(selected.id, target.id).then(() => {
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Tickets merged.', 'deskovi'));
      setMergeOpen(false);
      loadTickets();
      openTicket(target.id);
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setBusy(false);
    });
  };
  const onLinkOrder = () => {
    if (!selected) {
      return;
    }
    const parsed = linkOrderId.trim() ? parseInt(linkOrderId.trim(), 10) : null;
    if (linkOrderId.trim() && (!parsed || Number.isNaN(parsed))) {
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Enter a valid order ID.', 'deskovi'), 'danger');
      return;
    }
    setOrderLoading(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.linkTicketOrder)(selected.id, parsed).then(res => {
      if (res.ticket) {
        setSelected(res.ticket);
      }
      setOrderContext(res.order || null);
      setLinkOrderId(res.order_id ? String(res.order_id) : '');
      setOrderLoading(false);
      onToast(res.linked ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Order linked.', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Order unlinked.', 'deskovi'));
      loadTickets();
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setOrderLoading(false);
    });
  };
  const onUnlinkOrder = () => {
    if (!selected) {
      return;
    }
    setOrderLoading(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.linkTicketOrder)(selected.id, null).then(res => {
      if (res.ticket) {
        setSelected(res.ticket);
      }
      setOrderContext(null);
      setLinkOrderId('');
      setOrderLoading(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Order unlinked.', 'deskovi'));
      loadTickets();
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setOrderLoading(false);
    });
  };
  const onRefund = () => {
    if (!selected) {
      return;
    }
    const trimmed = refundAmount.trim();
    const amount = trimmed ? parseFloat(trimmed) : null;
    if (trimmed && (amount === null || Number.isNaN(amount) || amount <= 0)) {
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Enter a valid refund amount, or leave it blank for the full remaining amount.', 'deskovi'), 'danger');
      return;
    }
    setOrderLoading(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.refundOrder)(selected.id, amount, refundReason).then(ticket => {
      setSelected(ticket);
      setRefundAmount('');
      setRefundReason('');
      setOrderLoading(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Refund issued.', 'deskovi'));
      loadTickets();
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setOrderLoading(false);
    });
  };
  const onResendInvoice = () => {
    if (!selected) {
      return;
    }
    setOrderLoading(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.resendOrderInvoice)(selected.id).then(ticket => {
      setSelected(ticket);
      setOrderLoading(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Invoice email resent.', 'deskovi'));
      loadTickets();
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setOrderLoading(false);
    });
  };
  const onCreate = () => {
    setBusy(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.createTicket)({
      subject,
      body,
      category,
      order_id: orderId ? parseInt(orderId, 10) : undefined
    }).then(ticket => {
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Ticket created.', 'deskovi'));
      setSubject('');
      setBody('');
      setOrderId('');
      setShowCreate(false);
      setBusy(false);
      loadTickets();
      openTicket(ticket.id);
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setBusy(false);
    });
  };

  /**
   * Validate and stage files for upload. Rejects files that exceed the
   * server-side size limit or have a disallowed extension, reporting each
   * rejection via onToast so the user knows immediately.
   */
  const addFiles = files => {
    if (!files) {
      return;
    }
    const valid = [];
    Array.from(files).forEach(file => {
      const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
      if (file.size > MAX_ATTACHMENT_BYTES) {
        onToast(`${file.name} ${(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('is too large (max 5 MB).', 'deskovi')}`, 'danger');
        return;
      }
      if (!ALLOWED_EXTENSIONS.includes(ext)) {
        onToast(`${file.name} ${(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('is not an allowed type (jpg, jpeg, png, gif, webp, pdf, txt).', 'deskovi')}`, 'danger');
        return;
      }
      valid.push(file);
    });
    if (valid.length > 0) {
      setPendingFiles(prev => [...prev, ...valid]);
    }
  };
  const removeFile = index => {
    setPendingFiles(prev => prev.filter((_, i) => i !== index));
  };
  const onReply = () => {
    if (!selected) {
      return;
    }
    const ticketId = selected.id;
    const filesToUpload = [...pendingFiles];
    setBusy(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.replyTicket)(ticketId, {
      body: replyBody,
      internal: replyInternal
    }).then(async ticket => {
      setReplyBody('');
      setReplyInternal(false);
      setPendingFiles([]);
      setBusy(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Reply sent.', 'deskovi'));
      if (filesToUpload.length > 0) {
        // Find the newly created message (last in the list) to attach files to it.
        const newMessageId = ticket.messages[ticket.messages.length - 1]?.id;
        setUploadingFiles(true);
        for (const file of filesToUpload) {
          try {
            await (0,_api__WEBPACK_IMPORTED_MODULE_2__.uploadTicketAttachment)(ticketId, file, newMessageId);
          } catch (err) {
            // Report per-file failure but continue uploading remaining files.
            onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
          }
        }
        setUploadingFiles(false);
        // Re-fetch to surface the newly attached files in the thread.
        try {
          const refreshed = await (0,_api__WEBPACK_IMPORTED_MODULE_2__.fetchTicket)(ticketId);
          setSelected(refreshed);
        } catch (err) {
          onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
        }
      } else {
        setSelected(ticket);
      }
      loadTickets();
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setBusy(false);
    });
  };
  const onAssign = agentId => {
    if (!selected) {
      return;
    }
    setBusy(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.assignTicket)(selected.id, agentId).then(ticket => {
      setSelected(ticket);
      setBusy(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Assignment updated.', 'deskovi'));
      loadTickets();
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setBusy(false);
    });
  };
  const onStatus = status => {
    if (!selected) {
      return;
    }
    setBusy(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.updateTicketStatus)(selected.id, status).then(ticket => {
      setSelected(ticket);
      setBusy(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Status updated.', 'deskovi'));
      loadTickets();
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setBusy(false);
    });
  };
  const onPriority = priority => {
    if (!selected) {
      return;
    }
    setBusy(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.updateTicketPriority)(selected.id, priority).then(ticket => {
      setSelected(ticket);
      setBusy(false);
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Priority updated.', 'deskovi'));
      loadTickets();
    }).catch(err => {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
      setBusy(false);
    });
  };
  const toggleSelected = id => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };
  const onBulkSetStatus = status => {
    if (!status) {
      return;
    }
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.bulkSetTicketStatus)(selectedIds, status).then(() => {
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Status updated for selected tickets.', 'deskovi'));
      loadTickets();
    }).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger'));
  };
  const onBulkDelete = () => {
    // eslint-disable-next-line no-alert
    if (!window.confirm((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: number of tickets to delete */
    (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Delete %d ticket(s)? This can't be undone.", 'deskovi'), selectedIds.length))) {
      return;
    }
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.bulkDeleteTickets)(selectedIds).then(() => {
      onToast((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Selected tickets deleted.', 'deskovi'));
      loadTickets();
    }).catch(err => onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger'));
  };
  const runBulkAction = async action => {
    try {
      await action.run({
        selectedIds,
        tickets: tickets.filter(t => selectedIds.includes(t.id)),
        onToast,
        reload: loadTickets,
        clearSelection: () => setSelectedIds([]),
        ctx: _extensions__WEBPACK_IMPORTED_MODULE_6__.adminContext
      });
    } catch (err) {
      onToast((0,_api__WEBPACK_IMPORTED_MODULE_2__.apiErrorMessage)(err), 'danger');
    }
  };

  // Context handed to add-on slots on the open ticket's detail card.
  const detailContext = selected ? {
    ticket: selected,
    order: orderContext,
    currentUser: {
      id: currentUserId,
      name: currentUserName,
      canManageOrders
    },
    busy,
    onToast,
    reload: loadTickets,
    refreshTicket: () => openTicket(selected.id),
    replyBody,
    setReplyBody,
    replyInternal,
    replyFiles: pendingFiles.length
  } : null;
  if (loading && tickets.length === 0) {
    return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Skeleton__WEBPACK_IMPORTED_MODULE_5__.SkeletonPanel, {});
  }
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "itsdesk-admin__row",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h2", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Tickets', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Tickets are created, replied to, and stored locally in your WordPress database.', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "itsdesk-admin__spacer"
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--secondary",
        onClick: loadTickets,
        disabled: busy,
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Refresh', 'deskovi')
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--primary",
        onClick: () => {
          setShowCreate(true);
          setSelectedId(null);
          setSelected(null);
        },
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('New ticket', 'deskovi')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "itsdesk-admin__actions",
      style: {
        marginTop: 12
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
        className: "itsdesk-field",
        style: {
          flex: 1,
          minWidth: 220,
          margin: 0
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
          type: "search",
          className: "itsdesk-input",
          "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Search tickets', 'deskovi'),
          placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Search subject, name, or email…', 'deskovi'),
          value: searchInput,
          onChange: e => setSearchInput(e.target.value)
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("a", {
        className: "itsdesk-btn itsdesk-btn--secondary",
        href: (0,_api__WEBPACK_IMPORTED_MODULE_2__.ticketsExportUrl)(filters),
        target: "_blank",
        rel: "noreferrer",
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Export CSV', 'deskovi')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
      className: "itsdesk-admin__actions",
      children: [['all', (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('All', 'deskovi')], ['unassigned', (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Unassigned', 'deskovi')], ['mine', (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Assigned to me', 'deskovi')]].map(([value, label]) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
        type: "button",
        className: 'itsdesk-btn' + (assigneeFilter === value ? ' itsdesk-btn--primary' : ' itsdesk-btn--secondary'),
        onClick: () => setAssigneeFilter(value),
        children: label
      }, value))
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "itsdesk-filters",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("select", {
        className: "itsdesk-select",
        "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Status', 'deskovi'),
        value: statusFilter,
        onChange: e => setStatusFilter(e.target.value),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Any status', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "active",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open or pending', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "open",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "pending",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pending', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "resolved",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Resolved', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "closed",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Closed', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("select", {
        className: "itsdesk-select",
        "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Priority', 'deskovi'),
        value: priorityFilter,
        onChange: e => setPriorityFilter(e.target.value),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Any priority', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "urgent",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Urgent', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "high",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('High', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "normal",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Normal', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "low",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Low', 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("select", {
        className: "itsdesk-select",
        "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Category', 'deskovi'),
        value: categoryFilter,
        onChange: e => setCategoryFilter(e.target.value),
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: "",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Any category', 'deskovi')
        }), categories.map(c => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
          value: c.id,
          children: c.label
        }, c.id))]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_extensions__WEBPACK_IMPORTED_MODULE_6__.Slot, {
        name: "ticket.list.filters",
        context: {
          extra,
          setExtra
        }
      }), hasFilters && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
        type: "button",
        className: "itsdesk-link",
        onClick: clearFilters,
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Clear filters', 'deskovi')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "itsdesk-views",
      children: [views.map(view => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
        className: "itsdesk-views__chip",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
          type: "button",
          onClick: () => applyView(view),
          children: view.name
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
          type: "button",
          className: "itsdesk-views__x",
          "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: view name */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Delete the view %s', 'deskovi'), view.name),
          onClick: () => onDeleteView(view.id),
          children: "\xD7"
        })]
      }, view.id)), viewName === null ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
        type: "button",
        className: "itsdesk-link",
        disabled: !hasFilters,
        title: hasFilters ? undefined : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Choose a filter first', 'deskovi'),
        onClick: () => setViewName(''),
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save this view', 'deskovi')
      }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
        className: "itsdesk-views__new",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
          className: "itsdesk-input",
          type: "text",
          maxLength: 40,
          autoFocus: true,
          placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Name, for example "Urgent refunds"', 'deskovi'),
          value: viewName,
          onChange: e => setViewName(e.target.value),
          onKeyDown: e => {
            if (e.key === 'Enter') {
              onSaveView();
            }
          }
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--primary",
          disabled: viewName.trim() === '',
          onClick: onSaveView,
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
          type: "button",
          className: "itsdesk-btn itsdesk-btn--ghost",
          onClick: () => setViewName(null),
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Cancel', 'deskovi')
        })]
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
      className: "itsdesk-admin__muted",
      style: {
        marginTop: 8
      },
      children: search ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: result count, 2: search query */
      (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('%1$d result(s) for "%2$s"', 'deskovi'), totalTickets, search) : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: total ticket count */
      (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('%d ticket(s) found', 'deskovi'), totalTickets)
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
      className: "itsdesk-tickets",
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("aside", {
        className: "itsdesk-tickets__list",
        children: [tickets.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("label", {
          className: "itsdesk-checkline",
          style: {
            marginBottom: 8
          },
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
            type: "checkbox",
            checked: tickets.length > 0 && selectedIds.length === tickets.length,
            onChange: () => setSelectedIds(selectedIds.length === tickets.length ? [] : tickets.map(t => t.id))
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select all', 'deskovi')
          })]
        }), selectedIds.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "itsdesk-bulk-bar",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: number of selected tickets */
            (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('%d selected', 'deskovi'), selectedIds.length)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("select", {
            className: "itsdesk-select",
            value: "",
            onChange: e => onBulkSetStatus(e.target.value),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Set status…', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "open",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Open', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "pending",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Pending', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "resolved",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Resolved', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
              value: "closed",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Closed', 'deskovi')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: "itsdesk-btn itsdesk-btn--danger",
            onClick: onBulkDelete,
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Delete', 'deskovi')
          }), (0,_extensions__WEBPACK_IMPORTED_MODULE_6__.getBulkActions)().map(action => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: 'itsdesk-btn itsdesk-btn--' + (action.tone === 'danger' ? 'danger' : 'secondary'),
            onClick: () => runBulkAction(action),
            children: action.label
          }, action.id))]
        }), loading && tickets.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loading…', 'deskovi')
        }), tickets.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: hasFilters ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No tickets match this search/filter.', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No tickets yet. Create one to test the bridge.', 'deskovi')
        }) : tickets.map(t => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: 'itsdesk-ticket-row' + (selectedId === t.id ? ' is-active' : ''),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
            type: "checkbox",
            "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: ticket subject */(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select ticket: %s', 'deskovi'), t.subject),
            checked: selectedIds.includes(t.id),
            onClick: e => e.stopPropagation(),
            onChange: () => toggleSelected(t.id)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-ticket-row__content",
            role: "button",
            tabIndex: 0,
            "aria-pressed": selectedId === t.id,
            onKeyDown: e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openTicket(t.id);
              }
            },
            onClick: () => openTicket(t.id),
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "itsdesk-ticket-row__top",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
                children: t.subject
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
                className: 'itsdesk-badge itsdesk-badge--' + statusTone(t.status),
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                  className: "itsdesk-badge__dot"
                }), labelStatus(t.status)]
              }), t.priority && t.priority !== 'normal' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                className: 'itsdesk-badge itsdesk-badge--' + priorityTone(t.priority),
                children: labelPriority(t.priority)
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "itsdesk-ticket-row__meta",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                children: t.customer_name || t.customer_email || '—'
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                className: "itsdesk-badge itsdesk-badge--neutral",
                children: t.assigned_agent_name || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Unassigned', 'deskovi')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_extensions__WEBPACK_IMPORTED_MODULE_6__.Slot, {
                name: "ticket.list.rowExtra",
                context: {
                  ticket: t,
                  isOpen: selectedId === t.id
                }
              })]
            })]
          })]
        }, t.id)), totalPages > 1 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "itsdesk-pagination",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: "itsdesk-btn itsdesk-btn--secondary",
            disabled: page <= 1 || loading,
            onClick: () => setPage(p => Math.max(1, p - 1)),
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Prev', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: current page, 2: total pages */
            (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Page %1$d of %2$d', 'deskovi'), page, totalPages)
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
            type: "button",
            className: "itsdesk-btn itsdesk-btn--secondary",
            disabled: page >= totalPages || loading,
            onClick: () => setPage(p => Math.min(totalPages, p + 1)),
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Next', 'deskovi')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("section", {
        className: "itsdesk-tickets__detail",
        children: [showCreate && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "itsdesk-card",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
            className: "itsdesk-card__head",
            children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Create ticket', 'deskovi')
            })
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-field",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
              htmlFor: "itsdesk-tkt-subject",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Subject', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
              id: "itsdesk-tkt-subject",
              className: "itsdesk-input",
              value: subject,
              onChange: e => setSubject(e.target.value)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-field",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
              htmlFor: "itsdesk-tkt-category",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Category', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("select", {
              id: "itsdesk-tkt-category",
              className: "itsdesk-select",
              value: category,
              onChange: e => setCategory(e.target.value),
              children: categories.filter(c => !c.hidden).map(c => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
                value: c.id,
                children: c.label
              }, c.id))
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-field",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
              htmlFor: "itsdesk-tkt-order",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Order ID (optional)', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
              id: "itsdesk-tkt-order",
              className: "itsdesk-input",
              value: orderId,
              onChange: e => setOrderId(e.target.value),
              placeholder: "1234"
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-field",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
              htmlFor: "itsdesk-tkt-body",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Message', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("textarea", {
              id: "itsdesk-tkt-body",
              className: "itsdesk-textarea",
              rows: 5,
              value: body,
              onChange: e => setBody(e.target.value)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-admin__actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
              type: "button",
              className: "itsdesk-btn itsdesk-btn--primary",
              disabled: busy || !subject || !body,
              onClick: onCreate,
              children: busy ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Creating…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Create ticket', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
              type: "button",
              className: "itsdesk-btn itsdesk-btn--ghost",
              onClick: () => setShowCreate(false),
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Cancel', 'deskovi')
            })]
          })]
        }), !showCreate && !selected && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
          className: "itsdesk-tickets__empty",
          children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
            className: "itsdesk-admin__muted",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Select a ticket or create a new one to exercise the bridge.', 'deskovi')
          })
        }), !showCreate && selected && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
          className: "itsdesk-card",
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-card__head",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
              className: "itsdesk-card__title",
              children: selected.subject
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
              className: 'itsdesk-badge itsdesk-badge--' + statusTone(selected.status),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                className: "itsdesk-badge__dot"
              }), labelStatus(selected.status)]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("p", {
            className: "itsdesk-admin__muted",
            children: [selected.customer_name, " \xB7 ", selected.customer_email, selected.order_id ? ` · Order #${selected.order_id}` : '', ' · ', labelStatus(selected.category)]
          }), detailContext && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_extensions__WEBPACK_IMPORTED_MODULE_6__.Slot, {
            name: "ticket.detail.header",
            context: detailContext
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-card",
            style: {
              marginTop: 14
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "itsdesk-card__head",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Order context', 'deskovi')
              }), orderContext && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
                className: 'itsdesk-badge itsdesk-badge--' + statusTone(orderContext.status),
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                  className: "itsdesk-badge__dot"
                }), labelStatus(orderContext.status)]
              })]
            }), orderContext ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("p", {
                className: "itsdesk-admin__muted",
                children: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Order', 'deskovi'), " #", orderContext.number, ' · ', orderContext.currency, ' ', orderContext.total, orderContext.payment_method_title ? ` · ${orderContext.payment_method_title}` : '']
              }), orderContext.shipping_method ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("p", {
                className: "itsdesk-admin__muted",
                children: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Shipping', 'deskovi'), ":", ' ', orderContext.shipping_method]
              }) : null, orderContext.items?.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ul", {
                style: {
                  margin: '8px 0',
                  paddingLeft: 18
                },
                children: orderContext.items.map((item, idx) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("li", {
                  children: [item.name, " \xD7 ", item.quantity, item.sku ? ` (${item.sku})` : '']
                }, idx))
              }), orderContext.billing && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("p", {
                className: "itsdesk-admin__muted",
                children: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Billing', 'deskovi'), ":", ' ', [orderContext.billing.first_name, orderContext.billing.last_name, orderContext.billing.city, orderContext.billing.country].filter(Boolean).join(', ')]
              }), orderContext.phone && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("p", {
                className: "itsdesk-admin__muted",
                children: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Phone', 'deskovi'), ":", ' ', orderContext.phone]
              }), !orderContext.billing && !orderContext.phone && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
                className: "itsdesk-admin__muted",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Address/phone hidden by privacy settings.', 'deskovi')
              }), orderContext.timeline && orderContext.timeline.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                  type: "button",
                  className: "itsdesk-btn itsdesk-btn--ghost",
                  onClick: () => setShowTimeline(v => !v),
                  children: showTimeline ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Hide timeline', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Show timeline', 'deskovi')
                }), showTimeline && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
                  className: "itsdesk-thread",
                  children: orderContext.timeline.map((entry, idx) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                    className: "itsdesk-bubble",
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                      className: "itsdesk-bubble__meta",
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
                        children: labelStatus(entry.type)
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                        className: "itsdesk-bubble__time",
                        children: formatWhen(entry.at)
                      })]
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
                      children: entry.message
                    })]
                  }, idx))
                })]
              }), detailContext && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_extensions__WEBPACK_IMPORTED_MODULE_6__.Slot, {
                name: "ticket.detail.order",
                context: detailContext
              }), canManageOrders && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                className: "itsdesk-card",
                style: {
                  marginTop: 14
                },
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
                  className: "itsdesk-card__head",
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("h3", {
                    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Refund', 'deskovi')
                  })
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                  className: "itsdesk-field",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
                    htmlFor: "itsdesk-refund-amount",
                    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Amount (leave blank for full remaining amount)', 'deskovi')
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
                    id: "itsdesk-refund-amount",
                    className: "itsdesk-input",
                    value: refundAmount,
                    disabled: orderLoading || busy,
                    onChange: e => setRefundAmount(e.target.value),
                    placeholder: "0.00"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                  className: "itsdesk-field",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
                    htmlFor: "itsdesk-refund-reason",
                    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Reason (optional)', 'deskovi')
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
                    id: "itsdesk-refund-reason",
                    className: "itsdesk-input",
                    value: refundReason,
                    disabled: orderLoading || busy,
                    onChange: e => setRefundReason(e.target.value)
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                  className: "itsdesk-admin__actions",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                    type: "button",
                    className: "itsdesk-btn itsdesk-btn--danger",
                    disabled: orderLoading || busy,
                    onClick: onRefund,
                    children: orderLoading ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Processing…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Issue refund', 'deskovi')
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                    type: "button",
                    className: "itsdesk-btn itsdesk-btn--secondary",
                    disabled: orderLoading || busy,
                    onClick: onResendInvoice,
                    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Resend invoice', 'deskovi')
                  })]
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
                className: "itsdesk-admin__actions",
                children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                  type: "button",
                  className: "itsdesk-btn itsdesk-btn--secondary",
                  disabled: orderLoading || busy,
                  onClick: onUnlinkOrder,
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Unlink order', 'deskovi')
                })
              })]
            }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.Fragment, {
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
                className: "itsdesk-admin__muted",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No order linked. Enter a WooCommerce order ID to attach context.', 'deskovi')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                className: "itsdesk-inline-form",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                  className: "itsdesk-field",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
                    htmlFor: "itsdesk-link-order",
                    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Order ID', 'deskovi')
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
                    id: "itsdesk-link-order",
                    className: "itsdesk-input",
                    value: linkOrderId,
                    onChange: e => setLinkOrderId(e.target.value),
                    placeholder: "1234"
                  })]
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                  type: "button",
                  className: "itsdesk-btn itsdesk-btn--primary",
                  disabled: orderLoading || busy || !linkOrderId.trim(),
                  onClick: onLinkOrder,
                  children: orderLoading ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Linking…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Link order', 'deskovi')
                })]
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-meta-bar",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "itsdesk-field",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
                htmlFor: "itsdesk-tkt-assignee",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Assigned to', 'deskovi')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("select", {
                id: "itsdesk-tkt-assignee",
                className: "itsdesk-select",
                value: selected.assigned_agent_id ?? '',
                disabled: busy,
                onChange: e => {
                  const value = e.target.value;
                  onAssign(value ? parseInt(value, 10) : null);
                },
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
                  value: "",
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Unassigned', 'deskovi')
                }), agents.map(a => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
                  value: a.id,
                  children: a.name
                }, a.id))]
              })]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "itsdesk-field",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
                htmlFor: "itsdesk-tkt-priority",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Priority', 'deskovi')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("select", {
                id: "itsdesk-tkt-priority",
                className: "itsdesk-select",
                value: selected.priority ?? 'normal',
                disabled: busy,
                onChange: e => onPriority(e.target.value),
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
                  value: "low",
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Low', 'deskovi')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
                  value: "normal",
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Normal', 'deskovi')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
                  value: "high",
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('High', 'deskovi')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
                  value: "urgent",
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Urgent', 'deskovi')
                })]
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
            className: "itsdesk-admin__actions itsdesk-segmented",
            role: "group",
            "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Status', 'deskovi'),
            children: ['open', 'pending', 'resolved', 'closed'].map(s => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
              type: "button",
              className: 'itsdesk-btn' + (selected.status === s ? ' itsdesk-btn--primary' : ' itsdesk-btn--secondary'),
              disabled: busy || selected.status === s,
              onClick: () => onStatus(s),
              children: labelStatus(s)
            }, s))
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-merge",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
              type: "button",
              className: "itsdesk-link",
              "aria-expanded": mergeOpen,
              onClick: () => setMergeOpen(v => !v),
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Merge into another ticket…', 'deskovi')
            }), mergeOpen && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: "itsdesk-merge__panel",
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
                htmlFor: "itsdesk-merge-search",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Find the ticket this one belongs to', 'deskovi')
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
                id: "itsdesk-merge-search",
                className: "itsdesk-input",
                type: "search",
                value: mergeSearch,
                placeholder: selected.customer_email,
                onChange: e => setMergeSearch(e.target.value)
              }), mergeResults.length === 0 ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
                className: "itsdesk-admin__muted",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No other tickets found. Try a subject, a name or an email.', 'deskovi')
              }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("ul", {
                className: "itsdesk-list",
                children: mergeResults.map(t => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("li", {
                  children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
                    type: "button",
                    disabled: busy,
                    onClick: () => onMerge(t),
                    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
                      className: "itsdesk-list__main",
                      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
                        children: t.subject
                      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                        children: (t.customer_name || t.customer_email) + ' · ' + labelStatus(t.status)
                      })]
                    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                      className: "itsdesk-link",
                      children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Merge into this', 'deskovi')
                    })]
                  })
                }, t.id))
              })]
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_FormFields__WEBPACK_IMPORTED_MODULE_3__.FormAnswers, {
            answers: selected.form_answers
          }), detailContext && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_extensions__WEBPACK_IMPORTED_MODULE_6__.Slot, {
            name: "ticket.detail.meta",
            context: detailContext
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
            className: "itsdesk-thread",
            children: selected.messages.map((m, index) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
              className: 'itsdesk-bubble itsdesk-bubble--' + m.author + (m.internal ? ' is-internal' : ''),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                className: "itsdesk-bubble__meta",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("strong", {
                  children: labelStatus(m.author)
                }), m.internal && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('internal', 'deskovi')
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                  className: "itsdesk-bubble__time",
                  children: formatWhen(m.created_at)
                })]
              }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("p", {
                children: m.body
              }), index > 0 && m.author !== 'system' && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                className: "itsdesk-split",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                  type: "button",
                  className: "itsdesk-link",
                  "aria-expanded": splitMessageId === m.id,
                  onClick: () => {
                    setSplitSubject(selected.subject);
                    setSplitMessageId(splitMessageId === m.id ? null : m.id);
                  },
                  children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Split into a new ticket from here…', 'deskovi')
                }), splitMessageId === m.id && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
                  className: "itsdesk-split__panel",
                  children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
                    htmlFor: 'itsdesk-split-' + m.id,
                    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('This message and every message after it move to a new ticket. Nobody is emailed. Subject of the new ticket:', 'deskovi')
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
                    id: 'itsdesk-split-' + m.id,
                    className: "itsdesk-input",
                    type: "text",
                    maxLength: 255,
                    value: splitSubject,
                    onChange: e => setSplitSubject(e.target.value)
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                    type: "button",
                    className: "itsdesk-btn itsdesk-btn--primary",
                    disabled: busy,
                    onClick: onSplit,
                    children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Split ticket', 'deskovi')
                  })]
                })]
              }), m.attachments && m.attachments.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
                className: "itsdesk-attachment-list",
                children: m.attachments.map(att => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("a", {
                  className: "itsdesk-attachment-chip itsdesk-attachment-chip--link",
                  href: `${restRoot}itsdesk/v1/attachments/${att.id}`,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: [att.mime_type.startsWith('image/') ? /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("img", {
                    className: "itsdesk-attachment-thumb",
                    src: `${restRoot}itsdesk/v1/attachments/${att.id}`,
                    alt: att.filename
                  }) : /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_4__.IconFileGeneric, {}), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                    className: "itsdesk-attachment-name",
                    children: att.filename
                  }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                    className: "itsdesk-attachment-size",
                    children: (0,_api__WEBPACK_IMPORTED_MODULE_2__.formatBytes)(att.size_bytes)
                  })]
                }, att.id))
              })]
            }, m.id))
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-field",
            style: {
              marginTop: 14
            },
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("label", {
              htmlFor: "itsdesk-tkt-reply",
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Reply', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
              ref: fileInputRef,
              type: "file",
              multiple: true,
              accept: "image/jpeg,image/png,image/gif,image/webp,application/pdf,text/plain",
              style: {
                display: 'none'
              },
              onChange: e => {
                addFiles(e.target.files);
                // Reset so selecting the same file again after
                // removing it still triggers onChange.
                e.target.value = '';
              }
            }), pendingFiles.length > 0 && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("div", {
              className: "itsdesk-attachment-chips",
              children: pendingFiles.map((file, idx) => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("span", {
                className: "itsdesk-attachment-chip",
                children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_4__.IconFileGeneric, {
                  size: 13
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                  className: "itsdesk-attachment-name",
                  children: file.name
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
                  className: "itsdesk-attachment-size",
                  children: (0,_api__WEBPACK_IMPORTED_MODULE_2__.formatBytes)(file.size)
                }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
                  type: "button",
                  className: "itsdesk-attachment-chip__remove",
                  onClick: () => removeFile(idx),
                  "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Remove file', 'deskovi'),
                  children: "\xD7"
                })]
              }, idx))
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("textarea", {
              id: "itsdesk-tkt-reply",
              className: "itsdesk-textarea",
              rows: 3,
              value: replyBody,
              onChange: e => setReplyBody(e.target.value)
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("label", {
            className: "itsdesk-checkline",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("input", {
              type: "checkbox",
              checked: replyInternal,
              onChange: e => setReplyInternal(e.target.checked)
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("span", {
              children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Internal note (not visible to customer)', 'deskovi')
            })]
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("div", {
            className: "itsdesk-admin__actions",
            children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("button", {
              type: "button",
              className: "itsdesk-btn itsdesk-btn--primary",
              disabled: busy || uploadingFiles || !replyBody,
              onClick: onReply,
              children: uploadingFiles ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Uploading files…', 'deskovi') : busy ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Sending…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Send reply', 'deskovi')
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("button", {
              type: "button",
              className: "itsdesk-btn itsdesk-btn--secondary itsdesk-attach-btn",
              disabled: busy || uploadingFiles,
              onClick: () => fileInputRef.current?.click(),
              "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Attach file', 'deskovi'),
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_components_Icons__WEBPACK_IMPORTED_MODULE_4__.IconPaperclip, {
                size: 16
              }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Attach', 'deskovi')]
            }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)("select", {
              className: "itsdesk-select",
              value: "",
              disabled: busy || uploadingFiles || macros.length === 0,
              "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Insert canned reply', 'deskovi'),
              onChange: e => {
                const value = e.target.value;
                onInsertMacro(value);
                e.target.value = '';
              },
              children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
                value: "",
                children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Insert canned reply…', 'deskovi')
              }), macros.map(macro => /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)("option", {
                value: macro.id,
                children: macro.title
              }, macro.id))]
            }), detailContext && /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_extensions__WEBPACK_IMPORTED_MODULE_6__.Slot, {
              name: "ticket.reply.toolbar",
              context: detailContext
            })]
          })]
        })]
      })]
    })]
  });
}

/***/ },

/***/ "./src/admin/screens/WidgetScreen.tsx"
/*!********************************************!*\
  !*** ./src/admin/screens/WidgetScreen.tsx ***!
  \********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WidgetScreen: () => (/* binding */ WidgetScreen)
/* harmony export */ });
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../api */ "./src/admin/api.ts");
/* harmony import */ var _components_Categories__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/Categories */ "./src/admin/components/Categories.tsx");
/* harmony import */ var _components_FormFields__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/FormFields */ "./src/admin/components/FormFields.tsx");
/* harmony import */ var _components_Toggle__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/Toggle */ "./src/admin/components/Toggle.tsx");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__);







function WidgetScreen({
  initial,
  onSaved,
  onError,
  onToast
}) {
  const [settings, setSettings] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(initial);
  const [saving, setSaving] = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const onSave = () => {
    setSaving(true);
    (0,_api__WEBPACK_IMPORTED_MODULE_2__.saveWidget)(settings).then(saved => {
      onSaved(saved);
      setSettings(saved);
      setSaving(false);
    }).catch(err => {
      onError(err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save failed.', 'deskovi'));
      setSaving(false);
    });
  };
  return /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
    className: "itsdesk-admin__panel-inner",
    children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      className: "itsdesk-admin__row",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h2", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Widget', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Theme-safe launcher with lazy load after interaction — not another always-on chat bubble that taxes every page view.', 'deskovi')
        })]
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "itsdesk-card",
      style: {
        marginTop: 16
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "itsdesk-card__head",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Storefront launcher', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
          className: 'itsdesk-badge itsdesk-badge--' + (settings.enabled ? 'ok' : 'neutral'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: "itsdesk-badge__dot"
          }), settings.enabled ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Loads on storefront (skips checkout)', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('No frontend assets', 'deskovi')]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_5__.Toggle, {
        id: "itsdesk-widget-enabled",
        checked: settings.enabled,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Enable support widget', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('When off, Deskovi adds zero scripts on the storefront. When on, a lazy launcher appears (not on cart/checkout).', 'deskovi'),
        onChange: enabled => setSettings({
          ...settings,
          enabled
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "itsdesk-field",
        style: {
          marginTop: 14
        },
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("label", {
          htmlFor: "itsdesk-widget-placement",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Placement', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("select", {
          id: "itsdesk-widget-placement",
          className: "itsdesk-select",
          value: settings.placement,
          disabled: !settings.enabled,
          onChange: e => setSettings({
            ...settings,
            placement: e.target.value
          }),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("option", {
            value: "bottom-right",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Bottom right', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("option", {
            value: "bottom-left",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Bottom left', 'deskovi')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "itsdesk-field",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("label", {
          htmlFor: "itsdesk-widget-theme",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Theme', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("select", {
          id: "itsdesk-widget-theme",
          className: "itsdesk-select",
          value: settings.theme,
          disabled: !settings.enabled,
          onChange: e => setSettings({
            ...settings,
            theme: e.target.value
          }),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("option", {
            value: "system",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('System', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("option", {
            value: "light",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Light', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("option", {
            value: "dark",
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Dark', 'deskovi')
          })]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "itsdesk-field",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("label", {
          htmlFor: "itsdesk-widget-launcher-label",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Launcher button label', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("input", {
          id: "itsdesk-widget-launcher-label",
          className: "itsdesk-input",
          maxLength: 40,
          value: settings.launcher_label,
          disabled: !settings.enabled,
          onChange: e => setSettings({
            ...settings,
            launcher_label: e.target.value
          })
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
          className: "itsdesk-admin__muted",
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Leave empty to show an icon-only button. Add a short label like 'Chat with us' if you want text next to the icon.", 'deskovi')
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        className: "itsdesk-health",
        style: {
          marginTop: 8
        },
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("strong", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Live behavior', 'deskovi')
          }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
            children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Logged-in shoppers and verified guests (order + email OTP) can open tickets. Unread badges poll while the panel is open. Full UI loads only after the launcher is opened; cart/checkout never get the bundle.', 'deskovi')
          })]
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "itsdesk-card",
      style: {
        marginTop: 16
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
        className: "itsdesk-card__head",
        children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('My Account', 'deskovi')
        }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("span", {
          className: 'itsdesk-badge itsdesk-badge--' + (settings.account_portal ? 'ok' : 'neutral'),
          children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("span", {
            className: "itsdesk-badge__dot"
          }), settings.account_portal ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('On', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Off', 'deskovi')]
        })]
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_5__.Toggle, {
        id: "itsdesk-account-portal",
        checked: settings.account_portal,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Support tab and "Get help" on orders', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Adds a Support tab to WooCommerce My Account where customers see, open and reply to their tickets, and a "Get help" button on each order that starts a ticket already linked to it. Works even when the launcher above is off.', 'deskovi'),
        onChange: account_portal => setSettings({
          ...settings,
          account_portal
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("p", {
        className: "itsdesk-admin__muted",
        style: {
          marginTop: 10
        },
        children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('To show the same panel on any page, add the "Deskovi support" block or the [deskovi_support] shortcode. Use [deskovi_support view="new"] to open the new ticket form first.', 'deskovi')
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)("div", {
      className: "itsdesk-card",
      style: {
        marginTop: 16
      },
      children: [/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
        className: "itsdesk-card__head",
        children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("h3", {
          children: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Help articles', 'deskovi')
        })
      }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components_Toggle__WEBPACK_IMPORTED_MODULE_5__.Toggle, {
        id: "itsdesk-help-suggestions",
        checked: settings.help_suggestions,
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Suggest help articles while the customer writes', 'deskovi'),
        description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Shows up to three of your published help articles that match the subject (or the start of the message) in the new ticket form, wherever it appears: the launcher, My Account and the support block. Nothing shows until you publish articles under Deskovi → Help center.', 'deskovi'),
        onChange: help_suggestions => setSettings({
          ...settings,
          help_suggestions
        })
      })]
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("div", {
      className: "itsdesk-admin__actions",
      children: /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)("button", {
        type: "button",
        className: "itsdesk-btn itsdesk-btn--primary",
        disabled: saving,
        onClick: onSave,
        children: saving ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Saving…', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)('Save widget settings', 'deskovi')
      })
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components_Categories__WEBPACK_IMPORTED_MODULE_3__.CategoriesCard, {
      onToast: onToast
    }), /*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_components_FormFields__WEBPACK_IMPORTED_MODULE_4__.FormFieldsCard, {
      onToast: onToast
    })]
  });
}

/***/ },

/***/ "./src/admin/styles.css"
/*!******************************!*\
  !*** ./src/admin/styles.css ***!
  \******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "react/jsx-runtime"
/*!**********************************!*\
  !*** external "ReactJSXRuntime" ***!
  \**********************************/
(module) {

module.exports = window["ReactJSXRuntime"];

/***/ },

/***/ "@wordpress/api-fetch"
/*!**********************************!*\
  !*** external ["wp","apiFetch"] ***!
  \**********************************/
(module) {

module.exports = window["wp"]["apiFetch"];

/***/ },

/***/ "@wordpress/element"
/*!*********************************!*\
  !*** external ["wp","element"] ***!
  \*********************************/
(module) {

module.exports = window["wp"]["element"];

/***/ },

/***/ "@wordpress/i18n"
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
(module) {

module.exports = window["wp"]["i18n"];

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
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			const getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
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
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.hasOwn(obj, prop))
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
/************************************************************************/
let __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!*****************************!*\
  !*** ./src/admin/index.tsx ***!
  \*****************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _App__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App */ "./src/admin/App.tsx");
/* harmony import */ var _extensions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./extensions */ "./src/admin/extensions.tsx");
/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./styles.css */ "./src/admin/styles.css");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react/jsx-runtime */ "react/jsx-runtime");
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__);


// Side effect: exposes window.itsdesk.admin for add-on bundles.



const rootEl = document.getElementById('itsdesk-admin-root');
if (rootEl) {
  const root = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_0__.createRoot)(rootEl);
  root.render(/*#__PURE__*/(0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_App__WEBPACK_IMPORTED_MODULE_1__.App, {}));
}
})();

/******/ })()
;
//# sourceMappingURL=index.js.map