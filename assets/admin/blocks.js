/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/blocks/help.js"
/*!****************************!*\
  !*** ./src/blocks/help.js ***!
  \****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__);
/**
 * "Deskovi help center" and "Deskovi help search" blocks: the editor side. Both render on the
 * server (Itsdesk\Help\Center), so the editor shows a placeholder.
 */





const BOOK = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('svg', {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  'aria-hidden': true
}, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('path', {
  d: 'M5 5.5C5 4.672 5.672 4 6.5 4H18V18H6.5C5.672 18 5 18.672 5 19.5V5.5Z',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinejoin: 'round'
}), (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('path', {
  d: 'M5 19.5C5 20.328 5.672 21 6.5 21H18V18M9 8H14',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}));
const SEARCH = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('svg', {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  'aria-hidden': true
}, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('circle', {
  cx: 11,
  cy: 11,
  r: 6,
  stroke: 'currentColor',
  strokeWidth: 1.75
}), (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('path', {
  d: 'M15.5 15.5L20 20',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round'
}));
function placeholder(icon, label, instructions) {
  return function Edit() {
    return (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('div', (0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.useBlockProps)(), (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Placeholder, {
      icon,
      label,
      instructions
    }));
  };
}
(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__.registerBlockType)('deskovi/help', {
  apiVersion: 3,
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Deskovi help center', 'deskovi'),
  description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Your help articles grouped by topic, with a search box. Customers can find an answer before they write to you.', 'deskovi'),
  category: 'widgets',
  icon: BOOK,
  keywords: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('help', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('knowledge base', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('faq', 'deskovi')],
  supports: {
    html: false,
    align: ['wide', 'full']
  },
  edit: placeholder(BOOK, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Deskovi help center', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Shows your published help articles by topic, with a search box, on the live page. Write articles under Deskovi → Help articles.', 'deskovi')),
  save: () => null
});
(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__.registerBlockType)('deskovi/help-search', {
  apiVersion: 3,
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Deskovi help search', 'deskovi'),
  description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('A search box for your help articles. Results open on your help center page.', 'deskovi'),
  category: 'widgets',
  icon: SEARCH,
  keywords: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('help', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('search', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('knowledge base', 'deskovi')],
  supports: {
    html: false,
    align: ['wide', 'full']
  },
  edit: placeholder(SEARCH, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Deskovi help search', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Shows a search box on the live page. It needs a help center page, chosen under Deskovi → Help center.', 'deskovi')),
  save: () => null
});

/***/ },

/***/ "./src/blocks/support.js"
/*!*******************************!*\
  !*** ./src/blocks/support.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/blocks */ "@wordpress/blocks");
/* harmony import */ var _wordpress_blocks__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/block-editor */ "@wordpress/block-editor");
/* harmony import */ var _wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/components */ "@wordpress/components");
/* harmony import */ var _wordpress_components__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @wordpress/element */ "@wordpress/element");
/* harmony import */ var _wordpress_element__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_wordpress_element__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__);
/**
 * "Deskovi support" block: the editor side. The block renders on the server (Embed::render_block),
 * so the editor shows a placeholder and a choice of the view the page starts on.
 */





const ICON = (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('svg', {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  'aria-hidden': true
}, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('path', {
  d: 'M4 7.5C4 5.567 5.567 4 7.5 4H16.5C18.433 4 20 5.567 20 7.5V13.5C20 15.433 18.433 17 16.5 17H11L7 20V17H7.5C5.567 17 4 15.433 4 13.5V7.5Z',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinejoin: 'round'
}), (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('path', {
  d: 'M8 9.5H16M8 12.5H13',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round'
}));
(0,_wordpress_blocks__WEBPACK_IMPORTED_MODULE_0__.registerBlockType)('deskovi/support', {
  apiVersion: 3,
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Deskovi support', 'deskovi'),
  description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Customers see their tickets, reply and open new ones. Guests can log in or continue with their order number and billing email.', 'deskovi'),
  category: 'widgets',
  icon: ICON,
  keywords: [(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('support', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('tickets', 'deskovi'), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('help', 'deskovi')],
  attributes: {
    view: {
      type: 'string',
      enum: ['tickets', 'new'],
      default: 'tickets'
    }
  },
  supports: {
    html: false,
    align: ['wide', 'full']
  },
  edit: function Edit({
    attributes,
    setAttributes
  }) {
    const blockProps = (0,_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.useBlockProps)();
    const view = attributes.view === 'new' ? 'new' : 'tickets';
    return (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)('div', blockProps, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)(_wordpress_block_editor__WEBPACK_IMPORTED_MODULE_1__.InspectorControls, null, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.PanelBody, {
      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Settings', 'deskovi')
    }, (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.SelectControl, {
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Start on', 'deskovi'),
      value: view,
      options: [{
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Their tickets', 'deskovi'),
        value: 'tickets'
      }, {
        label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('New ticket form', 'deskovi'),
        value: 'new'
      }],
      onChange: value => setAttributes({
        view: value
      }),
      __nextHasNoMarginBottom: true
    }))), (0,_wordpress_element__WEBPACK_IMPORTED_MODULE_3__.createElement)(_wordpress_components__WEBPACK_IMPORTED_MODULE_2__.Placeholder, {
      icon: ICON,
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Deskovi support', 'deskovi'),
      instructions: view === 'new' ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)('Shows the new ticket form here on the live page.', 'deskovi') : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_4__.__)("Shows the customer's tickets here on the live page.", 'deskovi')
    }));
  },
  save: () => null
});

/***/ },

/***/ "@wordpress/block-editor"
/*!*************************************!*\
  !*** external ["wp","blockEditor"] ***!
  \*************************************/
(module) {

module.exports = window["wp"]["blockEditor"];

/***/ },

/***/ "@wordpress/blocks"
/*!********************************!*\
  !*** external ["wp","blocks"] ***!
  \********************************/
(module) {

module.exports = window["wp"]["blocks"];

/***/ },

/***/ "@wordpress/components"
/*!************************************!*\
  !*** external ["wp","components"] ***!
  \************************************/
(module) {

module.exports = window["wp"]["components"];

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
  !*** ./src/blocks/index.js ***!
  \*****************************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _support__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./support */ "./src/blocks/support.js");
/* harmony import */ var _help__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./help */ "./src/blocks/help.js");
/**
 * Block editor script (assets/admin/blocks.js): every Deskovi block.
 */


})();

/******/ })()
;
//# sourceMappingURL=blocks.js.map