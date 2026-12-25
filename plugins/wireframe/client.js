window.__ModuleLoader__.load({
	id: "vt-wireframe",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		//#region \0rolldown/runtime.js
		var __create = Object.create;
		var __defProp = Object.defineProperty;
		var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
		var __getOwnPropNames = Object.getOwnPropertyNames;
		var __getProtoOf = Object.getPrototypeOf;
		var __hasOwnProp = Object.prototype.hasOwnProperty;
		var __commonJSMin = (cb, mod) => () => (mod || (cb((mod = { exports: {} }).exports, mod), cb = null), mod.exports);
		var __copyProps = (to, from, except, desc) => {
			if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
				key = keys[i];
				if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
					get: ((k) => from[k]).bind(null, key),
					enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
				});
			}
			return to;
		};
		var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
			value: mod,
			enumerable: true
		}) : target, mod));
		//#endregion
		let react = require("react");
		react = __toESM(react, 1);
		let react_jsx_runtime = require("react/jsx-runtime");
		let react_dom = require("react-dom");
		//#region ../../node_modules/.pnpm/@xyflow+react@13.1.0_@types+react-dom@19.3.0_@types+react@19.3.4__@types+react@19.3.4_r_f5bbd850125059355752798ebf97eaec/node_modules/@xyflow/react/dist/style.css?raw
		var style_default = "@layer xyflow {\n\n/* these are the necessary styles for React/Svelte Flow, they get used by base.css and style.css */\n\n.react-flow {\n  direction: ltr;\n  color-scheme: light dark;\n\n  --xy-edge-stroke-default: light-dark(#b1b1b7, #3e3e3e);\n  --xy-edge-stroke-width-default: 1;\n  --xy-edge-stroke-selected-default: light-dark(#555, #727272);\n\n  --xy-connectionline-stroke-default: #b1b1b7;\n  --xy-connectionline-stroke-width-default: 1;\n\n  --xy-attribution-background-color-default: light-dark(rgba(255, 255, 255, 0.5), rgba(150, 150, 150, 0.25));\n\n  --xy-minimap-background-color-default: light-dark(#fff, #141414);\n  --xy-minimap-mask-background-color-default: light-dark(rgba(240, 240, 240, 0.6), rgba(60, 60, 60, 0.6));\n  --xy-minimap-mask-stroke-color-default: transparent;\n  --xy-minimap-mask-stroke-width-default: 1;\n  --xy-minimap-node-background-color-default: light-dark(#e2e2e2, #2b2b2b);\n  --xy-minimap-node-stroke-color-default: transparent;\n  --xy-minimap-node-stroke-width-default: 2;\n\n  --xy-background-color-default: light-dark(transparent, #141414);\n  --xy-background-pattern-dots-color-default: light-dark(#91919a, #555);\n  --xy-background-pattern-lines-color-default: light-dark(#eee, #333);\n  --xy-background-pattern-cross-color-default: light-dark(#e2e2e2, #333);\n  background-color: var(--xy-background-color, var(--xy-background-color-default));\n  --xy-node-color-default: light-dark(CanvasText, #f8f8f8);\n  --xy-node-border-default: 1px solid light-dark(#1a192b, #3c3c3c);\n  --xy-node-background-color-default: light-dark(#fff, #1e1e1e);\n  --xy-node-group-background-color-default: rgba(240, 240, 240, 0.25);\n  --xy-node-boxshadow-hover-default: 0 1px 4px 1px light-dark(rgba(0, 0, 0, 0.08), rgba(255, 255, 255, 0.08));\n  --xy-node-boxshadow-selected-default: 0 0 0 0.5px light-dark(#1a192b, #999);\n  --xy-node-border-radius-default: 3px;\n\n  --xy-handle-background-color-default: light-dark(#1a192b, #bebebe);\n  --xy-handle-border-color-default: light-dark(#fff, #1e1e1e);\n\n  --xy-selection-background-color-default: light-dark(rgba(0, 89, 220, 0.08), rgba(200, 200, 220, 0.08));\n  --xy-selection-border-default: 1px dotted light-dark(rgba(0, 89, 220, 0.8), rgba(200, 200, 220, 0.8));\n\n  --xy-controls-button-background-color-default: light-dark(#fefefe, #2b2b2b);\n  --xy-controls-button-background-color-hover-default: light-dark(#f4f4f4, #3e3e3e);\n  --xy-controls-button-color-default: light-dark(CanvasText, #f8f8f8);\n  --xy-controls-button-color-hover-default: light-dark(CanvasText, #fff);\n  --xy-controls-button-border-color-default: light-dark(#eee, #5b5b5b);\n  --xy-controls-box-shadow-default: 0 0 2px 1px rgba(0, 0, 0, 0.08);\n\n  --xy-edge-label-background-color-default: light-dark(#ffffff, #141414);\n  --xy-edge-label-color-default: light-dark(CanvasText, #f8f8f8);\n  --xy-resize-background-color-default: #3367d9;\n}\n\n[data-theme='dark'] .react-flow,\n.dark .react-flow {\n  color-scheme: dark;\n}\n\n[data-theme='light'] .react-flow,\n.light .react-flow {\n  color-scheme: light;\n}\n\n/* forceColorMode: these must come last to override the theme */\n.react-flow.dark {\n  color-scheme: dark;\n}\n\n.react-flow.light {\n  color-scheme: light;\n}\n\n.react-flow__background {\n  background-color: var(--xy-background-color-props, var(--xy-background-color, var(--xy-background-color-default)));\n  pointer-events: none;\n  z-index: -1;\n}\n\n.react-flow__container {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  top: 0;\n  left: 0;\n}\n\n.react-flow__pane {\n  z-index: 1;\n  touch-action: none;\n}\n\n  /* Keep cursor changes off the pane so they aren't inherited by the entire flow.\n   * A pseudo-element still targets the pane for pointer and mouse events. */\n  .react-flow__pane::before {\n    content: '';\n    position: absolute;\n    inset: 0;\n  }\n\n  .react-flow__pane.draggable::before {\n    cursor: grab;\n  }\n\n  .react-flow__pane.dragging::before {\n    cursor: grabbing;\n  }\n\n  /* selection uses pointer capture on the pane, so the cursor has to be on the pane itself */\n  .react-flow__pane.selection,\n  .react-flow__pane.selection::before {\n    cursor: pointer;\n  }\n\n.react-flow__viewport {\n  transform-origin: 0 0;\n  z-index: 2;\n  pointer-events: none;\n}\n\n.react-flow__renderer {\n  z-index: 4;\n}\n\n.react-flow__selection {\n  z-index: 6;\n}\n\n.react-flow__nodesselection-rect:focus,\n.react-flow__nodesselection-rect:focus-visible {\n  outline: none;\n}\n\n.react-flow__edge-path {\n  stroke: var(--xy-edge-stroke, var(--xy-edge-stroke-default));\n  stroke-width: var(--xy-edge-stroke-width, var(--xy-edge-stroke-width-default));\n  fill: none;\n}\n\n.react-flow__connection-path {\n  stroke: var(--xy-connectionline-stroke, var(--xy-connectionline-stroke-default));\n  stroke-width: var(--xy-connectionline-stroke-width, var(--xy-connectionline-stroke-width-default));\n  fill: none;\n}\n\n.react-flow .react-flow__edges {\n  position: absolute;\n}\n\n  .react-flow .react-flow__edges svg {\n    overflow: visible;\n    position: absolute;\n    pointer-events: none;\n  }\n\n.react-flow__edge {\n  pointer-events: visibleStroke;\n}\n\n  .react-flow__edge.selectable {\n    cursor: pointer;\n  }\n\n  .react-flow__edge.animated path {\n    stroke-dasharray: 5;\n    animation: dashdraw 0.5s linear infinite;\n  }\n\n  .react-flow__edge.animated path.react-flow__edge-interaction {\n    stroke-dasharray: none;\n    animation: none;\n  }\n\n  .react-flow__edge.inactive {\n    pointer-events: none;\n  }\n\n  .react-flow__edge.selected,\n  .react-flow__edge:focus,\n  .react-flow__edge:focus-visible {\n    outline: none;\n  }\n\n  .react-flow__edge.selected .react-flow__edge-path,\n  .react-flow__edge.selectable:focus .react-flow__edge-path,\n  .react-flow__edge.selectable:focus-visible .react-flow__edge-path {\n    stroke: var(--xy-edge-stroke-selected, var(--xy-edge-stroke-selected-default));\n  }\n\n  .react-flow__edge-textwrapper {\n    pointer-events: all;\n  }\n\n  .react-flow__edge .react-flow__edge-text {\n    pointer-events: none;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n            user-select: none;\n  }\n\n/* Arrowhead marker styles - use CSS custom properties as default */\n.react-flow__arrowhead polyline {\n  stroke: var(--xy-edge-stroke, var(--xy-edge-stroke-default));\n}\n\n.react-flow__arrowhead polyline.arrowclosed {\n  fill: var(--xy-edge-stroke, var(--xy-edge-stroke-default));\n}\n\n.react-flow__connection {\n  pointer-events: none;\n}\n\n  .react-flow__connection .animated {\n    stroke-dasharray: 5;\n    animation: dashdraw 0.5s linear infinite;\n  }\n\nsvg.react-flow__connectionline {\n  z-index: 1001;\n  overflow: visible;\n  position: absolute;\n}\n\n.react-flow__nodes {\n  pointer-events: none;\n  transform-origin: 0 0;\n}\n\n.react-flow__node {\n  position: absolute;\n  -webkit-user-select: none;\n     -moz-user-select: none;\n          user-select: none;\n  pointer-events: all;\n  transform-origin: 0 0;\n  box-sizing: border-box;\n  cursor: default;\n}\n\n  .react-flow__node.selectable {\n    cursor: pointer;\n  }\n\n  .react-flow__node.draggable {\n    cursor: grab;\n    pointer-events: all;\n  }\n\n    .react-flow__node.draggable.dragging {\n      cursor: grabbing;\n    }\n\n.react-flow__nodesselection {\n  z-index: 3;\n  transform-origin: left top;\n  pointer-events: none;\n}\n\n  .react-flow__nodesselection-rect {\n    position: absolute;\n    pointer-events: all;\n    cursor: grab;\n  }\n\n.react-flow__handle {\n  position: absolute;\n  pointer-events: none;\n  min-width: 5px;\n  min-height: 5px;\n  width: 6px;\n  height: 6px;\n  background-color: var(--xy-handle-background-color, var(--xy-handle-background-color-default));\n  border: 1px solid var(--xy-handle-border-color, var(--xy-handle-border-color-default));\n  border-radius: 100%;\n}\n\n  .react-flow__handle.connectingfrom {\n    pointer-events: all;\n  }\n\n  .react-flow__handle.connectionindicator {\n    pointer-events: all;\n    cursor: crosshair;\n  }\n\n  .react-flow__handle-bottom {\n    top: auto;\n    left: 50%;\n    bottom: 0;\n    transform: translate(-50%, 50%);\n  }\n\n  .react-flow__handle-top {\n    top: 0;\n    left: 50%;\n    transform: translate(-50%, -50%);\n  }\n\n  .react-flow__handle-left {\n    top: 50%;\n    left: 0;\n    transform: translate(-50%, -50%);\n  }\n\n  .react-flow__handle-right {\n    top: 50%;\n    right: 0;\n    transform: translate(50%, -50%);\n  }\n\n.react-flow__edgeupdater {\n  cursor: move;\n  pointer-events: all;\n}\n\n.react-flow__pane.selection .react-flow__panel {\n  pointer-events: none;\n}\n\n.react-flow__panel {\n  position: absolute;\n  z-index: 5;\n  margin: 15px;\n}\n\n  .react-flow__panel.top {\n    top: 0;\n  }\n\n  .react-flow__panel.bottom {\n    bottom: 0;\n  }\n    .react-flow__panel.top.center, .react-flow__panel.bottom.center {\n      left: 50%;\n      transform: translateX(-15px) translateX(-50%);\n    }\n\n  .react-flow__panel.left {\n    left: 0;\n  }\n\n  .react-flow__panel.right {\n    right: 0;\n  }\n    .react-flow__panel.left.center, .react-flow__panel.right.center {\n      top: 50%;\n      transform: translateY(-15px) translateY(-50%);\n    }\n\n.react-flow__attribution {\n  font-size: 10px;\n  background: var(--xy-attribution-background-color, var(--xy-attribution-background-color-default));\n  padding: 2px 3px;\n  margin: 0;\n  -webkit-user-select: none;\n     -moz-user-select: none;\n          user-select: none;\n}\n\n  .react-flow__attribution a {\n    text-decoration: none;\n    color: #999;\n  }\n\n@keyframes dashdraw {\n  from {\n    stroke-dashoffset: 10;\n  }\n}\n\n.react-flow__edgelabel-renderer {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  -webkit-user-select: none;\n     -moz-user-select: none;\n          user-select: none;\n  left: 0;\n  top: 0;\n}\n\n.react-flow__viewport-portal {\n  position: absolute;\n  width: 100%;\n  height: 100%;\n  left: 0;\n  top: 0;\n  -webkit-user-select: none;\n     -moz-user-select: none;\n          user-select: none;\n}\n\n.react-flow__minimap {\n  background: var(\n    --xy-minimap-background-color-props,\n    var(--xy-minimap-background-color, var(--xy-minimap-background-color-default))\n  );\n}\n\n  .react-flow__minimap-svg {\n    display: block;\n  }\n\n  .react-flow__minimap-mask {\n    fill: var(\n      --xy-minimap-mask-background-color-props,\n      var(--xy-minimap-mask-background-color, var(--xy-minimap-mask-background-color-default))\n    );\n    stroke: var(\n      --xy-minimap-mask-stroke-color-props,\n      var(--xy-minimap-mask-stroke-color, var(--xy-minimap-mask-stroke-color-default))\n    );\n    stroke-width: var(\n      --xy-minimap-mask-stroke-width-props,\n      var(--xy-minimap-mask-stroke-width, var(--xy-minimap-mask-stroke-width-default))\n    );\n  }\n\n  .react-flow__minimap-node {\n    fill: var(\n      --xy-minimap-node-background-color-props,\n      var(--xy-minimap-node-background-color, var(--xy-minimap-node-background-color-default))\n    );\n    stroke: var(\n      --xy-minimap-node-stroke-color-props,\n      var(--xy-minimap-node-stroke-color, var(--xy-minimap-node-stroke-color-default))\n    );\n    stroke-width: var(\n      --xy-minimap-node-stroke-width-props,\n      var(--xy-minimap-node-stroke-width, var(--xy-minimap-node-stroke-width-default))\n    );\n  }\n  .react-flow__background-pattern.dots {\n    fill: var(\n      --xy-background-pattern-color-props,\n      var(--xy-background-pattern-color, var(--xy-background-pattern-dots-color-default))\n    );\n  }\n\n  .react-flow__background-pattern.lines {\n    stroke: var(\n      --xy-background-pattern-color-props,\n      var(--xy-background-pattern-color, var(--xy-background-pattern-lines-color-default))\n    );\n  }\n\n  .react-flow__background-pattern.cross {\n    stroke: var(\n      --xy-background-pattern-color-props,\n      var(--xy-background-pattern-color, var(--xy-background-pattern-cross-color-default))\n    );\n  }\n\n.react-flow__controls {\n  display: flex;\n  flex-direction: column;\n  box-shadow: var(--xy-controls-box-shadow, var(--xy-controls-box-shadow-default));\n}\n\n  .react-flow__controls.horizontal {\n    flex-direction: row;\n  }\n\n  .react-flow__controls-button {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    height: 26px;\n    width: 26px;\n    padding: 4px;\n    border: none;\n    background: var(--xy-controls-button-background-color, var(--xy-controls-button-background-color-default));\n    border-bottom: 1px solid\n      var(\n        --xy-controls-button-border-color-props,\n        var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default))\n      );\n    color: var(\n      --xy-controls-button-color-props,\n      var(--xy-controls-button-color, var(--xy-controls-button-color-default))\n    );\n    cursor: pointer;\n    -webkit-user-select: none;\n       -moz-user-select: none;\n            user-select: none;\n  }\n\n    .react-flow__controls-button svg {\n      width: 100%;\n      max-width: 12px;\n      max-height: 12px;\n      fill: currentColor;\n    }\n}\n\n@layer xyflow {\n    .react-flow__edge.updating .react-flow__edge-path {\n      stroke: #777;\n    }\n\n  .react-flow__edge-text {\n    font-size: 10px;\n  }\n  .react-flow__node.selectable:focus,\n  .react-flow__node.selectable:focus-visible {\n    outline: none;\n  }\n\n.react-flow__node-input,\n.react-flow__node-default,\n.react-flow__node-output,\n.react-flow__node-group {\n  padding: 10px;\n  border-radius: var(--xy-node-border-radius, var(--xy-node-border-radius-default));\n  width: 150px;\n  font-size: 12px;\n  color: var(--xy-node-color, var(--xy-node-color-default));\n  text-align: center;\n  border: var(--xy-node-border, var(--xy-node-border-default));\n  background-color: var(--xy-node-background-color, var(--xy-node-background-color-default));\n}\n    .react-flow__node-input.selectable:hover, .react-flow__node-default.selectable:hover, .react-flow__node-output.selectable:hover, .react-flow__node-group.selectable:hover {\n      box-shadow: var(--xy-node-boxshadow-hover, var(--xy-node-boxshadow-hover-default));\n    }\n\n    .react-flow__node-input.selectable.selected,\n    .react-flow__node-input.selectable:focus,\n    .react-flow__node-input.selectable:focus-visible,\n    .react-flow__node-default.selectable.selected,\n    .react-flow__node-default.selectable:focus,\n    .react-flow__node-default.selectable:focus-visible,\n    .react-flow__node-output.selectable.selected,\n    .react-flow__node-output.selectable:focus,\n    .react-flow__node-output.selectable:focus-visible,\n    .react-flow__node-group.selectable.selected,\n    .react-flow__node-group.selectable:focus,\n    .react-flow__node-group.selectable:focus-visible {\n      box-shadow: var(--xy-node-boxshadow-selected, var(--xy-node-boxshadow-selected-default));\n    }\n\n.react-flow__node-group {\n  background-color: var(--xy-node-group-background-color, var(--xy-node-group-background-color-default));\n}\n\n.react-flow__nodesselection-rect,\n.react-flow__selection {\n  background: var(--xy-selection-background-color, var(--xy-selection-background-color-default));\n  border: var(--xy-selection-border, var(--xy-selection-border-default));\n}\n\n  .react-flow__nodesselection-rect:focus,\n  .react-flow__nodesselection-rect:focus-visible,\n  .react-flow__selection:focus,\n  .react-flow__selection:focus-visible {\n    outline: none;\n  }\n\n    .react-flow__controls-button:hover {\n      background: var(\n        --xy-controls-button-background-color-hover-props,\n        var(--xy-controls-button-background-color-hover, var(--xy-controls-button-background-color-hover-default))\n      );\n      color: var(\n        --xy-controls-button-color-hover-props,\n        var(--xy-controls-button-color-hover, var(--xy-controls-button-color-hover-default))\n      );\n    }\n\n    .react-flow__controls-button:disabled {\n      pointer-events: none;\n    }\n\n      .react-flow__controls-button:disabled svg {\n        fill-opacity: 0.4;\n      }\n\n  .react-flow__controls-button:last-child {\n    border-bottom: none;\n  }\n\n  .react-flow__controls.horizontal .react-flow__controls-button {\n    border-bottom: none;\n    border-right: 1px solid\n      var(\n        --xy-controls-button-border-color-props,\n        var(--xy-controls-button-border-color, var(--xy-controls-button-border-color-default))\n      );\n  }\n\n  .react-flow__controls.horizontal .react-flow__controls-button:last-child {\n    border-right: none;\n  }\n}\n\n@layer xyflow {\n\n.react-flow__resize-control {\n  position: absolute;\n}\n\n.react-flow__resize-control.left,\n.react-flow__resize-control.right {\n  cursor: ew-resize;\n}\n\n.react-flow__resize-control.top,\n.react-flow__resize-control.bottom {\n  cursor: ns-resize;\n}\n\n.react-flow__resize-control.top.left,\n.react-flow__resize-control.bottom.right {\n  cursor: nwse-resize;\n}\n\n.react-flow__resize-control.bottom.left,\n.react-flow__resize-control.top.right {\n  cursor: nesw-resize;\n}\n\n/* handle styles */\n.react-flow__resize-control.handle {\n  width: 5px;\n  height: 5px;\n  border: 1px solid #fff;\n  border-radius: 1px;\n  background-color: var(--xy-resize-background-color, var(--xy-resize-background-color-default));\n  translate: -50% -50%;\n}\n\n.react-flow__resize-control.handle.left {\n  left: 0;\n  top: 50%;\n}\n.react-flow__resize-control.handle.right {\n  left: 100%;\n  top: 50%;\n}\n.react-flow__resize-control.handle.top {\n  left: 50%;\n  top: 0;\n}\n.react-flow__resize-control.handle.bottom {\n  left: 50%;\n  top: 100%;\n}\n.react-flow__resize-control.handle.top.left {\n  left: 0;\n}\n.react-flow__resize-control.handle.bottom.left {\n  left: 0;\n}\n.react-flow__resize-control.handle.top.right {\n  left: 100%;\n}\n.react-flow__resize-control.handle.bottom.right {\n  left: 100%;\n}\n\n/* line styles */\n.react-flow__resize-control.line {\n  border-color: var(--xy-resize-background-color, var(--xy-resize-background-color-default));\n  border-width: 0;\n  border-style: solid;\n}\n\n.react-flow__resize-control.line.left,\n.react-flow__resize-control.line.right {\n  width: 1px;\n  transform: translate(-50%, 0);\n  top: 0;\n  height: 100%;\n}\n\n.react-flow__resize-control.line.left {\n  left: 0;\n  border-left-width: 1px;\n}\n\n.react-flow__resize-control.line.right {\n  left: 100%;\n  border-right-width: 1px;\n}\n\n.react-flow__resize-control.line.top,\n.react-flow__resize-control.line.bottom {\n  height: 1px;\n  transform: translate(0, -50%);\n  left: 0;\n  width: 100%;\n}\n\n.react-flow__resize-control.line.top {\n  top: 0;\n  border-top-width: 1px;\n}\n\n.react-flow__resize-control.line.bottom {\n  border-bottom-width: 1px;\n  top: 100%;\n}\n}\n\n@layer xyflow {\n  .react-flow__edge-textbg {\n    fill: var(--xy-edge-label-background-color, var(--xy-edge-label-background-color-default));\n  }\n\n  .react-flow__edge-text {\n    fill: var(--xy-edge-label-color, var(--xy-edge-label-color-default));\n  }\n}\n";
		//#endregion
		//#region src/client/styles.css?raw
		var styles_default = "/* vt-wireframe v2 — strictly scoped under .wf-root */\n\n.wf-root {\n  --wf-bg: var(--bg-canvas, #f4f5f7);\n  --wf-surface: var(--bg-surface, #ffffff);\n  --wf-surface-subtle: var(--bg-subtle, #f8f9fb);\n  --wf-surface-hover: var(--bg-hover, #f0f2f5);\n  --wf-border: var(--border-default, #e2e5ea);\n  --wf-border-strong: var(--border-strong, #cbd1da);\n  --wf-text: var(--text-primary, #181a1f);\n  --wf-text-muted: var(--text-secondary, #5f6672);\n  --wf-text-faint: var(--text-tertiary, #8c93a0);\n  --wf-accent: var(--accent-primary, #2563eb);\n  --wf-accent-soft: color-mix(in srgb, var(--wf-accent) 11%, transparent);\n  --wf-accent-hover: #1d4ed8;\n  --wf-component: #7c3aed;\n  --wf-component-soft: rgba(124, 58, 237, 0.1);\n  --wf-danger: #dc2626;\n  --wf-danger-soft: rgba(220, 38, 38, 0.1);\n  --wf-success: #059669;\n  --wf-radius: 6px;\n  --wf-radius-sm: 4px;\n  --wf-shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.06);\n  --wf-shadow-md: 0 6px 20px rgba(15, 23, 42, 0.09), 0 1px 3px rgba(15, 23, 42, 0.06);\n  --wf-font: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif;\n  --wf-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  height: 100%;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n  background: var(--wf-bg);\n  color: var(--wf-text);\n  font-family: var(--wf-font);\n  font-size: 12px;\n  line-height: 1.4;\n  box-sizing: border-box;\n}\n\n.wf-root *,\n.wf-root *::before,\n.wf-root *::after {\n  box-sizing: border-box;\n}\n\n/* Toolbar */\n.wf-toolbar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 8px;\n  background: var(--wf-surface);\n  border-bottom: 1px solid var(--wf-border);\n  flex: 0 0 auto;\n  z-index: 20;\n}\n\n.wf-toolbar-group {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-width: 0;\n}\n\n.wf-toolbar-spacer {\n  flex: 1 1 auto;\n  min-width: 4px;\n}\n\n.wf-toolbar-divider {\n  width: 1px;\n  height: 18px;\n  background: var(--wf-border);\n  margin: 0 2px;\n}\n\n.wf-btn {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  height: 26px;\n  padding: 0 8px;\n  border: 1px solid var(--wf-border);\n  border-radius: var(--wf-radius-sm);\n  background: var(--wf-surface);\n  color: var(--wf-text);\n  font-family: inherit;\n  font-size: 11.5px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: background 120ms ease, border-color 120ms ease, color 120ms ease;\n}\n\n.wf-btn:hover:not(:disabled) {\n  background: var(--wf-surface-hover);\n  border-color: var(--wf-border-strong);\n}\n\n.wf-btn:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n.wf-btn-icon {\n  width: 26px;\n  padding: 0;\n}\n\n.wf-btn-sm {\n  height: 22px;\n  padding: 0 6px;\n  font-size: 11px;\n}\n\n.wf-btn-primary {\n  background: var(--wf-accent);\n  border-color: var(--wf-accent);\n  color: #fff;\n}\n\n.wf-btn-primary:hover:not(:disabled) {\n  background: var(--wf-accent-hover);\n  border-color: var(--wf-accent-hover);\n}\n\n.wf-btn-active {\n  background: var(--wf-accent-soft);\n  border-color: color-mix(in srgb, var(--wf-accent) 40%, transparent);\n  color: var(--wf-accent);\n}\n\n.wf-btn-danger {\n  color: var(--wf-danger);\n}\n\n.wf-btn-danger:hover:not(:disabled) {\n  background: var(--wf-danger-soft);\n  border-color: color-mix(in srgb, var(--wf-danger) 40%, transparent);\n}\n\n.wf-segmented {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px;\n  background: var(--wf-surface-subtle);\n  border: 1px solid var(--wf-border);\n  border-radius: var(--wf-radius);\n  gap: 2px;\n}\n\n.wf-segmented-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  height: 22px;\n  padding: 0 8px;\n  border: 0;\n  border-radius: var(--wf-radius-sm);\n  background: transparent;\n  color: var(--wf-text-muted);\n  font-family: inherit;\n  font-size: 11.5px;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.wf-segmented-btn:hover {\n  color: var(--wf-text);\n}\n\n.wf-segmented-btn.is-active {\n  background: var(--wf-surface);\n  color: var(--wf-text);\n  box-shadow: var(--wf-shadow-sm);\n}\n\n.wf-select,\n.wf-input,\n.wf-textarea {\n  height: 26px;\n  padding: 0 7px;\n  border: 1px solid var(--wf-border);\n  border-radius: var(--wf-radius-sm);\n  background: var(--wf-surface);\n  color: var(--wf-text);\n  font-family: inherit;\n  font-size: 11.5px;\n  outline: none;\n  min-width: 0;\n}\n\n.wf-select:focus,\n.wf-input:focus,\n.wf-textarea:focus {\n  border-color: var(--wf-accent);\n  box-shadow: 0 0 0 2px var(--wf-accent-soft);\n}\n\n.wf-textarea {\n  height: auto;\n  min-height: 54px;\n  padding: 5px 7px;\n  resize: vertical;\n  line-height: 1.4;\n}\n\n.wf-project-select {\n  max-width: 170px;\n  font-weight: 600;\n}\n\n.wf-save-badge {\n  font-size: 10.5px;\n  color: var(--wf-text-faint);\n  padding: 0 4px;\n  white-space: nowrap;\n}\n\n.wf-save-badge.is-saving {\n  color: var(--wf-accent);\n}\n\n.wf-save-badge.is-error {\n  color: var(--wf-danger);\n}\n\n.wf-dropdown-wrap {\n  position: relative;\n  display: inline-flex;\n}\n\n.wf-dropdown-menu {\n  position: absolute;\n  top: calc(100% + 4px);\n  right: 0;\n  min-width: 190px;\n  background: var(--wf-surface);\n  border: 1px solid var(--wf-border);\n  border-radius: var(--wf-radius);\n  box-shadow: var(--wf-shadow-md);\n  padding: 4px;\n  z-index: 60;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.wf-dropdown-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  width: 100%;\n  padding: 6px 8px;\n  border: 0;\n  border-radius: var(--wf-radius-sm);\n  background: transparent;\n  color: var(--wf-text);\n  font-family: inherit;\n  font-size: 11.5px;\n  text-align: left;\n  cursor: pointer;\n}\n\n.wf-dropdown-item:hover:not(:disabled) {\n  background: var(--wf-surface-hover);\n}\n\n.wf-dropdown-item:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n.wf-dropdown-hint {\n  font-size: 10.5px;\n  color: var(--wf-text-faint);\n}\n\n/* Status / Error Banner */\n.wf-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 5px 10px;\n  font-size: 11.5px;\n  background: #fef2f2;\n  border-bottom: 1px solid #fecaca;\n  color: #991b1b;\n  flex: 0 0 auto;\n}\n\n/* Main Workspace */\n.wf-workspace {\n  position: relative;\n  display: flex;\n  flex: 1 1 auto;\n  min-width: 0;\n  min-height: 0;\n  overflow: hidden;\n}\n\n.wf-panel {\n  display: flex;\n  flex-direction: column;\n  background: var(--wf-surface);\n  min-width: 0;\n  min-height: 0;\n  flex: 0 0 auto;\n  z-index: 10;\n}\n\n.wf-panel-left {\n  width: 244px;\n  border-right: 1px solid var(--wf-border);\n}\n\n.wf-panel-right {\n  width: 272px;\n  border-left: 1px solid var(--wf-border);\n}\n\n.wf-panel-tabs {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  padding: 4px 6px 0;\n  border-bottom: 1px solid var(--wf-border);\n  flex: 0 0 auto;\n}\n\n.wf-panel-tab {\n  flex: 1 1 0;\n  padding: 6px 4px;\n  border: 0;\n  border-bottom: 2px solid transparent;\n  background: transparent;\n  color: var(--wf-text-muted);\n  font-family: inherit;\n  font-size: 11px;\n  font-weight: 600;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.wf-panel-tab:hover {\n  color: var(--wf-text);\n}\n\n.wf-panel-tab.is-active {\n  color: var(--wf-accent);\n  border-bottom-color: var(--wf-accent);\n}\n\n.wf-panel-scroll {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 8px;\n}\n\n.wf-panel-empty {\n  padding: 16px 8px;\n  text-align: center;\n  color: var(--wf-text-faint);\n  font-size: 11.5px;\n}\n\n/* Layer Tree */\n.wf-tree-row {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  min-height: 24px;\n  padding: 2px 6px;\n  border-radius: var(--wf-radius-sm);\n  cursor: pointer;\n  color: var(--wf-text);\n  user-select: none;\n}\n\n.wf-tree-row:hover {\n  background: var(--wf-surface-hover);\n}\n\n.wf-tree-row.is-selected {\n  background: var(--wf-accent-soft);\n  color: var(--wf-accent);\n}\n\n.wf-tree-row.is-component {\n  color: var(--wf-component);\n}\n\n.wf-tree-row.is-component.is-selected {\n  background: var(--wf-component-soft);\n  color: var(--wf-component);\n}\n\n.wf-tree-row.is-hidden {\n  opacity: 0.45;\n}\n\n.wf-tree-toggle {\n  width: 14px;\n  height: 14px;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  color: var(--wf-text-faint);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex: 0 0 auto;\n}\n\n.wf-tree-label {\n  flex: 1 1 auto;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 11.5px;\n}\n\n.wf-tree-badge {\n  font-size: 9.5px;\n  font-weight: 600;\n  padding: 1px 4px;\n  border-radius: 3px;\n  background: var(--wf-surface-subtle);\n  color: var(--wf-text-faint);\n  border: 1px solid var(--wf-border);\n  text-transform: uppercase;\n  letter-spacing: 0.02em;\n  flex: 0 0 auto;\n}\n\n.wf-tree-badge.is-component {\n  background: var(--wf-component-soft);\n  border-color: rgba(124, 58, 237, 0.25);\n  color: var(--wf-component);\n}\n\n.wf-tree-eye {\n  width: 18px;\n  height: 18px;\n  padding: 0;\n  border: 0;\n  border-radius: 3px;\n  background: transparent;\n  color: var(--wf-text-faint);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  opacity: 0;\n  flex: 0 0 auto;\n}\n\n.wf-tree-row:hover .wf-tree-eye,\n.wf-tree-row.is-hidden .wf-tree-eye {\n  opacity: 1;\n}\n\n.wf-tree-eye:hover {\n  background: rgba(0, 0, 0, 0.06);\n  color: var(--wf-text);\n}\n\n/* Assets List */\n.wf-asset-card {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 8px;\n  margin-bottom: 6px;\n  border: 1px solid var(--wf-border);\n  border-radius: var(--wf-radius);\n  background: var(--wf-surface-subtle);\n}\n\n.wf-asset-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n}\n\n.wf-asset-name {\n  font-weight: 600;\n  font-size: 12px;\n  color: var(--wf-component);\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.wf-asset-meta {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n\n.wf-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  padding: 1px 5px;\n  border-radius: 3px;\n  background: var(--wf-surface);\n  border: 1px solid var(--wf-border);\n  color: var(--wf-text-muted);\n  font-size: 10px;\n  font-weight: 500;\n}\n\n.wf-chip-component {\n  background: var(--wf-component-soft);\n  border-color: rgba(124, 58, 237, 0.28);\n  color: var(--wf-component);\n}\n\n.wf-chip-accent {\n  background: var(--wf-accent-soft);\n  border-color: color-mix(in srgb, var(--wf-accent) 28%, transparent);\n  color: var(--wf-accent);\n}\n\n/* Tokens List */\n.wf-token-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  margin-bottom: 8px;\n}\n\n.wf-token-group {\n  margin-bottom: 10px;\n}\n\n.wf-token-group-title {\n  font-size: 10px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  color: var(--wf-text-faint);\n  margin: 0 0 4px 2px;\n}\n\n.wf-token-row {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px;\n  border-radius: var(--wf-radius-sm);\n  margin-bottom: 3px;\n  border: 1px solid transparent;\n}\n\n.wf-token-row:hover {\n  background: var(--wf-surface-subtle);\n  border-color: var(--wf-border);\n}\n\n.wf-token-name {\n  flex: 1 1 auto;\n  min-width: 0;\n  font-family: var(--wf-mono);\n  font-size: 10.5px;\n  color: var(--wf-text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.wf-token-swatch {\n  width: 22px;\n  height: 22px;\n  padding: 0;\n  border: 1px solid var(--wf-border-strong);\n  border-radius: 4px;\n  cursor: pointer;\n  background: none;\n  flex: 0 0 auto;\n}\n\n.wf-token-input {\n  width: 78px;\n  height: 22px;\n  font-family: var(--wf-mono);\n  font-size: 10.5px;\n  padding: 0 5px;\n}\n\n.wf-token-add-form {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 8px;\n  border: 1px dashed var(--wf-border-strong);\n  border-radius: var(--wf-radius);\n  background: var(--wf-surface-subtle);\n  margin-top: 8px;\n}\n\n/* Canvas Area */\n.wf-canvas-wrap {\n  position: relative;\n  flex: 1 1 auto;\n  min-width: 0;\n  min-height: 0;\n  background: var(--wf-bg);\n}\n\n.wf-root .react-flow {\n  background: var(--wf-bg);\n}\n\n.wf-root .react-flow__controls {\n  border: 1px solid var(--wf-border);\n  border-radius: var(--wf-radius);\n  box-shadow: var(--wf-shadow-sm);\n  overflow: hidden;\n}\n\n.wf-root .react-flow__controls-button {\n  background: var(--wf-surface);\n  border-bottom-color: var(--wf-border);\n  color: var(--wf-text);\n}\n\n.wf-root .react-flow__controls-button:hover {\n  background: var(--wf-surface-hover);\n}\n\n.wf-root .react-flow__minimap {\n  background: var(--wf-surface);\n  border: 1px solid var(--wf-border);\n  border-radius: var(--wf-radius);\n  box-shadow: var(--wf-shadow-sm);\n}\n\n/* Artboard Node */\n.wf-artboard {\n  display: flex;\n  flex-direction: column;\n  background: transparent;\n  user-select: none;\n}\n\n.wf-artboard-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 5px 8px;\n  margin-bottom: 6px;\n  border-radius: var(--wf-radius);\n  background: rgba(255, 255, 255, 0.9);\n  border: 1px solid var(--wf-border);\n  box-shadow: var(--wf-shadow-sm);\n  cursor: grab;\n}\n\n.wf-artboard-header:active {\n  cursor: grabbing;\n}\n\n.wf-artboard.is-selected .wf-artboard-header {\n  border-color: var(--wf-accent);\n  box-shadow: 0 0 0 2px var(--wf-accent-soft);\n}\n\n.wf-artboard-title {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n\n.wf-artboard-name {\n  font-weight: 600;\n  font-size: 12px;\n  color: var(--wf-text);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.wf-artboard-size {\n  font-family: var(--wf-mono);\n  font-size: 10.5px;\n  color: var(--wf-text-faint);\n  white-space: nowrap;\n}\n\n.wf-artboard-body {\n  position: relative;\n  overflow: hidden;\n  border-radius: 10px;\n  border: 1px solid var(--wf-border-strong);\n  box-shadow: var(--wf-shadow-md);\n  background: #ffffff;\n}\n\n.wf-artboard.is-selected .wf-artboard-body {\n  border-color: var(--wf-accent);\n  box-shadow: 0 0 0 2px var(--wf-accent), var(--wf-shadow-md);\n}\n\n/* Skeleton shimmer when generating */\n@keyframes wf-shimmer {\n  0% { background-position: -200% 0; }\n  100% { background-position: 200% 0; }\n}\n\n.wf-skeleton-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  padding: 20px;\n  width: 100%;\n  height: 100%;\n  background: #ffffff;\n}\n\n.wf-skeleton-bar {\n  border-radius: 8px;\n  background: linear-gradient(90deg, #eef0f4 25%, #f8f9fb 50%, #eef0f4 75%);\n  background-size: 200% 100%;\n  animation: wf-shimmer 1.4s ease-in-out infinite;\n}\n\n.wf-skeleton-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 4px 10px;\n  border-radius: 999px;\n  background: var(--wf-accent-soft);\n  color: var(--wf-accent);\n  font-size: 11px;\n  font-weight: 600;\n  width: fit-content;\n}\n\n/* ComponentSet Node */\n.wf-compset {\n  display: flex;\n  flex-direction: column;\n  min-width: 280px;\n}\n\n.wf-compset-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 6px 10px;\n  margin-bottom: 6px;\n  border-radius: var(--wf-radius);\n  background: #faf7ff;\n  border: 1px solid rgba(124, 58, 237, 0.35);\n  box-shadow: var(--wf-shadow-sm);\n  cursor: grab;\n}\n\n.wf-compset-header:active {\n  cursor: grabbing;\n}\n\n.wf-compset.is-selected .wf-compset-header {\n  border-color: var(--wf-component);\n  box-shadow: 0 0 0 2px var(--wf-component-soft);\n}\n\n.wf-compset-name {\n  font-weight: 700;\n  font-size: 12.5px;\n  color: var(--wf-component);\n}\n\n.wf-compset-body {\n  padding: 16px;\n  border-radius: 10px;\n  border: 1.5px dashed rgba(124, 58, 237, 0.45);\n  background: rgba(255, 255, 255, 0.92);\n  box-shadow: var(--wf-shadow-sm);\n}\n\n.wf-variant-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 16px;\n  align-items: flex-start;\n}\n\n.wf-variant-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  padding: 10px;\n  border-radius: 8px;\n  border: 1px solid var(--wf-border);\n  background: #ffffff;\n  cursor: pointer;\n}\n\n.wf-variant-cell:hover {\n  border-color: rgba(124, 58, 237, 0.5);\n}\n\n.wf-variant-cell.is-selected {\n  border-color: var(--wf-component);\n  box-shadow: 0 0 0 2px var(--wf-component-soft);\n}\n\n.wf-variant-label {\n  font-family: var(--wf-mono);\n  font-size: 10px;\n  color: var(--wf-text-muted);\n  white-space: nowrap;\n}\n\n/* Scene Renderer nodes */\n.wf-scene-node {\n  position: relative;\n  outline: 1px solid transparent;\n  outline-offset: -1px;\n  transition: outline-color 80ms ease;\n}\n\n.wf-scene-node:hover {\n  outline-color: rgba(37, 99, 235, 0.45);\n}\n\n.wf-scene-node.is-instance:hover {\n  outline-color: rgba(124, 58, 237, 0.55);\n}\n\n.wf-scene-node.is-selected {\n  outline: 2px solid var(--wf-accent) !important;\n  outline-offset: -1px;\n}\n\n.wf-scene-node.is-instance.is-selected {\n  outline: 2px solid var(--wf-component) !important;\n  outline-offset: -1px;\n}\n\n.wf-goto-dot {\n  position: absolute;\n  top: 2px;\n  right: 2px;\n  width: 14px;\n  height: 14px;\n  border-radius: 999px;\n  background: var(--wf-accent);\n  color: #fff;\n  font-size: 9px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  pointer-events: none;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);\n}\n\n.wf-slot-placeholder {\n  border: 1px dashed rgba(124, 58, 237, 0.45);\n  border-radius: 4px;\n  background: rgba(124, 58, 237, 0.04);\n  color: rgba(124, 58, 237, 0.7);\n  font-size: 10px;\n  padding: 4px 6px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n/* Inspector */\n.wf-inspector-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 6px;\n  padding-bottom: 8px;\n  margin-bottom: 8px;\n  border-bottom: 1px solid var(--wf-border);\n}\n\n.wf-inspector-title {\n  font-weight: 700;\n  font-size: 12px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.wf-master-banner {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 8px;\n  margin-bottom: 8px;\n  border-radius: var(--wf-radius-sm);\n  background: var(--wf-component-soft);\n  border: 1px solid rgba(124, 58, 237, 0.3);\n  color: var(--wf-component);\n  font-size: 11px;\n  font-weight: 600;\n}\n\n.wf-section {\n  padding: 8px 0;\n  border-bottom: 1px solid var(--wf-border);\n}\n\n.wf-section:last-child {\n  border-bottom: 0;\n}\n\n.wf-section-title {\n  font-size: 10.5px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--wf-text-muted);\n  margin: 0 0 6px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n}\n\n.wf-field {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  margin-bottom: 7px;\n}\n\n.wf-field:last-child {\n  margin-bottom: 0;\n}\n\n.wf-field-row {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 6px;\n  margin-bottom: 7px;\n}\n\n.wf-field-label {\n  font-size: 10.5px;\n  color: var(--wf-text-muted);\n  font-weight: 500;\n}\n\n.wf-token-field {\n  display: flex;\n  align-items: center;\n  gap: 3px;\n}\n\n.wf-token-field .wf-input {\n  flex: 1 1 auto;\n}\n\n.wf-token-picker-btn {\n  width: 24px;\n  height: 26px;\n  padding: 0;\n  border: 1px solid var(--wf-border);\n  border-radius: var(--wf-radius-sm);\n  background: var(--wf-surface-subtle);\n  color: var(--wf-text-muted);\n  font-family: var(--wf-mono);\n  font-size: 10px;\n  font-weight: 700;\n  cursor: pointer;\n  flex: 0 0 auto;\n}\n\n.wf-token-picker-btn.is-bound {\n  background: var(--wf-accent-soft);\n  border-color: color-mix(in srgb, var(--wf-accent) 45%, transparent);\n  color: var(--wf-accent);\n}\n\n.wf-quick-add {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n\n.wf-override-card {\n  padding: 6px;\n  border: 1px solid var(--wf-border);\n  border-radius: var(--wf-radius-sm);\n  background: var(--wf-surface-subtle);\n  margin-bottom: 6px;\n}\n\n.wf-slot-card {\n  padding: 6px;\n  border: 1px dashed rgba(124, 58, 237, 0.35);\n  border-radius: var(--wf-radius-sm);\n  background: rgba(124, 58, 237, 0.03);\n  margin-bottom: 6px;\n}\n\n.wf-slot-child-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 4px;\n  padding: 3px 5px;\n  background: var(--wf-surface);\n  border: 1px solid var(--wf-border);\n  border-radius: 3px;\n  margin-bottom: 3px;\n  font-size: 11px;\n}\n\n/* Handles */\n.wf-root .wf-handle {\n  width: 8px;\n  height: 8px;\n  border-radius: 999px;\n  background: var(--wf-accent);\n  border: 1.5px solid #fff;\n  opacity: 0;\n  transition: opacity 120ms ease;\n}\n\n.wf-artboard:hover .wf-handle {\n  opacity: 0.8;\n}\n\n/* Preview Overlay */\n.wf-preview-overlay {\n  display: flex;\n  flex-direction: column;\n  flex: 1 1 auto;\n  min-width: 0;\n  min-height: 0;\n  background: #1f2329;\n}\n\n.wf-preview-bar {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  padding: 6px 10px;\n  background: #272c34;\n  border-bottom: 1px solid #383f4a;\n  color: #e5e7eb;\n  flex: 0 0 auto;\n}\n\n.wf-preview-pill {\n  padding: 3px 9px;\n  border-radius: 999px;\n  border: 1px solid #444d59;\n  background: transparent;\n  color: #cbd5e1;\n  font-family: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n}\n\n.wf-preview-pill:hover {\n  background: #343b46;\n  color: #fff;\n}\n\n.wf-preview-pill.is-active {\n  background: var(--wf-accent);\n  border-color: var(--wf-accent);\n  color: #fff;\n}\n\n.wf-preview-stage {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow: auto;\n  display: flex;\n  align-items: flex-start;\n  justify-content: center;\n  padding: 20px;\n}\n\n.wf-preview-frame-shell {\n  background: #fff;\n  border-radius: 10px;\n  box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);\n  overflow: hidden;\n  border: 1px solid #3b4252;\n  max-width: 100%;\n}\n\n.wf-preview-iframe {\n  display: block;\n  border: 0;\n  background: #fff;\n}\n\n/* Modal */\n.wf-modal-backdrop {\n  position: absolute;\n  inset: 0;\n  background: rgba(15, 23, 42, 0.35);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 16px;\n  z-index: 80;\n}\n\n.wf-modal {\n  width: 100%;\n  max-width: 340px;\n  background: var(--wf-surface);\n  border: 1px solid var(--wf-border);\n  border-radius: 10px;\n  box-shadow: var(--wf-shadow-md);\n  padding: 14px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.wf-modal-title {\n  font-size: 13px;\n  font-weight: 700;\n  margin: 0;\n}\n\n.wf-modal-actions {\n  display: flex;\n  justify-content: flex-end;\n  gap: 6px;\n}\n\n/* Empty state */\n.wf-empty-canvas {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  height: 100%;\n  width: 100%;\n  padding: 24px;\n  text-align: center;\n  color: var(--wf-text-muted);\n}\n\n.wf-empty-title {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--wf-text);\n  margin: 0;\n}\n";
		/**
		* Copyright (c) Meta Platforms, Inc. and affiliates.
		*
		* This source code is licensed under the MIT license found in the
		* LICENSE file in the root directory of this source tree.
		*
		* @lightSyntaxTransform
		* @noflow
		* @nolint
		* @preventMunge
		* @preserve-invariant-messages
		*/
		//#endregion
		//#region ../../node_modules/.pnpm/classcat@5.0.5/node_modules/classcat/index.js
		var import_dist = (/* @__PURE__ */ __commonJSMin(((exports, module) => {
			var __create = Object.create;
			var __defProp = Object.defineProperty;
			var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
			var __getOwnPropNames = Object.getOwnPropertyNames;
			var __getProtoOf = Object.getPrototypeOf;
			var __hasOwnProp = Object.prototype.hasOwnProperty;
			var __export = (target, all) => {
				for (var name in all) __defProp(target, name, {
					get: all[name],
					enumerable: true
				});
			};
			var __copyProps = (to, from, except, desc) => {
				if (from && typeof from === "object" || typeof from === "function") {
					for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
						get: () => from[key],
						enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
					});
				}
				return to;
			};
			var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
				value: mod,
				enumerable: true
			}) : target, mod));
			var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
			var index_exports = {};
			__export(index_exports, {
				$dispatcherGuard: () => $dispatcherGuard,
				$makeReadOnly: () => $makeReadOnly,
				$reset: () => $reset,
				$structuralCheck: () => $structuralCheck,
				c: () => c,
				clearRenderCounterRegistry: () => clearRenderCounterRegistry,
				renderCounterRegistry: () => renderCounterRegistry,
				useRenderCounter: () => useRenderCounter
			});
			module.exports = __toCommonJS(index_exports);
			var React$7 = __toESM(require("react"));
			var { useRef, useEffect, isValidElement } = React$7;
			var _a;
			var ReactSecretInternals = (_a = React$7.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE) != null ? _a : React$7.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
			var $empty = Symbol.for("react.memo_cache_sentinel");
			var _a2;
			var c = typeof ((_a2 = React$7.__COMPILER_RUNTIME) == null ? void 0 : _a2.c) === "function" ? React$7.__COMPILER_RUNTIME.c : function c2(size) {
				return React$7.useMemo(() => {
					const $ = new Array(size);
					for (let ii = 0; ii < size; ii++) $[ii] = $empty;
					$[$empty] = true;
					return $;
				}, []);
			};
			var LazyGuardDispatcher = {};
			[
				"readContext",
				"useCallback",
				"useContext",
				"useEffect",
				"useImperativeHandle",
				"useInsertionEffect",
				"useLayoutEffect",
				"useMemo",
				"useReducer",
				"useRef",
				"useState",
				"useDebugValue",
				"useDeferredValue",
				"useTransition",
				"useMutableSource",
				"useSyncExternalStore",
				"useId",
				"unstable_isNewReconciler",
				"getCacheSignal",
				"getCacheForType",
				"useCacheRefresh"
			].forEach((name) => {
				LazyGuardDispatcher[name] = () => {
					throw new Error(`[React] Unexpected React hook call (${name}) from a React compiled function. Check that all hooks are called directly and named according to convention ('use[A-Z]') `);
				};
			});
			var originalDispatcher = null;
			LazyGuardDispatcher["useMemoCache"] = (count) => {
				if (originalDispatcher == null) throw new Error("React Compiler internal invariant violation: unexpected null dispatcher");
				else return originalDispatcher.useMemoCache(count);
			};
			function setCurrent(newDispatcher) {
				ReactSecretInternals.ReactCurrentDispatcher.current = newDispatcher;
				return ReactSecretInternals.ReactCurrentDispatcher.current;
			}
			var guardFrames = [];
			function $dispatcherGuard(kind) {
				const curr = ReactSecretInternals.ReactCurrentDispatcher.current;
				if (kind === 0) {
					guardFrames.push(curr);
					if (guardFrames.length === 1) originalDispatcher = curr;
					if (curr === LazyGuardDispatcher) throw new Error(`[React] Unexpected call to custom hook or component from a React compiled function. Check that (1) all hooks are called directly and named according to convention ('use[A-Z]') and (2) components are returned as JSX instead of being directly invoked.`);
					setCurrent(LazyGuardDispatcher);
				} else if (kind === 1) {
					const lastFrame = guardFrames.pop();
					if (lastFrame == null) throw new Error("React Compiler internal error: unexpected null in guard stack");
					if (guardFrames.length === 0) originalDispatcher = null;
					setCurrent(lastFrame);
				} else if (kind === 2) {
					guardFrames.push(curr);
					setCurrent(originalDispatcher);
				} else if (kind === 3) {
					const lastFrame = guardFrames.pop();
					if (lastFrame == null) throw new Error("React Compiler internal error: unexpected null in guard stack");
					setCurrent(lastFrame);
				} else throw new Error("React Compiler internal error: unreachable block" + kind);
			}
			function $reset($) {
				for (let ii = 0; ii < $.length; ii++) $[ii] = $empty;
			}
			function $makeReadOnly() {
				throw new Error("TODO: implement $makeReadOnly in react-compiler-runtime");
			}
			var renderCounterRegistry = /* @__PURE__ */ new Map();
			function clearRenderCounterRegistry() {
				for (const counters of renderCounterRegistry.values()) counters.forEach((counter) => {
					counter.count = 0;
				});
			}
			function registerRenderCounter(name, val) {
				let counters = renderCounterRegistry.get(name);
				if (counters == null) {
					counters = /* @__PURE__ */ new Set();
					renderCounterRegistry.set(name, counters);
				}
				counters.add(val);
			}
			function removeRenderCounter(name, val) {
				const counters = renderCounterRegistry.get(name);
				if (counters == null) return;
				counters.delete(val);
			}
			function useRenderCounter(name) {
				const val = useRef(null);
				if (val.current != null) val.current.count += 1;
				useEffect(() => {
					if (val.current == null) {
						const counter = { count: 0 };
						registerRenderCounter(name, counter);
						val.current = counter;
					}
					return () => {
						if (val.current !== null) removeRenderCounter(name, val.current);
					};
				});
			}
			var seenErrors = /* @__PURE__ */ new Set();
			function $structuralCheck(oldValue, newValue, variableName, fnName, kind, loc) {
				function error(l, r, path, depth) {
					const str = `${fnName}:${loc} [${kind}] ${variableName}${path} changed from ${l} to ${r} at depth ${depth}`;
					if (seenErrors.has(str)) return;
					seenErrors.add(str);
					console.error(str);
				}
				const depthLimit = 2;
				function recur(oldValue2, newValue2, path, depth) {
					if (depth > depthLimit) return;
					else if (oldValue2 === newValue2) return;
					else if (typeof oldValue2 !== typeof newValue2) error(`type ${typeof oldValue2}`, `type ${typeof newValue2}`, path, depth);
					else if (typeof oldValue2 === "object") {
						const oldArray = Array.isArray(oldValue2);
						const newArray = Array.isArray(newValue2);
						if (oldValue2 === null && newValue2 !== null) error("null", `type ${typeof newValue2}`, path, depth);
						else if (newValue2 === null) error(`type ${typeof oldValue2}`, "null", path, depth);
						else if (oldValue2 instanceof Map) {
							if (!(newValue2 instanceof Map)) error(`Map instance`, `other value`, path, depth);
							else if (oldValue2.size !== newValue2.size) error(`Map instance with size ${oldValue2.size}`, `Map instance with size ${newValue2.size}`, path, depth);
							else for (const [k, v] of oldValue2) if (!newValue2.has(k)) error(`Map instance with key ${k}`, `Map instance without key ${k}`, path, depth);
							else recur(v, newValue2.get(k), `${path}.get(${k})`, depth + 1);
						} else if (newValue2 instanceof Map) error("other value", `Map instance`, path, depth);
						else if (oldValue2 instanceof Set) {
							if (!(newValue2 instanceof Set)) error(`Set instance`, `other value`, path, depth);
							else if (oldValue2.size !== newValue2.size) error(`Set instance with size ${oldValue2.size}`, `Set instance with size ${newValue2.size}`, path, depth);
							else for (const v of newValue2) if (!oldValue2.has(v)) error(`Set instance without element ${v}`, `Set instance with element ${v}`, path, depth);
						} else if (newValue2 instanceof Set) error("other value", `Set instance`, path, depth);
						else if (oldArray || newArray) {
							if (oldArray !== newArray) error(`type ${oldArray ? "array" : "object"}`, `type ${newArray ? "array" : "object"}`, path, depth);
							else if (oldValue2.length !== newValue2.length) error(`array with length ${oldValue2.length}`, `array with length ${newValue2.length}`, path, depth);
							else for (let ii = 0; ii < oldValue2.length; ii++) recur(oldValue2[ii], newValue2[ii], `${path}[${ii}]`, depth + 1);
						} else if (isValidElement(oldValue2) || isValidElement(newValue2)) {
							if (isValidElement(oldValue2) !== isValidElement(newValue2)) error(`type ${isValidElement(oldValue2) ? "React element" : "object"}`, `type ${isValidElement(newValue2) ? "React element" : "object"}`, path, depth);
							else if (oldValue2.type !== newValue2.type) error(`React element of type ${oldValue2.type}`, `React element of type ${newValue2.type}`, path, depth);
							else recur(oldValue2.props, newValue2.props, `[props of ${path}]`, depth + 1);
						} else {
							for (const key in newValue2) if (!(key in oldValue2)) error(`object without key ${key}`, `object with key ${key}`, path, depth);
							for (const key in oldValue2) if (!(key in newValue2)) error(`object with key ${key}`, `object without key ${key}`, path, depth);
							else recur(oldValue2[key], newValue2[key], `${path}.${key}`, depth + 1);
						}
					} else if (typeof oldValue2 === "function") return;
					else if (isNaN(oldValue2) || isNaN(newValue2)) {
						if (isNaN(oldValue2) !== isNaN(newValue2)) error(`${isNaN(oldValue2) ? "NaN" : "non-NaN value"}`, `${isNaN(newValue2) ? "NaN" : "non-NaN value"}`, path, depth);
					} else if (oldValue2 !== newValue2) error(oldValue2, newValue2, path, depth);
				}
				recur(oldValue, newValue, "", 0);
			}
			0 && (module.exports = {
				$dispatcherGuard,
				$makeReadOnly,
				$reset,
				$structuralCheck,
				c,
				clearRenderCounterRegistry,
				renderCounterRegistry,
				useRenderCounter
			});
		})))();
		function cc(names) {
			if (typeof names === "string" || typeof names === "number") return "" + names;
			let out = "";
			if (Array.isArray(names)) {
				for (let i = 0, tmp; i < names.length; i++) if ((tmp = cc(names[i])) !== "") out += (out && " ") + tmp;
			} else for (let k in names) if (names[k]) out += (out && " ") + k;
			return out;
		}
		//#endregion
		//#region ../../node_modules/.pnpm/d3-dispatch@3.0.2/node_modules/d3-dispatch/dist/d3-dispatch.mjs
		var noop = { value: () => {} };
		function dispatch() {
			for (var i = 0, n = arguments.length, _ = {}, t; i < n; ++i) {
				if (!(t = arguments[i] + "") || t in _ || /[\s.]/.test(t)) throw new Error("illegal type: " + t);
				_[t] = [];
			}
			return new Dispatch(_);
		}
		function Dispatch(_) {
			this._ = _;
		}
		function parseTypenames$1(typenames, types) {
			return typenames.trim().split(/^|\s+/).map(function(t) {
				var name = "", i = t.indexOf(".");
				if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
				if (t && !types.hasOwnProperty(t)) throw new Error("unknown type: " + t);
				return {
					type: t,
					name
				};
			});
		}
		Dispatch.prototype = dispatch.prototype = {
			constructor: Dispatch,
			on: function(typename, callback) {
				var _ = this._, T = parseTypenames$1(typename + "", _), t, i = -1, n = T.length;
				if (arguments.length < 2) {
					while (++i < n) if ((t = (typename = T[i]).type) && (t = get$1(_[t], typename.name))) return t;
					return;
				}
				if (callback != null && typeof callback !== "function") throw new Error("invalid callback: " + callback);
				while (++i < n) if (t = (typename = T[i]).type) _[t] = set$1(_[t], typename.name, callback);
				else if (callback == null) for (t in _) _[t] = set$1(_[t], typename.name, null);
				return this;
			},
			copy: function() {
				var copy = {}, _ = this._;
				for (var t in _) copy[t] = _[t].slice();
				return new Dispatch(copy);
			},
			call: function(type, that) {
				if ((n = arguments.length - 2) > 0) for (var args = new Array(n), i = 0, n, t; i < n; ++i) args[i] = arguments[i + 2];
				if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
				for (t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
			},
			apply: function(type, that, args) {
				if (!this._.hasOwnProperty(type)) throw new Error("unknown type: " + type);
				for (var t = this._[type], i = 0, n = t.length; i < n; ++i) t[i].value.apply(that, args);
			}
		};
		function get$1(type, name) {
			for (var i = 0, n = type.length, c; i < n; ++i) if ((c = type[i]).name === name) return c.value;
		}
		function set$1(type, name, callback) {
			for (var i = 0, n = type.length; i < n; ++i) if (type[i].name === name) {
				type[i] = noop, type = type.slice(0, i).concat(type.slice(i + 1));
				break;
			}
			if (callback != null) type.push({
				name,
				value: callback
			});
			return type;
		}
		//#endregion
		//#region ../../node_modules/.pnpm/d3-selection@3.0.1/node_modules/d3-selection/dist/d3-selection.mjs
		var xhtml = "http://www.w3.org/1999/xhtml";
		var namespaces = {
			svg: "http://www.w3.org/2000/svg",
			xhtml,
			xlink: "http://www.w3.org/1999/xlink",
			xml: "http://www.w3.org/XML/1998/namespace",
			xmlns: "http://www.w3.org/2000/xmlns/"
		};
		function namespace(name) {
			var prefix = name += "", i = prefix.indexOf(":");
			if (i >= 0 && (prefix = name.slice(0, i)) !== "xmlns") name = name.slice(i + 1);
			return namespaces.hasOwnProperty(prefix) ? {
				space: namespaces[prefix],
				local: name
			} : name;
		}
		function creatorInherit(name) {
			return function() {
				var document = this.ownerDocument, uri = this.namespaceURI;
				return uri === xhtml && document.documentElement.namespaceURI === xhtml ? document.createElement(name) : document.createElementNS(uri, name);
			};
		}
		function creatorFixed(fullname) {
			return function() {
				return this.ownerDocument.createElementNS(fullname.space, fullname.local);
			};
		}
		function creator(name) {
			var fullname = namespace(name);
			return (fullname.local ? creatorFixed : creatorInherit)(fullname);
		}
		function none() {}
		function selector(selector) {
			return selector == null ? none : function() {
				return this.querySelector(selector);
			};
		}
		function selection_select(select) {
			if (typeof select !== "function") select = selector(select);
			for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
				if ("__data__" in node) subnode.__data__ = node.__data__;
				subgroup[i] = subnode;
			}
			return new Selection$1(subgroups, this._parents);
		}
		function array(x) {
			return x == null ? [] : Array.isArray(x) ? x : Array.from(x);
		}
		function empty() {
			return [];
		}
		function selectorAll(selector) {
			return selector == null ? empty : function() {
				return this.querySelectorAll(selector);
			};
		}
		function arrayAll(select) {
			return function() {
				return array(select.apply(this, arguments));
			};
		}
		function selection_selectAll(select) {
			if (typeof select === "function") select = arrayAll(select);
			else select = selectorAll(select);
			for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) if (node = group[i]) {
				subgroups.push(select.call(node, node.__data__, i, group));
				parents.push(node);
			}
			return new Selection$1(subgroups, parents);
		}
		function matcher(selector) {
			return function() {
				return this.matches(selector);
			};
		}
		function childMatcher(selector) {
			return function(node) {
				return node.matches(selector);
			};
		}
		var find = Array.prototype.find;
		function childFind(match) {
			return function() {
				return find.call(this.children, match);
			};
		}
		function childFirst() {
			return this.firstElementChild;
		}
		function selection_selectChild(match) {
			return this.select(match == null ? childFirst : childFind(typeof match === "function" ? match : childMatcher(match)));
		}
		var filter = Array.prototype.filter;
		function children() {
			return Array.from(this.children);
		}
		function childrenFilter(match) {
			return function() {
				return filter.call(this.children, match);
			};
		}
		function selection_selectChildren(match) {
			return this.selectAll(match == null ? children : childrenFilter(typeof match === "function" ? match : childMatcher(match)));
		}
		function selection_filter(match) {
			if (typeof match !== "function") match = matcher(match);
			for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) if ((node = group[i]) && match.call(node, node.__data__, i, group)) subgroup.push(node);
			return new Selection$1(subgroups, this._parents);
		}
		function sparse(update) {
			return new Array(update.length);
		}
		function selection_enter() {
			return new Selection$1(this._enter || this._groups.map(sparse), this._parents);
		}
		function EnterNode(parent, datum) {
			this.ownerDocument = parent.ownerDocument;
			this.namespaceURI = parent.namespaceURI;
			this._next = null;
			this._parent = parent;
			this.__data__ = datum;
		}
		EnterNode.prototype = {
			constructor: EnterNode,
			appendChild: function(child) {
				return this._parent.insertBefore(child, this._next);
			},
			insertBefore: function(child, next) {
				return this._parent.insertBefore(child, next);
			},
			querySelector: function(selector) {
				return this._parent.querySelector(selector);
			},
			querySelectorAll: function(selector) {
				return this._parent.querySelectorAll(selector);
			}
		};
		function constant$3(x) {
			return function() {
				return x;
			};
		}
		function bindIndex(parent, group, enter, update, exit, data) {
			var i = 0, node, groupLength = group.length, dataLength = data.length;
			for (; i < dataLength; ++i) if (node = group[i]) {
				node.__data__ = data[i];
				update[i] = node;
			} else enter[i] = new EnterNode(parent, data[i]);
			for (; i < groupLength; ++i) if (node = group[i]) exit[i] = node;
		}
		function bindKey(parent, group, enter, update, exit, data, key) {
			var i, node, nodeByKeyValue = /* @__PURE__ */ new Map(), groupLength = group.length, dataLength = data.length, keyValues = new Array(groupLength), keyValue;
			for (i = 0; i < groupLength; ++i) if (node = group[i]) {
				keyValues[i] = keyValue = key.call(node, node.__data__, i, group) + "";
				if (nodeByKeyValue.has(keyValue)) exit[i] = node;
				else nodeByKeyValue.set(keyValue, node);
			}
			for (i = 0; i < dataLength; ++i) {
				keyValue = key.call(parent, data[i], i, data) + "";
				if (node = nodeByKeyValue.get(keyValue)) {
					update[i] = node;
					node.__data__ = data[i];
					nodeByKeyValue.delete(keyValue);
				} else enter[i] = new EnterNode(parent, data[i]);
			}
			for (i = 0; i < groupLength; ++i) if ((node = group[i]) && nodeByKeyValue.get(keyValues[i]) === node) exit[i] = node;
		}
		function datum(node) {
			return node.__data__;
		}
		function selection_data(value, key) {
			if (!arguments.length) return Array.from(this, datum);
			var bind = key ? bindKey : bindIndex, parents = this._parents, groups = this._groups;
			if (typeof value !== "function") value = constant$3(value);
			for (var m = groups.length, update = new Array(m), enter = new Array(m), exit = new Array(m), j = 0; j < m; ++j) {
				var parent = parents[j], group = groups[j], groupLength = group.length, data = arraylike(value.call(parent, parent && parent.__data__, j, parents)), dataLength = data.length, enterGroup = enter[j] = new Array(dataLength), updateGroup = update[j] = new Array(dataLength);
				bind(parent, group, enterGroup, updateGroup, exit[j] = new Array(groupLength), data, key);
				for (var i0 = 0, i1 = 0, previous, next; i0 < dataLength; ++i0) if (previous = enterGroup[i0]) {
					if (i0 >= i1) i1 = i0 + 1;
					while (!(next = updateGroup[i1]) && ++i1 < dataLength);
					previous._next = next || null;
				}
			}
			update = new Selection$1(update, parents);
			update._enter = enter;
			update._exit = exit;
			return update;
		}
		function arraylike(data) {
			return typeof data === "object" && "length" in data ? data : Array.from(data);
		}
		function selection_exit() {
			return new Selection$1(this._exit || this._groups.map(sparse), this._parents);
		}
		function selection_join(onenter, onupdate, onexit) {
			var enter = this.enter(), update = this, exit = this.exit();
			if (typeof onenter === "function") {
				enter = onenter(enter);
				if (enter) enter = enter.selection();
			} else enter = enter.append(onenter + "");
			if (onupdate != null) {
				update = onupdate(update);
				if (update) update = update.selection();
			}
			if (onexit == null) exit.remove();
			else onexit(exit);
			return enter && update ? enter.merge(update).order() : update;
		}
		function selection_merge(context) {
			var selection = context.selection ? context.selection() : context;
			for (var groups0 = this._groups, groups1 = selection._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) if (node = group0[i] || group1[i]) merge[i] = node;
			for (; j < m0; ++j) merges[j] = groups0[j];
			return new Selection$1(merges, this._parents);
		}
		function selection_order() {
			for (var groups = this._groups, j = -1, m = groups.length; ++j < m;) for (var group = groups[j], i = group.length - 1, next = group[i], node; --i >= 0;) if (node = group[i]) {
				if (next && node.compareDocumentPosition(next) ^ 4) next.parentNode.insertBefore(node, next);
				next = node;
			}
			return this;
		}
		function selection_sort(compare) {
			if (!compare) compare = ascending;
			function compareNode(a, b) {
				return a && b ? compare(a.__data__, b.__data__) : !a - !b;
			}
			for (var groups = this._groups, m = groups.length, sortgroups = new Array(m), j = 0; j < m; ++j) {
				for (var group = groups[j], n = group.length, sortgroup = sortgroups[j] = new Array(n), node, i = 0; i < n; ++i) if (node = group[i]) sortgroup[i] = node;
				sortgroup.sort(compareNode);
			}
			return new Selection$1(sortgroups, this._parents).order();
		}
		function ascending(a, b) {
			return a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
		}
		function selection_call() {
			var callback = arguments[0];
			arguments[0] = this;
			callback.apply(null, arguments);
			return this;
		}
		function selection_nodes() {
			return Array.from(this);
		}
		function selection_node() {
			for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length; i < n; ++i) {
				var node = group[i];
				if (node) return node;
			}
			return null;
		}
		function selection_size() {
			let size = 0;
			for (const node of this) ++size;
			return size;
		}
		function selection_empty() {
			return !this.node();
		}
		function selection_each(callback) {
			for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) if (node = group[i]) callback.call(node, node.__data__, i, group);
			return this;
		}
		function attrRemove$1(name) {
			return function() {
				this.removeAttribute(name);
			};
		}
		function attrRemoveNS$1(fullname) {
			return function() {
				this.removeAttributeNS(fullname.space, fullname.local);
			};
		}
		function attrConstant$1(name, value) {
			return function() {
				this.setAttribute(name, value);
			};
		}
		function attrConstantNS$1(fullname, value) {
			return function() {
				this.setAttributeNS(fullname.space, fullname.local, value);
			};
		}
		function attrFunction$1(name, value) {
			return function() {
				var v = value.apply(this, arguments);
				if (v == null) this.removeAttribute(name);
				else this.setAttribute(name, v);
			};
		}
		function attrFunctionNS$1(fullname, value) {
			return function() {
				var v = value.apply(this, arguments);
				if (v == null) this.removeAttributeNS(fullname.space, fullname.local);
				else this.setAttributeNS(fullname.space, fullname.local, v);
			};
		}
		function selection_attr(name, value) {
			var fullname = namespace(name);
			if (arguments.length < 2) {
				var node = this.node();
				return fullname.local ? node.getAttributeNS(fullname.space, fullname.local) : node.getAttribute(fullname);
			}
			return this.each((value == null ? fullname.local ? attrRemoveNS$1 : attrRemove$1 : typeof value === "function" ? fullname.local ? attrFunctionNS$1 : attrFunction$1 : fullname.local ? attrConstantNS$1 : attrConstant$1)(fullname, value));
		}
		function defaultView(node) {
			return node.ownerDocument && node.ownerDocument.defaultView || node.document && node || node.defaultView;
		}
		function styleRemove$1(name) {
			return function() {
				this.style.removeProperty(name);
			};
		}
		function styleConstant$1(name, value, priority) {
			return function() {
				this.style.setProperty(name, value, priority);
			};
		}
		function styleFunction$1(name, value, priority) {
			return function() {
				var v = value.apply(this, arguments);
				if (v == null) this.style.removeProperty(name);
				else this.style.setProperty(name, v, priority);
			};
		}
		function selection_style(name, value, priority) {
			return arguments.length > 1 ? this.each((value == null ? styleRemove$1 : typeof value === "function" ? styleFunction$1 : styleConstant$1)(name, value, priority == null ? "" : priority)) : styleValue(this.node(), name);
		}
		function styleValue(node, name) {
			return node.style.getPropertyValue(name) || defaultView(node).getComputedStyle(node, null).getPropertyValue(name);
		}
		function propertyRemove(name) {
			return function() {
				delete this[name];
			};
		}
		function propertyConstant(name, value) {
			return function() {
				this[name] = value;
			};
		}
		function propertyFunction(name, value) {
			return function() {
				var v = value.apply(this, arguments);
				if (v == null) delete this[name];
				else this[name] = v;
			};
		}
		function selection_property(name, value) {
			return arguments.length > 1 ? this.each((value == null ? propertyRemove : typeof value === "function" ? propertyFunction : propertyConstant)(name, value)) : this.node()[name];
		}
		function classArray(string) {
			return string.trim().split(/^|\s+/);
		}
		function classList(node) {
			return node.classList || new ClassList(node);
		}
		function ClassList(node) {
			this._node = node;
			this._names = classArray(node.getAttribute("class") || "");
		}
		ClassList.prototype = {
			add: function(name) {
				if (this._names.indexOf(name) < 0) {
					this._names.push(name);
					this._node.setAttribute("class", this._names.join(" "));
				}
			},
			remove: function(name) {
				var i = this._names.indexOf(name);
				if (i >= 0) {
					this._names.splice(i, 1);
					this._node.setAttribute("class", this._names.join(" "));
				}
			},
			contains: function(name) {
				return this._names.indexOf(name) >= 0;
			}
		};
		function classedAdd(node, names) {
			var list = classList(node), i = -1, n = names.length;
			while (++i < n) list.add(names[i]);
		}
		function classedRemove(node, names) {
			var list = classList(node), i = -1, n = names.length;
			while (++i < n) list.remove(names[i]);
		}
		function classedTrue(names) {
			return function() {
				classedAdd(this, names);
			};
		}
		function classedFalse(names) {
			return function() {
				classedRemove(this, names);
			};
		}
		function classedFunction(names, value) {
			return function() {
				(value.apply(this, arguments) ? classedAdd : classedRemove)(this, names);
			};
		}
		function selection_classed(name, value) {
			var names = classArray(name + "");
			if (arguments.length < 2) {
				var list = classList(this.node()), i = -1, n = names.length;
				while (++i < n) if (!list.contains(names[i])) return false;
				return true;
			}
			return this.each((typeof value === "function" ? classedFunction : value ? classedTrue : classedFalse)(names, value));
		}
		function textRemove() {
			this.textContent = "";
		}
		function textConstant$1(value) {
			return function() {
				this.textContent = value;
			};
		}
		function textFunction$1(value) {
			return function() {
				var v = value.apply(this, arguments);
				this.textContent = v == null ? "" : v;
			};
		}
		function selection_text(value) {
			return arguments.length ? this.each(value == null ? textRemove : (typeof value === "function" ? textFunction$1 : textConstant$1)(value)) : this.node().textContent;
		}
		function htmlRemove() {
			this.innerHTML = "";
		}
		function htmlConstant(value) {
			return function() {
				this.innerHTML = value;
			};
		}
		function htmlFunction(value) {
			return function() {
				var v = value.apply(this, arguments);
				this.innerHTML = v == null ? "" : v;
			};
		}
		function selection_html(value) {
			return arguments.length ? this.each(value == null ? htmlRemove : (typeof value === "function" ? htmlFunction : htmlConstant)(value)) : this.node().innerHTML;
		}
		function raise() {
			if (this.nextSibling) this.parentNode.appendChild(this);
		}
		function selection_raise() {
			return this.each(raise);
		}
		function lower() {
			if (this.previousSibling) this.parentNode.insertBefore(this, this.parentNode.firstChild);
		}
		function selection_lower() {
			return this.each(lower);
		}
		function selection_append(name) {
			var create = typeof name === "function" ? name : creator(name);
			return this.select(function() {
				return this.appendChild(create.apply(this, arguments));
			});
		}
		function constantNull() {
			return null;
		}
		function selection_insert(name, before) {
			var create = typeof name === "function" ? name : creator(name), select = before == null ? constantNull : typeof before === "function" ? before : selector(before);
			return this.select(function() {
				return this.insertBefore(create.apply(this, arguments), select.apply(this, arguments) || null);
			});
		}
		function remove() {
			var parent = this.parentNode;
			if (parent) parent.removeChild(this);
		}
		function selection_remove() {
			return this.each(remove);
		}
		function selection_cloneShallow() {
			var clone = this.cloneNode(false), parent = this.parentNode;
			return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
		}
		function selection_cloneDeep() {
			var clone = this.cloneNode(true), parent = this.parentNode;
			return parent ? parent.insertBefore(clone, this.nextSibling) : clone;
		}
		function selection_clone(deep) {
			return this.select(deep ? selection_cloneDeep : selection_cloneShallow);
		}
		function selection_datum(value) {
			return arguments.length ? this.property("__data__", value) : this.node().__data__;
		}
		function contextListener(listener) {
			return function(event) {
				listener.call(this, event, this.__data__);
			};
		}
		function parseTypenames(typenames) {
			return typenames.trim().split(/^|\s+/).map(function(t) {
				var name = "", i = t.indexOf(".");
				if (i >= 0) name = t.slice(i + 1), t = t.slice(0, i);
				return {
					type: t,
					name
				};
			});
		}
		function onRemove(typename) {
			return function() {
				var on = this.__on;
				if (!on) return;
				for (var j = 0, i = -1, m = on.length, o; j < m; ++j) if (o = on[j], (!typename.type || o.type === typename.type) && o.name === typename.name) this.removeEventListener(o.type, o.listener, o.options);
				else on[++i] = o;
				if (++i) on.length = i;
				else delete this.__on;
			};
		}
		function onAdd(typename, value, options) {
			return function() {
				var on = this.__on, o, listener = contextListener(value);
				if (on) {
					for (var j = 0, m = on.length; j < m; ++j) if ((o = on[j]).type === typename.type && o.name === typename.name) {
						this.removeEventListener(o.type, o.listener, o.options);
						this.addEventListener(o.type, o.listener = listener, o.options = options);
						o.value = value;
						return;
					}
				}
				this.addEventListener(typename.type, listener, options);
				o = {
					type: typename.type,
					name: typename.name,
					value,
					listener,
					options
				};
				if (!on) this.__on = [o];
				else on.push(o);
			};
		}
		function selection_on(typename, value, options) {
			var typenames = parseTypenames(typename + ""), i, n = typenames.length, t;
			if (arguments.length < 2) {
				var on = this.node().__on;
				if (on) {
					for (var j = 0, m = on.length, o; j < m; ++j) for (i = 0, o = on[j]; i < n; ++i) if ((t = typenames[i]).type === o.type && t.name === o.name) return o.value;
				}
				return;
			}
			on = value ? onAdd : onRemove;
			for (i = 0; i < n; ++i) this.each(on(typenames[i], value, options));
			return this;
		}
		function dispatchEvent(node, type, params) {
			var window = defaultView(node), event = window.CustomEvent;
			if (typeof event === "function") event = new event(type, params);
			else {
				event = window.document.createEvent("Event");
				if (params) event.initEvent(type, params.bubbles, params.cancelable), event.detail = params.detail;
				else event.initEvent(type, false, false);
			}
			node.dispatchEvent(event);
		}
		function dispatchConstant(type, params) {
			return function() {
				return dispatchEvent(this, type, params);
			};
		}
		function dispatchFunction(type, params) {
			return function() {
				return dispatchEvent(this, type, params.apply(this, arguments));
			};
		}
		function selection_dispatch(type, params) {
			return this.each((typeof params === "function" ? dispatchFunction : dispatchConstant)(type, params));
		}
		function* selection_iterator() {
			for (var groups = this._groups, j = 0, m = groups.length; j < m; ++j) for (var group = groups[j], i = 0, n = group.length, node; i < n; ++i) if (node = group[i]) yield node;
		}
		var root = [null];
		function Selection$1(groups, parents) {
			this._groups = groups;
			this._parents = parents;
		}
		function selection() {
			return new Selection$1([[document.documentElement]], root);
		}
		function selection_selection() {
			return this;
		}
		Selection$1.prototype = selection.prototype = {
			constructor: Selection$1,
			select: selection_select,
			selectAll: selection_selectAll,
			selectChild: selection_selectChild,
			selectChildren: selection_selectChildren,
			filter: selection_filter,
			data: selection_data,
			enter: selection_enter,
			exit: selection_exit,
			join: selection_join,
			merge: selection_merge,
			selection: selection_selection,
			order: selection_order,
			sort: selection_sort,
			call: selection_call,
			nodes: selection_nodes,
			node: selection_node,
			size: selection_size,
			empty: selection_empty,
			each: selection_each,
			attr: selection_attr,
			style: selection_style,
			property: selection_property,
			classed: selection_classed,
			text: selection_text,
			html: selection_html,
			raise: selection_raise,
			lower: selection_lower,
			append: selection_append,
			insert: selection_insert,
			remove: selection_remove,
			clone: selection_clone,
			datum: selection_datum,
			on: selection_on,
			dispatch: selection_dispatch,
			[Symbol.iterator]: selection_iterator
		};
		function select(selector) {
			return typeof selector === "string" ? new Selection$1([[document.querySelector(selector)]], [document.documentElement]) : new Selection$1([[selector]], root);
		}
		var nextId = 0;
		function local() {
			return new Local();
		}
		function Local() {
			this._ = "@" + (++nextId).toString(36);
		}
		Local.prototype = local.prototype = {
			constructor: Local,
			get: function(node) {
				var id = this._;
				while (!(id in node)) if (!(node = node.parentNode)) return;
				return node[id];
			},
			set: function(node, value) {
				return node[this._] = value;
			},
			remove: function(node) {
				return this._ in node && delete node[this._];
			},
			toString: function() {
				return this._;
			}
		};
		function sourceEvent(event) {
			let sourceEvent;
			while (sourceEvent = event.sourceEvent) event = sourceEvent;
			return event;
		}
		function pointer(event, node) {
			event = sourceEvent(event);
			if (node === void 0) node = event.currentTarget;
			if (node) {
				var svg = node.ownerSVGElement || node;
				if (svg.createSVGPoint) {
					var point = svg.createSVGPoint();
					point.x = event.clientX, point.y = event.clientY;
					point = point.matrixTransform(node.getScreenCTM().inverse());
					return [point.x, point.y];
				}
				if (node.getBoundingClientRect) {
					var rect = node.getBoundingClientRect();
					return [event.clientX - rect.left - node.clientLeft, event.clientY - rect.top - node.clientTop];
				}
			}
			return [event.pageX, event.pageY];
		}
		//#endregion
		//#region ../../node_modules/.pnpm/d3-drag@3.0.1/node_modules/d3-drag/dist/d3-drag.mjs
		const nonpassive = { passive: false };
		const nonpassivecapture = {
			capture: true,
			passive: false
		};
		function nopropagation$1(event) {
			event.stopImmediatePropagation();
		}
		function noevent$1(event) {
			event.preventDefault();
			event.stopImmediatePropagation();
		}
		function nodrag(view) {
			var root = view.document.documentElement, selection = select(view).on("dragstart.drag", noevent$1, nonpassivecapture);
			if ("onselectstart" in root) selection.on("selectstart.drag", noevent$1, nonpassivecapture);
			else {
				root.__noselect = root.style.MozUserSelect;
				root.style.MozUserSelect = "none";
			}
		}
		function yesdrag(view, noclick) {
			var root = view.document.documentElement, selection = select(view).on("dragstart.drag", null);
			if (noclick) {
				selection.on("click.drag", noevent$1, nonpassivecapture);
				setTimeout(function() {
					selection.on("click.drag", null);
				}, 0);
			}
			if ("onselectstart" in root) selection.on("selectstart.drag", null);
			else {
				root.style.MozUserSelect = root.__noselect;
				delete root.__noselect;
			}
		}
		var constant$2 = (x) => () => x;
		function DragEvent(type, { sourceEvent, subject, target, identifier, active, x, y, dx, dy, dispatch }) {
			Object.defineProperties(this, {
				type: {
					value: type,
					enumerable: true,
					configurable: true
				},
				sourceEvent: {
					value: sourceEvent,
					enumerable: true,
					configurable: true
				},
				subject: {
					value: subject,
					enumerable: true,
					configurable: true
				},
				target: {
					value: target,
					enumerable: true,
					configurable: true
				},
				identifier: {
					value: identifier,
					enumerable: true,
					configurable: true
				},
				active: {
					value: active,
					enumerable: true,
					configurable: true
				},
				x: {
					value: x,
					enumerable: true,
					configurable: true
				},
				y: {
					value: y,
					enumerable: true,
					configurable: true
				},
				dx: {
					value: dx,
					enumerable: true,
					configurable: true
				},
				dy: {
					value: dy,
					enumerable: true,
					configurable: true
				},
				_: { value: dispatch }
			});
		}
		DragEvent.prototype.on = function() {
			var value = this._.on.apply(this._, arguments);
			return value === this._ ? this : value;
		};
		function defaultFilter$1(event) {
			return !event.ctrlKey && !event.button;
		}
		function defaultContainer() {
			return this.parentNode;
		}
		function defaultSubject(event, d) {
			return d == null ? {
				x: event.x,
				y: event.y
			} : d;
		}
		function defaultTouchable$1() {
			return navigator.maxTouchPoints || "ontouchstart" in this;
		}
		function drag() {
			var filter = defaultFilter$1, container = defaultContainer, subject = defaultSubject, touchable = defaultTouchable$1, gestures = {}, listeners = dispatch("start", "drag", "end"), active = 0, mousedownx, mousedowny, mousemoving, touchending, clickDistance2 = 0;
			function drag(selection) {
				selection.on("mousedown.drag", mousedowned).filter(touchable).on("touchstart.drag", touchstarted).on("touchmove.drag", touchmoved, nonpassive).on("touchend.drag touchcancel.drag", touchended).style("touch-action", "none").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
			}
			function mousedowned(event, d) {
				if (touchending || !filter.call(this, event, d)) return;
				var gesture = beforestart(this, container.call(this, event, d), event, d, "mouse");
				if (!gesture) return;
				select(event.view).on("mousemove.drag", mousemoved, nonpassivecapture).on("mouseup.drag", mouseupped, nonpassivecapture);
				nodrag(event.view);
				nopropagation$1(event);
				mousemoving = false;
				mousedownx = event.clientX;
				mousedowny = event.clientY;
				gesture("start", event);
			}
			function mousemoved(event) {
				noevent$1(event);
				if (!mousemoving) {
					var dx = event.clientX - mousedownx, dy = event.clientY - mousedowny;
					mousemoving = dx * dx + dy * dy > clickDistance2;
				}
				gestures.mouse("drag", event);
			}
			function mouseupped(event) {
				select(event.view).on("mousemove.drag mouseup.drag", null);
				yesdrag(event.view, mousemoving);
				noevent$1(event);
				gestures.mouse("end", event);
			}
			function touchstarted(event, d) {
				if (!filter.call(this, event, d)) return;
				var touches = event.changedTouches, c = container.call(this, event, d), n = touches.length, i = 0, gesture;
				for (; i < n; ++i) if (gesture = beforestart(this, c, event, d, touches[i].identifier, touches[i])) {
					nopropagation$1(event);
					gesture("start", event, touches[i]);
				}
			}
			function touchmoved(event) {
				var touches = event.changedTouches, n = touches.length, i = 0, gesture;
				for (; i < n; ++i) if (gesture = gestures[touches[i].identifier]) {
					noevent$1(event);
					gesture("drag", event, touches[i]);
				}
			}
			function touchended(event) {
				var touches = event.changedTouches, n = touches.length, i, gesture;
				if (touchending) clearTimeout(touchending);
				touchending = setTimeout(function() {
					touchending = null;
				}, 500);
				for (i = 0; i < n; ++i) if (gesture = gestures[touches[i].identifier]) {
					nopropagation$1(event);
					gesture("end", event, touches[i]);
				}
			}
			function beforestart(that, container, event, d, identifier, touch) {
				var dispatch = listeners.copy(), p = pointer(touch || event, container), dx, dy, s;
				if ((s = subject.call(that, new DragEvent("beforestart", {
					sourceEvent: event,
					target: drag,
					identifier,
					active,
					x: p[0],
					y: p[1],
					dx: 0,
					dy: 0,
					dispatch
				}), d)) == null) return;
				dx = s.x - p[0] || 0;
				dy = s.y - p[1] || 0;
				return function gesture(type, event, touch) {
					var p0 = p, n;
					switch (type) {
						case "start":
							gestures[identifier] = gesture, n = active++;
							break;
						case "end": delete gestures[identifier], --active;
						case "drag": p = pointer(touch || event, container), n = active;
					}
					dispatch.call(type, that, new DragEvent(type, {
						sourceEvent: event,
						subject: s,
						target: drag,
						identifier,
						active: n,
						x: p[0] + dx,
						y: p[1] + dy,
						dx: p[0] - p0[0],
						dy: p[1] - p0[1],
						dispatch
					}), d);
				};
			}
			drag.filter = function(_) {
				return arguments.length ? (filter = typeof _ === "function" ? _ : constant$2(!!_), drag) : filter;
			};
			drag.container = function(_) {
				return arguments.length ? (container = typeof _ === "function" ? _ : constant$2(_), drag) : container;
			};
			drag.subject = function(_) {
				return arguments.length ? (subject = typeof _ === "function" ? _ : constant$2(_), drag) : subject;
			};
			drag.touchable = function(_) {
				return arguments.length ? (touchable = typeof _ === "function" ? _ : constant$2(!!_), drag) : touchable;
			};
			drag.on = function() {
				var value = listeners.on.apply(listeners, arguments);
				return value === listeners ? drag : value;
			};
			drag.clickDistance = function(_) {
				return arguments.length ? (clickDistance2 = (_ = +_) * _, drag) : Math.sqrt(clickDistance2);
			};
			return drag;
		}
		//#endregion
		//#region ../../node_modules/.pnpm/d3-color@3.1.1/node_modules/d3-color/dist/d3-color.mjs
		function define(constructor, factory, prototype) {
			constructor.prototype = factory.prototype = prototype;
			prototype.constructor = constructor;
		}
		function extend(parent, definition) {
			var prototype = Object.create(parent.prototype);
			for (var key in definition) prototype[key] = definition[key];
			return prototype;
		}
		function Color() {}
		var darker = .7;
		var brighter = 1 / darker;
		var reI = "\\s*([+-]?\\d+)\\s*";
		var reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*";
		var reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*";
		var reHex = /^#([0-9a-f]{3,8})$/;
		var reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`);
		var reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`);
		var reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`);
		var reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`);
		var reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`);
		var reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`);
		var named = {
			aliceblue: 15792383,
			antiquewhite: 16444375,
			aqua: 65535,
			aquamarine: 8388564,
			azure: 15794175,
			beige: 16119260,
			bisque: 16770244,
			black: 0,
			blanchedalmond: 16772045,
			blue: 255,
			blueviolet: 9055202,
			brown: 10824234,
			burlywood: 14596231,
			cadetblue: 6266528,
			chartreuse: 8388352,
			chocolate: 13789470,
			coral: 16744272,
			cornflowerblue: 6591981,
			cornsilk: 16775388,
			crimson: 14423100,
			cyan: 65535,
			darkblue: 139,
			darkcyan: 35723,
			darkgoldenrod: 12092939,
			darkgray: 11119017,
			darkgreen: 25600,
			darkgrey: 11119017,
			darkkhaki: 12433259,
			darkmagenta: 9109643,
			darkolivegreen: 5597999,
			darkorange: 16747520,
			darkorchid: 10040012,
			darkred: 9109504,
			darksalmon: 15308410,
			darkseagreen: 9419919,
			darkslateblue: 4734347,
			darkslategray: 3100495,
			darkslategrey: 3100495,
			darkturquoise: 52945,
			darkviolet: 9699539,
			deeppink: 16716947,
			deepskyblue: 49151,
			dimgray: 6908265,
			dimgrey: 6908265,
			dodgerblue: 2003199,
			firebrick: 11674146,
			floralwhite: 16775920,
			forestgreen: 2263842,
			fuchsia: 16711935,
			gainsboro: 14474460,
			ghostwhite: 16316671,
			gold: 16766720,
			goldenrod: 14329120,
			gray: 8421504,
			green: 32768,
			greenyellow: 11403055,
			grey: 8421504,
			honeydew: 15794160,
			hotpink: 16738740,
			indianred: 13458524,
			indigo: 4915330,
			ivory: 16777200,
			khaki: 15787660,
			lavender: 15132410,
			lavenderblush: 16773365,
			lawngreen: 8190976,
			lemonchiffon: 16775885,
			lightblue: 11393254,
			lightcoral: 15761536,
			lightcyan: 14745599,
			lightgoldenrodyellow: 16448210,
			lightgray: 13882323,
			lightgreen: 9498256,
			lightgrey: 13882323,
			lightpink: 16758465,
			lightsalmon: 16752762,
			lightseagreen: 2142890,
			lightskyblue: 8900346,
			lightslategray: 7833753,
			lightslategrey: 7833753,
			lightsteelblue: 11584734,
			lightyellow: 16777184,
			lime: 65280,
			limegreen: 3329330,
			linen: 16445670,
			magenta: 16711935,
			maroon: 8388608,
			mediumaquamarine: 6737322,
			mediumblue: 205,
			mediumorchid: 12211667,
			mediumpurple: 9662683,
			mediumseagreen: 3978097,
			mediumslateblue: 8087790,
			mediumspringgreen: 64154,
			mediumturquoise: 4772300,
			mediumvioletred: 13047173,
			midnightblue: 1644912,
			mintcream: 16121850,
			mistyrose: 16770273,
			moccasin: 16770229,
			navajowhite: 16768685,
			navy: 128,
			oldlace: 16643558,
			olive: 8421376,
			olivedrab: 7048739,
			orange: 16753920,
			orangered: 16729344,
			orchid: 14315734,
			palegoldenrod: 15657130,
			palegreen: 10025880,
			paleturquoise: 11529966,
			palevioletred: 14381203,
			papayawhip: 16773077,
			peachpuff: 16767673,
			peru: 13468991,
			pink: 16761035,
			plum: 14524637,
			powderblue: 11591910,
			purple: 8388736,
			rebeccapurple: 6697881,
			red: 16711680,
			rosybrown: 12357519,
			royalblue: 4286945,
			saddlebrown: 9127187,
			salmon: 16416882,
			sandybrown: 16032864,
			seagreen: 3050327,
			seashell: 16774638,
			sienna: 10506797,
			silver: 12632256,
			skyblue: 8900331,
			slateblue: 6970061,
			slategray: 7372944,
			slategrey: 7372944,
			snow: 16775930,
			springgreen: 65407,
			steelblue: 4620980,
			tan: 13808780,
			teal: 32896,
			thistle: 14204888,
			tomato: 16737095,
			turquoise: 4251856,
			violet: 15631086,
			wheat: 16113331,
			white: 16777215,
			whitesmoke: 16119285,
			yellow: 16776960,
			yellowgreen: 10145074
		};
		define(Color, color, {
			copy(channels) {
				return Object.assign(new this.constructor(), this, channels);
			},
			displayable() {
				return this.rgb().displayable();
			},
			hex: color_formatHex,
			formatHex: color_formatHex,
			formatHex8: color_formatHex8,
			formatHsl: color_formatHsl,
			formatRgb: color_formatRgb,
			toString: color_formatRgb
		});
		function color_formatHex() {
			return this.rgb().formatHex();
		}
		function color_formatHex8() {
			return this.rgb().formatHex8();
		}
		function color_formatHsl() {
			return hslConvert(this).formatHsl();
		}
		function color_formatRgb() {
			return this.rgb().formatRgb();
		}
		function color(format) {
			var m, l;
			format = (format + "").trim().toLowerCase();
			return (m = reHex.exec(format)) ? (l = m[1].length, m = parseInt(m[1], 16), l === 6 ? rgbn(m) : l === 3 ? new Rgb(m >> 8 & 15 | m >> 4 & 240, m >> 4 & 15 | m & 240, (m & 15) << 4 | m & 15, 1) : l === 8 ? rgba(m >> 24 & 255, m >> 16 & 255, m >> 8 & 255, (m & 255) / 255) : l === 4 ? rgba(m >> 12 & 15 | m >> 8 & 240, m >> 8 & 15 | m >> 4 & 240, m >> 4 & 15 | m & 240, ((m & 15) << 4 | m & 15) / 255) : null) : (m = reRgbInteger.exec(format)) ? new Rgb(m[1], m[2], m[3], 1) : (m = reRgbPercent.exec(format)) ? new Rgb(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, 1) : (m = reRgbaInteger.exec(format)) ? rgba(m[1], m[2], m[3], m[4]) : (m = reRgbaPercent.exec(format)) ? rgba(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, m[4]) : (m = reHslPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, 1) : (m = reHslaPercent.exec(format)) ? hsla(m[1], m[2] / 100, m[3] / 100, m[4]) : named.hasOwnProperty(format) ? rgbn(named[format]) : format === "transparent" ? new Rgb(NaN, NaN, NaN, 0) : null;
		}
		function rgbn(n) {
			return new Rgb(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
		}
		function rgba(r, g, b, a) {
			if (a <= 0) r = g = b = NaN;
			return new Rgb(r, g, b, a);
		}
		function rgbConvert(o) {
			if (!(o instanceof Color)) o = color(o);
			if (!o) return new Rgb();
			o = o.rgb();
			return new Rgb(o.r, o.g, o.b, o.opacity);
		}
		function rgb$1(r, g, b, opacity) {
			return arguments.length === 1 ? rgbConvert(r) : new Rgb(r, g, b, opacity == null ? 1 : opacity);
		}
		function Rgb(r, g, b, opacity) {
			this.r = +r;
			this.g = +g;
			this.b = +b;
			this.opacity = +opacity;
		}
		define(Rgb, rgb$1, extend(Color, {
			brighter(k) {
				k = k == null ? brighter : Math.pow(brighter, k);
				return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
			},
			darker(k) {
				k = k == null ? darker : Math.pow(darker, k);
				return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
			},
			rgb() {
				return this;
			},
			clamp() {
				return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
			},
			displayable() {
				return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
			},
			hex: rgb_formatHex,
			formatHex: rgb_formatHex,
			formatHex8: rgb_formatHex8,
			formatRgb: rgb_formatRgb,
			toString: rgb_formatRgb
		}));
		function rgb_formatHex() {
			return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
		}
		function rgb_formatHex8() {
			return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
		}
		function rgb_formatRgb() {
			const a = clampa(this.opacity);
			return `${a === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a === 1 ? ")" : `, ${a})`}`;
		}
		function clampa(opacity) {
			return isNaN(opacity) ? 1 : Math.max(0, Math.min(1, opacity));
		}
		function clampi(value) {
			return Math.max(0, Math.min(255, Math.round(value) || 0));
		}
		function hex(value) {
			value = clampi(value);
			return (value < 16 ? "0" : "") + value.toString(16);
		}
		function hsla(h, s, l, a) {
			if (a <= 0) h = s = l = NaN;
			else if (l <= 0 || l >= 1) h = s = NaN;
			else if (s <= 0) h = NaN;
			return new Hsl(h, s, l, a);
		}
		function hslConvert(o) {
			if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
			if (!(o instanceof Color)) o = color(o);
			if (!o) return new Hsl();
			if (o instanceof Hsl) return o;
			o = o.rgb();
			var r = o.r / 255, g = o.g / 255, b = o.b / 255, min = Math.min(r, g, b), max = Math.max(r, g, b), h = NaN, s = max - min, l = (max + min) / 2;
			if (s) {
				if (r === max) h = (g - b) / s + (g < b) * 6;
				else if (g === max) h = (b - r) / s + 2;
				else h = (r - g) / s + 4;
				s /= l < .5 ? max + min : 2 - max - min;
				h *= 60;
			} else s = l > 0 && l < 1 ? 0 : h;
			return new Hsl(h, s, l, o.opacity);
		}
		function hsl$1(h, s, l, opacity) {
			return arguments.length === 1 ? hslConvert(h) : new Hsl(h, s, l, opacity == null ? 1 : opacity);
		}
		function Hsl(h, s, l, opacity) {
			this.h = +h;
			this.s = +s;
			this.l = +l;
			this.opacity = +opacity;
		}
		define(Hsl, hsl$1, extend(Color, {
			brighter(k) {
				k = k == null ? brighter : Math.pow(brighter, k);
				return new Hsl(this.h, this.s, this.l * k, this.opacity);
			},
			darker(k) {
				k = k == null ? darker : Math.pow(darker, k);
				return new Hsl(this.h, this.s, this.l * k, this.opacity);
			},
			rgb() {
				var h = this.h % 360 + (this.h < 0) * 360, s = isNaN(h) || isNaN(this.s) ? 0 : this.s, l = this.l, m2 = l + (l < .5 ? l : 1 - l) * s, m1 = 2 * l - m2;
				return new Rgb(hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m2), hsl2rgb(h, m1, m2), hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m2), this.opacity);
			},
			clamp() {
				return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
			},
			displayable() {
				return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
			},
			formatHsl() {
				const a = clampa(this.opacity);
				return `${a === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a === 1 ? ")" : `, ${a})`}`;
			}
		}));
		function clamph(value) {
			value = (value || 0) % 360;
			return value < 0 ? value + 360 : value;
		}
		function clampt(value) {
			return Math.max(0, Math.min(1, value || 0));
		}
		function hsl2rgb(h, m1, m2) {
			return (h < 60 ? m1 + (m2 - m1) * h / 60 : h < 180 ? m2 : h < 240 ? m1 + (m2 - m1) * (240 - h) / 60 : m1) * 255;
		}
		const radians = Math.PI / 180;
		const degrees$1 = 180 / Math.PI;
		const K = 18;
		const Xn$1 = .96422;
		const Yn$1 = 1;
		const Zn$1 = .82521;
		const t0 = 4 / 29;
		const t1 = 6 / 29;
		const t2 = 3 * t1 * t1;
		const t3 = t1 * t1 * t1;
		function labConvert(o) {
			if (o instanceof Lab) return new Lab(o.l, o.a, o.b, o.opacity);
			if (o instanceof Hcl) return hcl2lab(o);
			if (!(o instanceof Rgb)) o = rgbConvert(o);
			var r = rgb2lrgb(o.r), g = rgb2lrgb(o.g), b = rgb2lrgb(o.b), y = xyz2lab((.2225045 * r + .7168786 * g + .0606169 * b) / Yn$1), x, z;
			if (r === g && g === b) x = z = y;
			else {
				x = xyz2lab((.4360747 * r + .3850649 * g + .1430804 * b) / Xn$1);
				z = xyz2lab((.0139322 * r + .0971045 * g + .7141733 * b) / Zn$1);
			}
			return new Lab(116 * y - 16, 500 * (x - y), 200 * (y - z), o.opacity);
		}
		function lab(l, a, b, opacity) {
			return arguments.length === 1 ? labConvert(l) : new Lab(l, a, b, opacity == null ? 1 : opacity);
		}
		function Lab(l, a, b, opacity) {
			this.l = +l;
			this.a = +a;
			this.b = +b;
			this.opacity = +opacity;
		}
		define(Lab, lab, extend(Color, {
			brighter(k) {
				return new Lab(this.l + K * (k == null ? 1 : k), this.a, this.b, this.opacity);
			},
			darker(k) {
				return new Lab(this.l - K * (k == null ? 1 : k), this.a, this.b, this.opacity);
			},
			rgb() {
				var y = (this.l + 16) / 116, x = isNaN(this.a) ? y : y + this.a / 500, z = isNaN(this.b) ? y : y - this.b / 200;
				x = Xn$1 * lab2xyz(x);
				y = Yn$1 * lab2xyz(y);
				z = Zn$1 * lab2xyz(z);
				return new Rgb(lrgb2rgb(3.1338561 * x - 1.6168667 * y - .4906146 * z), lrgb2rgb(-.9787684 * x + 1.9161415 * y + .033454 * z), lrgb2rgb(.0719453 * x - .2289914 * y + 1.4052427 * z), this.opacity);
			}
		}));
		function xyz2lab(t) {
			return t > t3 ? Math.pow(t, 1 / 3) : t / t2 + t0;
		}
		function lab2xyz(t) {
			return t > t1 ? t * t * t : t2 * (t - t0);
		}
		function lrgb2rgb(x) {
			return 255 * (x <= .0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - .055);
		}
		function rgb2lrgb(x) {
			return (x /= 255) <= .04045 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4);
		}
		function hclConvert(o) {
			if (o instanceof Hcl) return new Hcl(o.h, o.c, o.l, o.opacity);
			if (!(o instanceof Lab)) o = labConvert(o);
			if (o.a === 0 && o.b === 0) return new Hcl(NaN, 0 < o.l && o.l < 100 ? 0 : NaN, o.l, o.opacity);
			var h = Math.atan2(o.b, o.a) * degrees$1;
			return new Hcl(h < 0 ? h + 360 : h, Math.sqrt(o.a * o.a + o.b * o.b), o.l, o.opacity);
		}
		function hcl$1(h, c, l, opacity) {
			return arguments.length === 1 ? hclConvert(h) : new Hcl(h, c, l, opacity == null ? 1 : opacity);
		}
		function Hcl(h, c, l, opacity) {
			this.h = +h;
			this.c = +c;
			this.l = +l;
			this.opacity = +opacity;
		}
		function hcl2lab(o) {
			if (isNaN(o.h)) return new Lab(o.l, 0, 0, o.opacity);
			var h = o.h * radians;
			return new Lab(o.l, Math.cos(h) * o.c, Math.sin(h) * o.c, o.opacity);
		}
		define(Hcl, hcl$1, extend(Color, {
			brighter(k) {
				return new Hcl(this.h, this.c, this.l + K * (k == null ? 1 : k), this.opacity);
			},
			darker(k) {
				return new Hcl(this.h, this.c, this.l - K * (k == null ? 1 : k), this.opacity);
			},
			rgb() {
				return hcl2lab(this).rgb();
			}
		}));
		var A = -.14861;
		var B = 1.78277;
		var C = -.29227;
		var D = -.90649;
		var E = 1.97294;
		var ED = E * D;
		var EB = E * B;
		var BC_DA = B * C - D * A;
		function cubehelixConvert(o) {
			if (o instanceof Cubehelix) return new Cubehelix(o.h, o.s, o.l, o.opacity);
			if (!(o instanceof Rgb)) o = rgbConvert(o);
			var r = o.r / 255, g = o.g / 255, b = o.b / 255, l = (BC_DA * b + ED * r - EB * g) / (BC_DA + ED - EB), bl = b - l, k = (E * (g - l) - C * bl) / D, s = Math.sqrt(k * k + bl * bl) / (E * l * (1 - l)), h = s ? Math.atan2(k, bl) * degrees$1 - 120 : NaN;
			return new Cubehelix(h < 0 ? h + 360 : h, s, l, o.opacity);
		}
		function cubehelix$1(h, s, l, opacity) {
			return arguments.length === 1 ? cubehelixConvert(h) : new Cubehelix(h, s, l, opacity == null ? 1 : opacity);
		}
		function Cubehelix(h, s, l, opacity) {
			this.h = +h;
			this.s = +s;
			this.l = +l;
			this.opacity = +opacity;
		}
		define(Cubehelix, cubehelix$1, extend(Color, {
			brighter(k) {
				k = k == null ? brighter : Math.pow(brighter, k);
				return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
			},
			darker(k) {
				k = k == null ? darker : Math.pow(darker, k);
				return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
			},
			rgb() {
				var h = isNaN(this.h) ? 0 : (this.h + 120) * radians, l = +this.l, a = isNaN(this.s) ? 0 : this.s * l * (1 - l), cosh = Math.cos(h), sinh = Math.sin(h);
				return new Rgb(255 * (l + a * (A * cosh + B * sinh)), 255 * (l + a * (C * cosh + D * sinh)), 255 * (l + a * (E * cosh)), this.opacity);
			}
		}));
		var constant$1 = (x) => () => x;
		function linear(a, d) {
			return function(t) {
				return a + t * d;
			};
		}
		function exponential(a, b, y) {
			return a = Math.pow(a, y), b = Math.pow(b, y) - a, y = 1 / y, function(t) {
				return Math.pow(a + t * b, y);
			};
		}
		function hue$1(a, b) {
			var d = b - a;
			return d ? linear(a, d > 180 || d < -180 ? d - 360 * Math.round(d / 360) : d) : constant$1(isNaN(a) ? b : a);
		}
		function gamma(y) {
			return (y = +y) === 1 ? nogamma : function(a, b) {
				return b - a ? exponential(a, b, y) : constant$1(isNaN(a) ? b : a);
			};
		}
		function nogamma(a, b) {
			var d = b - a;
			return d ? linear(a, d) : constant$1(isNaN(a) ? b : a);
		}
		var rgb = (function rgbGamma(y) {
			var color = gamma(y);
			function rgb(start, end) {
				var r = color((start = rgb$1(start)).r, (end = rgb$1(end)).r), g = color(start.g, end.g), b = color(start.b, end.b), opacity = nogamma(start.opacity, end.opacity);
				return function(t) {
					start.r = r(t);
					start.g = g(t);
					start.b = b(t);
					start.opacity = opacity(t);
					return start + "";
				};
			}
			rgb.gamma = rgbGamma;
			return rgb;
		})(1);
		function numberArray(a, b) {
			if (!b) b = [];
			var n = a ? Math.min(b.length, a.length) : 0, c = b.slice(), i;
			return function(t) {
				for (i = 0; i < n; ++i) c[i] = a[i] * (1 - t) + b[i] * t;
				return c;
			};
		}
		function isNumberArray(x) {
			return ArrayBuffer.isView(x) && !(x instanceof DataView);
		}
		function genericArray(a, b) {
			var nb = b ? b.length : 0, na = a ? Math.min(nb, a.length) : 0, x = new Array(na), c = new Array(nb), i = 0;
			for (; i < na; ++i) x[i] = value(a[i], b[i]);
			for (; i < nb; ++i) c[i] = b[i];
			return function(t) {
				for (i = 0; i < na; ++i) c[i] = x[i](t);
				return c;
			};
		}
		function date(a, b) {
			var d = /* @__PURE__ */ new Date();
			return a = +a, b = +b, function(t) {
				return d.setTime(a * (1 - t) + b * t), d;
			};
		}
		function number(a, b) {
			return a = +a, b = +b, function(t) {
				return a * (1 - t) + b * t;
			};
		}
		function object(a, b) {
			var i = {}, c = {}, k;
			if (a === null || typeof a !== "object") a = {};
			if (b === null || typeof b !== "object") b = {};
			for (k in b) if (k in a) i[k] = value(a[k], b[k]);
			else c[k] = b[k];
			return function(t) {
				for (k in i) c[k] = i[k](t);
				return c;
			};
		}
		var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g;
		var reB = new RegExp(reA.source, "g");
		function zero(b) {
			return function() {
				return b;
			};
		}
		function one(b) {
			return function(t) {
				return b(t) + "";
			};
		}
		function string(a, b) {
			var bi = reA.lastIndex = reB.lastIndex = 0, am, bm, bs, i = -1, s = [], q = [];
			a = a + "", b = b + "";
			while ((am = reA.exec(a)) && (bm = reB.exec(b))) {
				if ((bs = bm.index) > bi) {
					bs = b.slice(bi, bs);
					if (s[i]) s[i] += bs;
					else s[++i] = bs;
				}
				if ((am = am[0]) === (bm = bm[0])) {
					if (s[i]) s[i] += bm;
					else s[++i] = bm;
				} else {
					s[++i] = null;
					q.push({
						i,
						x: number(am, bm)
					});
				}
				bi = reB.lastIndex;
			}
			if (bi < b.length) {
				bs = b.slice(bi);
				if (s[i]) s[i] += bs;
				else s[++i] = bs;
			}
			return s.length < 2 ? q[0] ? one(q[0].x) : zero(b) : (b = q.length, function(t) {
				for (var i = 0, o; i < b; ++i) s[(o = q[i]).i] = o.x(t);
				return s.join("");
			});
		}
		function value(a, b) {
			var t = typeof b, c;
			return b == null || t === "boolean" ? constant$1(b) : (t === "number" ? number : t === "string" ? (c = color(b)) ? (b = c, rgb) : string : b instanceof color ? rgb : b instanceof Date ? date : isNumberArray(b) ? numberArray : Array.isArray(b) ? genericArray : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object : number)(a, b);
		}
		var degrees = 180 / Math.PI;
		var identity$2 = {
			translateX: 0,
			translateY: 0,
			rotate: 0,
			skewX: 0,
			scaleX: 1,
			scaleY: 1
		};
		function decompose(a, b, c, d, e, f) {
			var scaleX, scaleY, skewX;
			if (scaleX = Math.sqrt(a * a + b * b)) a /= scaleX, b /= scaleX;
			if (skewX = a * c + b * d) c -= a * skewX, d -= b * skewX;
			if (scaleY = Math.sqrt(c * c + d * d)) c /= scaleY, d /= scaleY, skewX /= scaleY;
			if (a * d < b * c) a = -a, b = -b, skewX = -skewX, scaleX = -scaleX;
			return {
				translateX: e,
				translateY: f,
				rotate: Math.atan2(b, a) * degrees,
				skewX: Math.atan(skewX) * degrees,
				scaleX,
				scaleY
			};
		}
		var svgNode;
		function parseCss(value) {
			const m = new (typeof DOMMatrix === "function" ? DOMMatrix : WebKitCSSMatrix)(value + "");
			return m.isIdentity ? identity$2 : decompose(m.a, m.b, m.c, m.d, m.e, m.f);
		}
		function parseSvg(value) {
			if (value == null) return identity$2;
			if (!svgNode) svgNode = document.createElementNS("http://www.w3.org/2000/svg", "g");
			svgNode.setAttribute("transform", value);
			if (!(value = svgNode.transform.baseVal.consolidate())) return identity$2;
			value = value.matrix;
			return decompose(value.a, value.b, value.c, value.d, value.e, value.f);
		}
		function interpolateTransform(parse, pxComma, pxParen, degParen) {
			function pop(s) {
				return s.length ? s.pop() + " " : "";
			}
			function translate(xa, ya, xb, yb, s, q) {
				if (xa !== xb || ya !== yb) {
					var i = s.push("translate(", null, pxComma, null, pxParen);
					q.push({
						i: i - 4,
						x: number(xa, xb)
					}, {
						i: i - 2,
						x: number(ya, yb)
					});
				} else if (xb || yb) s.push("translate(" + xb + pxComma + yb + pxParen);
			}
			function rotate(a, b, s, q) {
				if (a !== b) {
					if (a - b > 180) b += 360;
					else if (b - a > 180) a += 360;
					q.push({
						i: s.push(pop(s) + "rotate(", null, degParen) - 2,
						x: number(a, b)
					});
				} else if (b) s.push(pop(s) + "rotate(" + b + degParen);
			}
			function skewX(a, b, s, q) {
				if (a !== b) q.push({
					i: s.push(pop(s) + "skewX(", null, degParen) - 2,
					x: number(a, b)
				});
				else if (b) s.push(pop(s) + "skewX(" + b + degParen);
			}
			function scale(xa, ya, xb, yb, s, q) {
				if (xa !== xb || ya !== yb) {
					var i = s.push(pop(s) + "scale(", null, ",", null, ")");
					q.push({
						i: i - 4,
						x: number(xa, xb)
					}, {
						i: i - 2,
						x: number(ya, yb)
					});
				} else if (xb !== 1 || yb !== 1) s.push(pop(s) + "scale(" + xb + "," + yb + ")");
			}
			return function(a, b) {
				var s = [], q = [];
				a = parse(a), b = parse(b);
				translate(a.translateX, a.translateY, b.translateX, b.translateY, s, q);
				rotate(a.rotate, b.rotate, s, q);
				skewX(a.skewX, b.skewX, s, q);
				scale(a.scaleX, a.scaleY, b.scaleX, b.scaleY, s, q);
				a = b = null;
				return function(t) {
					var i = -1, n = q.length, o;
					while (++i < n) s[(o = q[i]).i] = o.x(t);
					return s.join("");
				};
			};
		}
		var interpolateTransformCss = interpolateTransform(parseCss, "px, ", "px)", "deg)");
		var interpolateTransformSvg = interpolateTransform(parseSvg, ", ", ")", ")");
		var epsilon2 = 1e-12;
		function cosh(x) {
			return ((x = Math.exp(x)) + 1 / x) / 2;
		}
		function sinh(x) {
			return ((x = Math.exp(x)) - 1 / x) / 2;
		}
		function tanh(x) {
			return ((x = Math.exp(2 * x)) - 1) / (x + 1);
		}
		var zoom$1 = (function zoomRho(rho, rho2, rho4) {
			function zoom(p0, p1) {
				var ux0 = p0[0], uy0 = p0[1], w0 = p0[2], ux1 = p1[0], uy1 = p1[1], w1 = p1[2], dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy, i, S;
				if (d2 < epsilon2) {
					S = Math.log(w1 / w0) / rho;
					i = function(t) {
						return [
							ux0 + t * dx,
							uy0 + t * dy,
							w0 * Math.exp(rho * t * S)
						];
					};
				} else {
					var d1 = Math.sqrt(d2), b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1), b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1), r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0);
					S = (Math.log(Math.sqrt(b1 * b1 + 1) - b1) - r0) / rho;
					i = function(t) {
						var s = t * S, coshr0 = cosh(r0), u = w0 / (rho2 * d1) * (coshr0 * tanh(rho * s + r0) - sinh(r0));
						return [
							ux0 + u * dx,
							uy0 + u * dy,
							w0 * coshr0 / cosh(rho * s + r0)
						];
					};
				}
				i.duration = Math.abs(S) * 1e3 * rho / Math.SQRT2;
				return i;
			}
			zoom.rho = function(_) {
				var _1 = Math.max(.001, +_), _2 = _1 * _1;
				return zoomRho(_1, _2, _2 * _2);
			};
			return zoom;
		})(Math.SQRT2, 2, 4);
		function cubehelix(hue) {
			return (function cubehelixGamma(y) {
				y = +y;
				function cubehelix(start, end) {
					var h = hue((start = cubehelix$1(start)).h, (end = cubehelix$1(end)).h), s = nogamma(start.s, end.s), l = nogamma(start.l, end.l), opacity = nogamma(start.opacity, end.opacity);
					return function(t) {
						start.h = h(t);
						start.s = s(t);
						start.l = l(Math.pow(t, y));
						start.opacity = opacity(t);
						return start + "";
					};
				}
				cubehelix.gamma = cubehelixGamma;
				return cubehelix;
			})(1);
		}
		cubehelix(hue$1);
		cubehelix(nogamma);
		//#endregion
		//#region ../../node_modules/.pnpm/d3-timer@3.0.2/node_modules/d3-timer/dist/d3-timer.mjs
		var frame = 0;
		var timeout$1 = 0;
		var interval$1 = 0;
		var pokeDelay = 1e3;
		var taskHead;
		var taskTail;
		var clockLast = 0;
		var clockNow = 0;
		var clockSkew = 0;
		var clock = typeof performance === "object" && performance.now ? performance : Date;
		var setFrame = typeof window === "object" && window.requestAnimationFrame ? window.requestAnimationFrame.bind(window) : function(f) {
			setTimeout(f, 17);
		};
		function now() {
			return clockNow || (setFrame(clearNow), clockNow = clock.now() + clockSkew);
		}
		function clearNow() {
			clockNow = 0;
		}
		function Timer() {
			this._call = this._time = this._next = null;
		}
		Timer.prototype = timer.prototype = {
			constructor: Timer,
			restart: function(callback, delay, time) {
				if (typeof callback !== "function") throw new TypeError("callback is not a function");
				time = (time == null ? now() : +time) + (delay == null ? 0 : +delay);
				if (!this._next && taskTail !== this) {
					if (taskTail) taskTail._next = this;
					else taskHead = this;
					taskTail = this;
				}
				this._call = callback;
				this._time = time;
				sleep();
			},
			stop: function() {
				if (this._call) {
					this._call = null;
					this._time = Infinity;
					sleep();
				}
			}
		};
		function timer(callback, delay, time) {
			var t = new Timer();
			t.restart(callback, delay, time);
			return t;
		}
		function timerFlush() {
			now();
			++frame;
			var t = taskHead, e;
			while (t) {
				if ((e = clockNow - t._time) >= 0) t._call.call(void 0, e);
				t = t._next;
			}
			--frame;
		}
		function wake() {
			clockNow = (clockLast = clock.now()) + clockSkew;
			frame = timeout$1 = 0;
			try {
				timerFlush();
			} finally {
				frame = 0;
				nap();
				clockNow = 0;
			}
		}
		function poke() {
			var now = clock.now(), delay = now - clockLast;
			if (delay > pokeDelay) clockSkew -= delay, clockLast = now;
		}
		function nap() {
			var t0, t1 = taskHead, t2, time = Infinity;
			while (t1) if (t1._call) {
				if (time > t1._time) time = t1._time;
				t0 = t1, t1 = t1._next;
			} else {
				t2 = t1._next, t1._next = null;
				t1 = t0 ? t0._next = t2 : taskHead = t2;
			}
			taskTail = t0;
			sleep(time);
		}
		function sleep(time) {
			if (frame) return;
			if (timeout$1) timeout$1 = clearTimeout(timeout$1);
			if (time - clockNow > 24) {
				if (time < Infinity) timeout$1 = setTimeout(wake, Math.ceil(time - clock.now() - clockSkew) + 1);
				if (interval$1) interval$1 = clearInterval(interval$1);
			} else {
				if (!interval$1) clockLast = clock.now(), interval$1 = setInterval(poke, pokeDelay);
				frame = 1, setFrame(wake);
			}
		}
		function timeout(callback, delay, time) {
			var t = new Timer();
			delay = delay == null ? 0 : +delay;
			t.restart((elapsed) => {
				t.stop();
				callback(elapsed + delay);
			}, delay, time);
			return t;
		}
		//#endregion
		//#region ../../node_modules/.pnpm/d3-ease@3.0.2/node_modules/d3-ease/dist/d3-ease.mjs
		function cubicInOut(t) {
			return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
		}
		var exponent = 3;
		(function custom(e) {
			e = +e;
			function polyIn(t) {
				return Math.pow(t, e);
			}
			polyIn.exponent = custom;
			return polyIn;
		})(exponent);
		(function custom(e) {
			e = +e;
			function polyOut(t) {
				return 1 - Math.pow(1 - t, e);
			}
			polyOut.exponent = custom;
			return polyOut;
		})(exponent);
		(function custom(e) {
			e = +e;
			function polyInOut(t) {
				return ((t *= 2) <= 1 ? Math.pow(t, e) : 2 - Math.pow(2 - t, e)) / 2;
			}
			polyInOut.exponent = custom;
			return polyInOut;
		})(exponent);
		Math.PI / 2;
		function tpmt(x) {
			return (Math.pow(2, -10 * x) - .0009765625) * 1.0009775171065494;
		}
		var b1 = 4 / 11;
		1 / b1 / b1;
		var overshoot = 1.70158;
		(function custom(s) {
			s = +s;
			function backIn(t) {
				return (t = +t) * t * (s * (t - 1) + t);
			}
			backIn.overshoot = custom;
			return backIn;
		})(overshoot);
		(function custom(s) {
			s = +s;
			function backOut(t) {
				return --t * t * ((t + 1) * s + t) + 1;
			}
			backOut.overshoot = custom;
			return backOut;
		})(overshoot);
		(function custom(s) {
			s = +s;
			function backInOut(t) {
				return ((t *= 2) < 1 ? t * t * ((s + 1) * t - s) : (t -= 2) * t * ((s + 1) * t + s) + 2) / 2;
			}
			backInOut.overshoot = custom;
			return backInOut;
		})(overshoot);
		var tau = 2 * Math.PI;
		var amplitude = 1;
		var period = .3;
		(function custom(a, p) {
			var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);
			function elasticIn(t) {
				return a * tpmt(- --t) * Math.sin((s - t) / p);
			}
			elasticIn.amplitude = function(a) {
				return custom(a, p * tau);
			};
			elasticIn.period = function(p) {
				return custom(a, p);
			};
			return elasticIn;
		})(amplitude, period);
		(function custom(a, p) {
			var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);
			function elasticOut(t) {
				return 1 - a * tpmt(t = +t) * Math.sin((t + s) / p);
			}
			elasticOut.amplitude = function(a) {
				return custom(a, p * tau);
			};
			elasticOut.period = function(p) {
				return custom(a, p);
			};
			return elasticOut;
		})(amplitude, period);
		(function custom(a, p) {
			var s = Math.asin(1 / (a = Math.max(1, a))) * (p /= tau);
			function elasticInOut(t) {
				return ((t = t * 2 - 1) < 0 ? a * tpmt(-t) * Math.sin((s - t) / p) : 2 - a * tpmt(t) * Math.sin((s + t) / p)) / 2;
			}
			elasticInOut.amplitude = function(a) {
				return custom(a, p * tau);
			};
			elasticInOut.period = function(p) {
				return custom(a, p);
			};
			return elasticInOut;
		})(amplitude, period);
		//#endregion
		//#region ../../node_modules/.pnpm/d3-transition@3.0.2_d3-selection@3.0.1/node_modules/d3-transition/dist/d3-transition.mjs
		var emptyOn = dispatch("start", "end", "cancel", "interrupt");
		var emptyTween = [];
		var CREATED = 0;
		var SCHEDULED = 1;
		var STARTING = 2;
		var STARTED = 3;
		var RUNNING = 4;
		var ENDING = 5;
		var ENDED = 6;
		function schedule(node, name, id, index, group, timing) {
			var schedules = node.__transition;
			if (!schedules) node.__transition = {};
			else if (id in schedules) return;
			create(node, id, {
				name,
				index,
				group,
				on: emptyOn,
				tween: emptyTween,
				time: timing.time,
				delay: timing.delay,
				duration: timing.duration,
				ease: timing.ease,
				timer: null,
				state: CREATED
			});
		}
		function init(node, id) {
			var schedule = get(node, id);
			if (schedule.state > CREATED) throw new Error("too late; already scheduled");
			return schedule;
		}
		function set(node, id) {
			var schedule = get(node, id);
			if (schedule.state > STARTED) throw new Error("too late; already running");
			return schedule;
		}
		function get(node, id) {
			var schedule = node.__transition;
			if (!schedule || !(schedule = schedule[id])) throw new Error("transition not found");
			return schedule;
		}
		function create(node, id, self) {
			var schedules = node.__transition, tween;
			schedules[id] = self;
			self.timer = timer(schedule, 0, self.time);
			function schedule(elapsed) {
				self.state = SCHEDULED;
				self.timer.restart(start, self.delay, self.time);
				if (self.delay <= elapsed) start(elapsed - self.delay);
			}
			function start(elapsed) {
				var i, j, n, o;
				if (self.state !== SCHEDULED) return stop();
				for (i in schedules) {
					o = schedules[i];
					if (o.name !== self.name) continue;
					if (o.state === STARTED) return timeout(start);
					if (o.state === RUNNING) {
						o.state = ENDED;
						o.timer.stop();
						o.on.call("interrupt", node, node.__data__, o.index, o.group);
						delete schedules[i];
					} else if (+i < id) {
						o.state = ENDED;
						o.timer.stop();
						o.on.call("cancel", node, node.__data__, o.index, o.group);
						delete schedules[i];
					}
				}
				timeout(function() {
					if (self.state === STARTED) {
						self.state = RUNNING;
						self.timer.restart(tick, self.delay, self.time);
						tick(elapsed);
					}
				});
				self.state = STARTING;
				self.on.call("start", node, node.__data__, self.index, self.group);
				if (self.state !== STARTING) return;
				self.state = STARTED;
				tween = new Array(n = self.tween.length);
				for (i = 0, j = -1; i < n; ++i) if (o = self.tween[i].value.call(node, node.__data__, self.index, self.group)) tween[++j] = o;
				tween.length = j + 1;
			}
			function tick(elapsed) {
				var t = elapsed < self.duration ? self.ease.call(null, elapsed / self.duration) : (self.timer.restart(stop), self.state = ENDING, 1), i = -1, n = tween.length;
				while (++i < n) tween[i].call(node, t);
				if (self.state === ENDING) {
					self.on.call("end", node, node.__data__, self.index, self.group);
					stop();
				}
			}
			function stop() {
				self.state = ENDED;
				self.timer.stop();
				delete schedules[id];
				for (var i in schedules) return;
				delete node.__transition;
			}
		}
		function interrupt(node, name) {
			var schedules = node.__transition, schedule, active, empty = true, i;
			if (!schedules) return;
			name = name == null ? null : name + "";
			for (i in schedules) {
				if ((schedule = schedules[i]).name !== name) {
					empty = false;
					continue;
				}
				active = schedule.state > STARTING && schedule.state < ENDING;
				schedule.state = ENDED;
				schedule.timer.stop();
				schedule.on.call(active ? "interrupt" : "cancel", node, node.__data__, schedule.index, schedule.group);
				delete schedules[i];
			}
			if (empty) delete node.__transition;
		}
		function selection_interrupt(name) {
			return this.each(function() {
				interrupt(this, name);
			});
		}
		function tweenRemove(id, name) {
			var tween0, tween1;
			return function() {
				var schedule = set(this, id), tween = schedule.tween;
				if (tween !== tween0) {
					tween1 = tween0 = tween;
					for (var i = 0, n = tween1.length; i < n; ++i) if (tween1[i].name === name) {
						tween1 = tween1.slice();
						tween1.splice(i, 1);
						break;
					}
				}
				schedule.tween = tween1;
			};
		}
		function tweenFunction(id, name, value) {
			var tween0, tween1;
			if (typeof value !== "function") throw new Error();
			return function() {
				var schedule = set(this, id), tween = schedule.tween;
				if (tween !== tween0) {
					tween1 = (tween0 = tween).slice();
					for (var t = {
						name,
						value
					}, i = 0, n = tween1.length; i < n; ++i) if (tween1[i].name === name) {
						tween1[i] = t;
						break;
					}
					if (i === n) tween1.push(t);
				}
				schedule.tween = tween1;
			};
		}
		function transition_tween(name, value) {
			var id = this._id;
			name += "";
			if (arguments.length < 2) {
				var tween = get(this.node(), id).tween;
				for (var i = 0, n = tween.length, t; i < n; ++i) if ((t = tween[i]).name === name) return t.value;
				return null;
			}
			return this.each((value == null ? tweenRemove : tweenFunction)(id, name, value));
		}
		function tweenValue(transition, name, value) {
			var id = transition._id;
			transition.each(function() {
				var schedule = set(this, id);
				(schedule.value || (schedule.value = {}))[name] = value.apply(this, arguments);
			});
			return function(node) {
				return get(node, id).value[name];
			};
		}
		function interpolate(a, b) {
			var c;
			return (typeof b === "number" ? number : b instanceof color ? rgb : (c = color(b)) ? (b = c, rgb) : string)(a, b);
		}
		function attrRemove(name) {
			return function() {
				this.removeAttribute(name);
			};
		}
		function attrRemoveNS(fullname) {
			return function() {
				this.removeAttributeNS(fullname.space, fullname.local);
			};
		}
		function attrConstant(name, interpolate, value1) {
			var string00, string1 = value1 + "", interpolate0;
			return function() {
				var string0 = this.getAttribute(name);
				return string0 === string1 ? null : string0 === string00 ? interpolate0 : interpolate0 = interpolate(string00 = string0, value1);
			};
		}
		function attrConstantNS(fullname, interpolate, value1) {
			var string00, string1 = value1 + "", interpolate0;
			return function() {
				var string0 = this.getAttributeNS(fullname.space, fullname.local);
				return string0 === string1 ? null : string0 === string00 ? interpolate0 : interpolate0 = interpolate(string00 = string0, value1);
			};
		}
		function attrFunction(name, interpolate, value) {
			var string00, string10, interpolate0;
			return function() {
				var string0, value1 = value(this), string1;
				if (value1 == null) return void this.removeAttribute(name);
				string0 = this.getAttribute(name);
				string1 = value1 + "";
				return string0 === string1 ? null : string0 === string00 && string1 === string10 ? interpolate0 : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
			};
		}
		function attrFunctionNS(fullname, interpolate, value) {
			var string00, string10, interpolate0;
			return function() {
				var string0, value1 = value(this), string1;
				if (value1 == null) return void this.removeAttributeNS(fullname.space, fullname.local);
				string0 = this.getAttributeNS(fullname.space, fullname.local);
				string1 = value1 + "";
				return string0 === string1 ? null : string0 === string00 && string1 === string10 ? interpolate0 : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
			};
		}
		function transition_attr(name, value) {
			var fullname = namespace(name), i = fullname === "transform" ? interpolateTransformSvg : interpolate;
			return this.attrTween(name, typeof value === "function" ? (fullname.local ? attrFunctionNS : attrFunction)(fullname, i, tweenValue(this, "attr." + name, value)) : value == null ? (fullname.local ? attrRemoveNS : attrRemove)(fullname) : (fullname.local ? attrConstantNS : attrConstant)(fullname, i, value));
		}
		function attrInterpolate(name, i) {
			return function(t) {
				this.setAttribute(name, i.call(this, t));
			};
		}
		function attrInterpolateNS(fullname, i) {
			return function(t) {
				this.setAttributeNS(fullname.space, fullname.local, i.call(this, t));
			};
		}
		function attrTweenNS(fullname, value) {
			var t0, i0;
			function tween() {
				var i = value.apply(this, arguments);
				if (i !== i0) t0 = (i0 = i) && attrInterpolateNS(fullname, i);
				return t0;
			}
			tween._value = value;
			return tween;
		}
		function attrTween(name, value) {
			var t0, i0;
			function tween() {
				var i = value.apply(this, arguments);
				if (i !== i0) t0 = (i0 = i) && attrInterpolate(name, i);
				return t0;
			}
			tween._value = value;
			return tween;
		}
		function transition_attrTween(name, value) {
			var key = "attr." + name;
			if (arguments.length < 2) return (key = this.tween(key)) && key._value;
			if (value == null) return this.tween(key, null);
			if (typeof value !== "function") throw new Error();
			var fullname = namespace(name);
			return this.tween(key, (fullname.local ? attrTweenNS : attrTween)(fullname, value));
		}
		function delayFunction(id, value) {
			return function() {
				init(this, id).delay = +value.apply(this, arguments);
			};
		}
		function delayConstant(id, value) {
			return value = +value, function() {
				init(this, id).delay = value;
			};
		}
		function transition_delay(value) {
			var id = this._id;
			return arguments.length ? this.each((typeof value === "function" ? delayFunction : delayConstant)(id, value)) : get(this.node(), id).delay;
		}
		function durationFunction(id, value) {
			return function() {
				set(this, id).duration = +value.apply(this, arguments);
			};
		}
		function durationConstant(id, value) {
			return value = +value, function() {
				set(this, id).duration = value;
			};
		}
		function transition_duration(value) {
			var id = this._id;
			return arguments.length ? this.each((typeof value === "function" ? durationFunction : durationConstant)(id, value)) : get(this.node(), id).duration;
		}
		function easeConstant(id, value) {
			if (typeof value !== "function") throw new Error();
			return function() {
				set(this, id).ease = value;
			};
		}
		function transition_ease(value) {
			var id = this._id;
			return arguments.length ? this.each(easeConstant(id, value)) : get(this.node(), id).ease;
		}
		function easeVarying(id, value) {
			return function() {
				var v = value.apply(this, arguments);
				if (typeof v !== "function") throw new Error();
				set(this, id).ease = v;
			};
		}
		function transition_easeVarying(value) {
			if (typeof value !== "function") throw new Error();
			return this.each(easeVarying(this._id, value));
		}
		function transition_filter(match) {
			if (typeof match !== "function") match = matcher(match);
			for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = [], node, i = 0; i < n; ++i) if ((node = group[i]) && match.call(node, node.__data__, i, group)) subgroup.push(node);
			return new Transition(subgroups, this._parents, this._name, this._id);
		}
		function transition_merge(transition) {
			if (transition._id !== this._id) throw new Error();
			for (var groups0 = this._groups, groups1 = transition._groups, m0 = groups0.length, m1 = groups1.length, m = Math.min(m0, m1), merges = new Array(m0), j = 0; j < m; ++j) for (var group0 = groups0[j], group1 = groups1[j], n = group0.length, merge = merges[j] = new Array(n), node, i = 0; i < n; ++i) if (node = group0[i] || group1[i]) merge[i] = node;
			for (; j < m0; ++j) merges[j] = groups0[j];
			return new Transition(merges, this._parents, this._name, this._id);
		}
		function start(name) {
			return (name + "").trim().split(/^|\s+/).every(function(t) {
				var i = t.indexOf(".");
				if (i >= 0) t = t.slice(0, i);
				return !t || t === "start";
			});
		}
		function onFunction(id, name, listener) {
			var on0, on1, sit = start(name) ? init : set;
			return function() {
				var schedule = sit(this, id), on = schedule.on;
				if (on !== on0) (on1 = (on0 = on).copy()).on(name, listener);
				schedule.on = on1;
			};
		}
		function transition_on(name, listener) {
			var id = this._id;
			return arguments.length < 2 ? get(this.node(), id).on.on(name) : this.each(onFunction(id, name, listener));
		}
		function removeFunction(id) {
			return function() {
				var parent = this.parentNode;
				for (var i in this.__transition) if (+i !== id) return;
				if (parent) parent.removeChild(this);
			};
		}
		function transition_remove() {
			return this.on("end.remove", removeFunction(this._id));
		}
		function transition_select(select) {
			var name = this._name, id = this._id;
			if (typeof select !== "function") select = selector(select);
			for (var groups = this._groups, m = groups.length, subgroups = new Array(m), j = 0; j < m; ++j) for (var group = groups[j], n = group.length, subgroup = subgroups[j] = new Array(n), node, subnode, i = 0; i < n; ++i) if ((node = group[i]) && (subnode = select.call(node, node.__data__, i, group))) {
				if ("__data__" in node) subnode.__data__ = node.__data__;
				subgroup[i] = subnode;
				schedule(subgroup[i], name, id, i, subgroup, get(node, id));
			}
			return new Transition(subgroups, this._parents, name, id);
		}
		function transition_selectAll(select) {
			var name = this._name, id = this._id;
			if (typeof select !== "function") select = selectorAll(select);
			for (var groups = this._groups, m = groups.length, subgroups = [], parents = [], j = 0; j < m; ++j) for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) if (node = group[i]) {
				for (var children = select.call(node, node.__data__, i, group), child, inherit = get(node, id), k = 0, l = children.length; k < l; ++k) if (child = children[k]) schedule(child, name, id, k, children, inherit);
				subgroups.push(children);
				parents.push(node);
			}
			return new Transition(subgroups, parents, name, id);
		}
		var Selection = selection.prototype.constructor;
		function transition_selection() {
			return new Selection(this._groups, this._parents);
		}
		function styleNull(name, interpolate) {
			var string00, string10, interpolate0;
			return function() {
				var string0 = styleValue(this, name), string1 = (this.style.removeProperty(name), styleValue(this, name));
				return string0 === string1 ? null : string0 === string00 && string1 === string10 ? interpolate0 : interpolate0 = interpolate(string00 = string0, string10 = string1);
			};
		}
		function styleRemove(name) {
			return function() {
				this.style.removeProperty(name);
			};
		}
		function styleConstant(name, interpolate, value1) {
			var string00, string1 = value1 + "", interpolate0;
			return function() {
				var string0 = styleValue(this, name);
				return string0 === string1 ? null : string0 === string00 ? interpolate0 : interpolate0 = interpolate(string00 = string0, value1);
			};
		}
		function styleFunction(name, interpolate, value) {
			var string00, string10, interpolate0;
			return function() {
				var string0 = styleValue(this, name), value1 = value(this), string1 = value1 + "";
				if (value1 == null) string1 = value1 = (this.style.removeProperty(name), styleValue(this, name));
				return string0 === string1 ? null : string0 === string00 && string1 === string10 ? interpolate0 : (string10 = string1, interpolate0 = interpolate(string00 = string0, value1));
			};
		}
		function styleMaybeRemove(id, name) {
			var on0, on1, listener0, key = "style." + name, event = "end." + key, remove;
			return function() {
				var schedule = set(this, id), on = schedule.on, listener = schedule.value[key] == null ? remove || (remove = styleRemove(name)) : void 0;
				if (on !== on0 || listener0 !== listener) (on1 = (on0 = on).copy()).on(event, listener0 = listener);
				schedule.on = on1;
			};
		}
		function transition_style(name, value, priority) {
			var i = (name += "") === "transform" ? interpolateTransformCss : interpolate;
			return value == null ? this.styleTween(name, styleNull(name, i)).on("end.style." + name, styleRemove(name)) : typeof value === "function" ? this.styleTween(name, styleFunction(name, i, tweenValue(this, "style." + name, value))).each(styleMaybeRemove(this._id, name)) : this.styleTween(name, styleConstant(name, i, value), priority).on("end.style." + name, null);
		}
		function styleInterpolate(name, i, priority) {
			return function(t) {
				this.style.setProperty(name, i.call(this, t), priority);
			};
		}
		function styleTween(name, value, priority) {
			var t, i0;
			function tween() {
				var i = value.apply(this, arguments);
				if (i !== i0) t = (i0 = i) && styleInterpolate(name, i, priority);
				return t;
			}
			tween._value = value;
			return tween;
		}
		function transition_styleTween(name, value, priority) {
			var key = "style." + (name += "");
			if (arguments.length < 2) return (key = this.tween(key)) && key._value;
			if (value == null) return this.tween(key, null);
			if (typeof value !== "function") throw new Error();
			return this.tween(key, styleTween(name, value, priority == null ? "" : priority));
		}
		function textConstant(value) {
			return function() {
				this.textContent = value;
			};
		}
		function textFunction(value) {
			return function() {
				var value1 = value(this);
				this.textContent = value1 == null ? "" : value1;
			};
		}
		function transition_text(value) {
			return this.tween("text", typeof value === "function" ? textFunction(tweenValue(this, "text", value)) : textConstant(value == null ? "" : value + ""));
		}
		function textInterpolate(i) {
			return function(t) {
				this.textContent = i.call(this, t);
			};
		}
		function textTween(value) {
			var t0, i0;
			function tween() {
				var i = value.apply(this, arguments);
				if (i !== i0) t0 = (i0 = i) && textInterpolate(i);
				return t0;
			}
			tween._value = value;
			return tween;
		}
		function transition_textTween(value) {
			var key = "text";
			if (arguments.length < 1) return (key = this.tween(key)) && key._value;
			if (value == null) return this.tween(key, null);
			if (typeof value !== "function") throw new Error();
			return this.tween(key, textTween(value));
		}
		function transition_transition() {
			var name = this._name, id0 = this._id, id1 = newId();
			for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) if (node = group[i]) {
				var inherit = get(node, id0);
				schedule(node, name, id1, i, group, {
					time: inherit.time + inherit.delay + inherit.duration,
					delay: 0,
					duration: inherit.duration,
					ease: inherit.ease
				});
			}
			return new Transition(groups, this._parents, name, id1);
		}
		function transition_end() {
			var on0, on1, that = this, id = that._id, size = that.size();
			return new Promise(function(resolve, reject) {
				var cancel = { value: reject }, end = { value: function() {
					if (--size === 0) resolve();
				} };
				that.each(function() {
					var schedule = set(this, id), on = schedule.on;
					if (on !== on0) {
						on1 = (on0 = on).copy();
						on1._.cancel.push(cancel);
						on1._.interrupt.push(cancel);
						on1._.end.push(end);
					}
					schedule.on = on1;
				});
				if (size === 0) resolve();
			});
		}
		var id = 0;
		function Transition(groups, parents, name, id) {
			this._groups = groups;
			this._parents = parents;
			this._name = name;
			this._id = id;
		}
		function transition(name) {
			return selection().transition(name);
		}
		function newId() {
			return ++id;
		}
		var selection_prototype = selection.prototype;
		Transition.prototype = transition.prototype = {
			constructor: Transition,
			select: transition_select,
			selectAll: transition_selectAll,
			selectChild: selection_prototype.selectChild,
			selectChildren: selection_prototype.selectChildren,
			filter: transition_filter,
			merge: transition_merge,
			selection: transition_selection,
			transition: transition_transition,
			call: selection_prototype.call,
			nodes: selection_prototype.nodes,
			node: selection_prototype.node,
			size: selection_prototype.size,
			empty: selection_prototype.empty,
			each: selection_prototype.each,
			on: transition_on,
			attr: transition_attr,
			attrTween: transition_attrTween,
			style: transition_style,
			styleTween: transition_styleTween,
			text: transition_text,
			textTween: transition_textTween,
			remove: transition_remove,
			tween: transition_tween,
			delay: transition_delay,
			duration: transition_duration,
			ease: transition_ease,
			easeVarying: transition_easeVarying,
			end: transition_end,
			[Symbol.iterator]: selection_prototype[Symbol.iterator]
		};
		var defaultTiming = {
			time: null,
			delay: 0,
			duration: 250,
			ease: cubicInOut
		};
		function inherit(node, id) {
			var timing;
			while (!(timing = node.__transition) || !(timing = timing[id])) if (!(node = node.parentNode)) throw new Error(`transition ${id} not found`);
			return timing;
		}
		function selection_transition(name) {
			var id, timing;
			if (name instanceof Transition) id = name._id, name = name._name;
			else id = newId(), (timing = defaultTiming).time = now(), name = name == null ? null : name + "";
			for (var groups = this._groups, m = groups.length, j = 0; j < m; ++j) for (var group = groups[j], n = group.length, node, i = 0; i < n; ++i) if (node = group[i]) schedule(node, name, id, i, group, timing || inherit(node, id));
			return new Transition(groups, this._parents, name, id);
		}
		selection.prototype.interrupt = selection_interrupt;
		selection.prototype.transition = selection_transition;
		//#endregion
		//#region ../../node_modules/.pnpm/d3-zoom@3.0.1/node_modules/d3-zoom/dist/d3-zoom.mjs
		var constant = (x) => () => x;
		function ZoomEvent(type, { sourceEvent, target, transform, dispatch }) {
			Object.defineProperties(this, {
				type: {
					value: type,
					enumerable: true,
					configurable: true
				},
				sourceEvent: {
					value: sourceEvent,
					enumerable: true,
					configurable: true
				},
				target: {
					value: target,
					enumerable: true,
					configurable: true
				},
				transform: {
					value: transform,
					enumerable: true,
					configurable: true
				},
				_: { value: dispatch }
			});
		}
		function Transform(k, x, y) {
			this.k = k;
			this.x = x;
			this.y = y;
		}
		Transform.prototype = {
			constructor: Transform,
			scale: function(k) {
				return k === 1 ? this : new Transform(this.k * k, this.x, this.y);
			},
			translate: function(x, y) {
				return x === 0 & y === 0 ? this : new Transform(this.k, this.x + this.k * x, this.y + this.k * y);
			},
			apply: function(point) {
				return [point[0] * this.k + this.x, point[1] * this.k + this.y];
			},
			applyX: function(x) {
				return x * this.k + this.x;
			},
			applyY: function(y) {
				return y * this.k + this.y;
			},
			invert: function(location) {
				return [(location[0] - this.x) / this.k, (location[1] - this.y) / this.k];
			},
			invertX: function(x) {
				return (x - this.x) / this.k;
			},
			invertY: function(y) {
				return (y - this.y) / this.k;
			},
			rescaleX: function(x) {
				return x.copy().domain(x.range().map(this.invertX, this).map(x.invert, x));
			},
			rescaleY: function(y) {
				return y.copy().domain(y.range().map(this.invertY, this).map(y.invert, y));
			},
			toString: function() {
				return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
			}
		};
		var identity$1 = new Transform(1, 0, 0);
		transform.prototype = Transform.prototype;
		function transform(node) {
			while (!node.__zoom) if (!(node = node.parentNode)) return identity$1;
			return node.__zoom;
		}
		function nopropagation(event) {
			event.stopImmediatePropagation();
		}
		function noevent(event) {
			event.preventDefault();
			event.stopImmediatePropagation();
		}
		function defaultFilter(event) {
			return (!event.ctrlKey || event.type === "wheel") && !event.button;
		}
		function defaultExtent() {
			var e = this;
			if (e instanceof SVGElement) {
				e = e.ownerSVGElement || e;
				if (e.hasAttribute("viewBox")) {
					e = e.viewBox.baseVal;
					return [[e.x, e.y], [e.x + e.width, e.y + e.height]];
				}
				return [[0, 0], [e.width.baseVal.value, e.height.baseVal.value]];
			}
			return [[0, 0], [e.clientWidth, e.clientHeight]];
		}
		function defaultTransform() {
			return this.__zoom || identity$1;
		}
		function defaultWheelDelta(event) {
			return -event.deltaY * (event.deltaMode === 1 ? .05 : event.deltaMode ? 1 : .002) * (event.ctrlKey ? 10 : 1);
		}
		function defaultTouchable() {
			return navigator.maxTouchPoints || "ontouchstart" in this;
		}
		function defaultConstrain(transform, extent, translateExtent) {
			var dx0 = transform.invertX(extent[0][0]) - translateExtent[0][0], dx1 = transform.invertX(extent[1][0]) - translateExtent[1][0], dy0 = transform.invertY(extent[0][1]) - translateExtent[0][1], dy1 = transform.invertY(extent[1][1]) - translateExtent[1][1];
			return transform.translate(dx1 > dx0 ? (dx0 + dx1) / 2 : Math.min(0, dx0) || Math.max(0, dx1), dy1 > dy0 ? (dy0 + dy1) / 2 : Math.min(0, dy0) || Math.max(0, dy1));
		}
		function zoom() {
			var filter = defaultFilter, extent = defaultExtent, constrain = defaultConstrain, wheelDelta = defaultWheelDelta, touchable = defaultTouchable, scaleExtent = [0, Infinity], translateExtent = [[-Infinity, -Infinity], [Infinity, Infinity]], duration = 250, interpolate = zoom$1, listeners = dispatch("start", "zoom", "end"), touchstarting, touchfirst, touchending, touchDelay = 500, wheelDelay = 150, clickDistance2 = 0, tapDistance = 10;
			function zoom(selection) {
				selection.property("__zoom", defaultTransform).on("wheel.zoom", wheeled, { passive: false }).on("mousedown.zoom", mousedowned).on("dblclick.zoom", dblclicked).filter(touchable).on("touchstart.zoom", touchstarted).on("touchmove.zoom", touchmoved).on("touchend.zoom touchcancel.zoom", touchended).style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
			}
			zoom.transform = function(collection, transform, point, event) {
				var selection = collection.selection ? collection.selection() : collection;
				selection.property("__zoom", defaultTransform);
				if (collection !== selection) schedule(collection, transform, point, event);
				else selection.interrupt().each(function() {
					gesture(this, arguments).event(event).start().zoom(null, typeof transform === "function" ? transform.apply(this, arguments) : transform).end();
				});
			};
			zoom.scaleBy = function(selection, k, p, event) {
				zoom.scaleTo(selection, function() {
					return this.__zoom.k * (typeof k === "function" ? k.apply(this, arguments) : k);
				}, p, event);
			};
			zoom.scaleTo = function(selection, k, p, event) {
				zoom.transform(selection, function() {
					var e = extent.apply(this, arguments), t0 = this.__zoom, p0 = p == null ? centroid(e) : typeof p === "function" ? p.apply(this, arguments) : p, p1 = t0.invert(p0), k1 = typeof k === "function" ? k.apply(this, arguments) : k;
					return constrain(translate(scale(t0, k1), p0, p1), e, translateExtent);
				}, p, event);
			};
			zoom.translateBy = function(selection, x, y, event) {
				zoom.transform(selection, function() {
					return constrain(this.__zoom.translate(typeof x === "function" ? x.apply(this, arguments) : x, typeof y === "function" ? y.apply(this, arguments) : y), extent.apply(this, arguments), translateExtent);
				}, null, event);
			};
			zoom.translateTo = function(selection, x, y, p, event) {
				zoom.transform(selection, function() {
					var e = extent.apply(this, arguments), t = this.__zoom, p0 = p == null ? centroid(e) : typeof p === "function" ? p.apply(this, arguments) : p;
					return constrain(identity$1.translate(p0[0], p0[1]).scale(t.k).translate(typeof x === "function" ? -x.apply(this, arguments) : -x, typeof y === "function" ? -y.apply(this, arguments) : -y), e, translateExtent);
				}, p, event);
			};
			function scale(transform, k) {
				k = Math.max(scaleExtent[0], Math.min(scaleExtent[1], k));
				return k === transform.k ? transform : new Transform(k, transform.x, transform.y);
			}
			function translate(transform, p0, p1) {
				var x = p0[0] - p1[0] * transform.k, y = p0[1] - p1[1] * transform.k;
				return x === transform.x && y === transform.y ? transform : new Transform(transform.k, x, y);
			}
			function centroid(extent) {
				return [(+extent[0][0] + +extent[1][0]) / 2, (+extent[0][1] + +extent[1][1]) / 2];
			}
			function schedule(transition, transform, point, event) {
				transition.on("start.zoom", function() {
					gesture(this, arguments).event(event).start();
				}).on("interrupt.zoom end.zoom", function() {
					gesture(this, arguments).event(event).end();
				}).tween("zoom", function() {
					var that = this, args = arguments, g = gesture(that, args).event(event), e = extent.apply(that, args), p = point == null ? centroid(e) : typeof point === "function" ? point.apply(that, args) : point, w = Math.max(e[1][0] - e[0][0], e[1][1] - e[0][1]), a = that.__zoom, b = typeof transform === "function" ? transform.apply(that, args) : transform, i = interpolate(a.invert(p).concat(w / a.k), b.invert(p).concat(w / b.k));
					return function(t) {
						if (t === 1) t = b;
						else {
							var l = i(t), k = w / l[2];
							t = new Transform(k, p[0] - l[0] * k, p[1] - l[1] * k);
						}
						g.zoom(null, t);
					};
				});
			}
			function gesture(that, args, clean) {
				return !clean && that.__zooming || new Gesture(that, args);
			}
			function Gesture(that, args) {
				this.that = that;
				this.args = args;
				this.active = 0;
				this.sourceEvent = null;
				this.extent = extent.apply(that, args);
				this.taps = 0;
			}
			Gesture.prototype = {
				event: function(event) {
					if (event) this.sourceEvent = event;
					return this;
				},
				start: function() {
					if (++this.active === 1) {
						this.that.__zooming = this;
						this.emit("start");
					}
					return this;
				},
				zoom: function(key, transform) {
					if (this.mouse && key !== "mouse") this.mouse[1] = transform.invert(this.mouse[0]);
					if (this.touch0 && key !== "touch") this.touch0[1] = transform.invert(this.touch0[0]);
					if (this.touch1 && key !== "touch") this.touch1[1] = transform.invert(this.touch1[0]);
					this.that.__zoom = transform;
					this.emit("zoom");
					return this;
				},
				end: function() {
					if (--this.active === 0) {
						delete this.that.__zooming;
						this.emit("end");
					}
					return this;
				},
				emit: function(type) {
					var d = select(this.that).datum();
					listeners.call(type, this.that, new ZoomEvent(type, {
						sourceEvent: this.sourceEvent,
						target: zoom,
						transform: this.that.__zoom,
						dispatch: listeners
					}), d);
				}
			};
			function wheeled(event, ...args) {
				if (!filter.apply(this, arguments)) return;
				var g = gesture(this, args).event(event), t = this.__zoom, k = Math.max(scaleExtent[0], Math.min(scaleExtent[1], t.k * Math.pow(2, wheelDelta.apply(this, arguments)))), p = pointer(event);
				if (g.wheel) {
					if (g.mouse[0][0] !== p[0] || g.mouse[0][1] !== p[1]) g.mouse[1] = t.invert(g.mouse[0] = p);
					clearTimeout(g.wheel);
				} else if (t.k === k) return;
				else {
					g.mouse = [p, t.invert(p)];
					interrupt(this);
					g.start();
				}
				noevent(event);
				g.wheel = setTimeout(wheelidled, wheelDelay);
				g.zoom("mouse", constrain(translate(scale(t, k), g.mouse[0], g.mouse[1]), g.extent, translateExtent));
				function wheelidled() {
					g.wheel = null;
					g.end();
				}
			}
			function mousedowned(event, ...args) {
				if (touchending || !filter.apply(this, arguments)) return;
				var currentTarget = event.currentTarget, g = gesture(this, args, true).event(event), v = select(event.view).on("mousemove.zoom", mousemoved, true).on("mouseup.zoom", mouseupped, true), p = pointer(event, currentTarget), x0 = event.clientX, y0 = event.clientY;
				nodrag(event.view);
				nopropagation(event);
				g.mouse = [p, this.__zoom.invert(p)];
				interrupt(this);
				g.start();
				function mousemoved(event) {
					noevent(event);
					if (!g.moved) {
						var dx = event.clientX - x0, dy = event.clientY - y0;
						g.moved = dx * dx + dy * dy > clickDistance2;
					}
					g.event(event).zoom("mouse", constrain(translate(g.that.__zoom, g.mouse[0] = pointer(event, currentTarget), g.mouse[1]), g.extent, translateExtent));
				}
				function mouseupped(event) {
					v.on("mousemove.zoom mouseup.zoom", null);
					yesdrag(event.view, g.moved);
					noevent(event);
					g.event(event).end();
				}
			}
			function dblclicked(event, ...args) {
				if (!filter.apply(this, arguments)) return;
				var t0 = this.__zoom, p0 = pointer(event.changedTouches ? event.changedTouches[0] : event, this), p1 = t0.invert(p0), k1 = t0.k * (event.shiftKey ? .5 : 2), t1 = constrain(translate(scale(t0, k1), p0, p1), extent.apply(this, args), translateExtent);
				noevent(event);
				if (duration > 0) select(this).transition().duration(duration).call(schedule, t1, p0, event);
				else select(this).call(zoom.transform, t1, p0, event);
			}
			function touchstarted(event, ...args) {
				if (!filter.apply(this, arguments)) return;
				var touches = event.touches, n = touches.length, g = gesture(this, args, event.changedTouches.length === n).event(event), started, i, t, p;
				nopropagation(event);
				for (i = 0; i < n; ++i) {
					t = touches[i], p = pointer(t, this);
					p = [
						p,
						this.__zoom.invert(p),
						t.identifier
					];
					if (!g.touch0) g.touch0 = p, started = true, g.taps = 1 + !!touchstarting;
					else if (!g.touch1 && g.touch0[2] !== p[2]) g.touch1 = p, g.taps = 0;
				}
				if (touchstarting) touchstarting = clearTimeout(touchstarting);
				if (started) {
					if (g.taps < 2) touchfirst = p[0], touchstarting = setTimeout(function() {
						touchstarting = null;
					}, touchDelay);
					interrupt(this);
					g.start();
				}
			}
			function touchmoved(event, ...args) {
				if (!this.__zooming) return;
				var g = gesture(this, args).event(event), touches = event.changedTouches, n = touches.length, i, t, p, l;
				noevent(event);
				for (i = 0; i < n; ++i) {
					t = touches[i], p = pointer(t, this);
					if (g.touch0 && g.touch0[2] === t.identifier) g.touch0[0] = p;
					else if (g.touch1 && g.touch1[2] === t.identifier) g.touch1[0] = p;
				}
				t = g.that.__zoom;
				if (g.touch1) {
					var p0 = g.touch0[0], l0 = g.touch0[1], p1 = g.touch1[0], l1 = g.touch1[1], dp = (dp = p1[0] - p0[0]) * dp + (dp = p1[1] - p0[1]) * dp, dl = (dl = l1[0] - l0[0]) * dl + (dl = l1[1] - l0[1]) * dl;
					t = scale(t, Math.sqrt(dp / dl));
					p = [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2];
					l = [(l0[0] + l1[0]) / 2, (l0[1] + l1[1]) / 2];
				} else if (g.touch0) p = g.touch0[0], l = g.touch0[1];
				else return;
				g.zoom("touch", constrain(translate(t, p, l), g.extent, translateExtent));
			}
			function touchended(event, ...args) {
				if (!this.__zooming) return;
				var g = gesture(this, args).event(event), touches = event.changedTouches, n = touches.length, i, t;
				nopropagation(event);
				if (touchending) clearTimeout(touchending);
				touchending = setTimeout(function() {
					touchending = null;
				}, touchDelay);
				for (i = 0; i < n; ++i) {
					t = touches[i];
					if (g.touch0 && g.touch0[2] === t.identifier) delete g.touch0;
					else if (g.touch1 && g.touch1[2] === t.identifier) delete g.touch1;
				}
				if (g.touch1 && !g.touch0) g.touch0 = g.touch1, delete g.touch1;
				if (g.touch0) g.touch0[1] = this.__zoom.invert(g.touch0[0]);
				else {
					g.end();
					if (g.taps === 2) {
						t = pointer(t, this);
						if (Math.hypot(touchfirst[0] - t[0], touchfirst[1] - t[1]) < tapDistance) {
							var p = select(this).on("dblclick.zoom");
							if (p) p.apply(this, arguments);
						}
					}
				}
			}
			zoom.wheelDelta = function(_) {
				return arguments.length ? (wheelDelta = typeof _ === "function" ? _ : constant(+_), zoom) : wheelDelta;
			};
			zoom.filter = function(_) {
				return arguments.length ? (filter = typeof _ === "function" ? _ : constant(!!_), zoom) : filter;
			};
			zoom.touchable = function(_) {
				return arguments.length ? (touchable = typeof _ === "function" ? _ : constant(!!_), zoom) : touchable;
			};
			zoom.extent = function(_) {
				return arguments.length ? (extent = typeof _ === "function" ? _ : constant([[+_[0][0], +_[0][1]], [+_[1][0], +_[1][1]]]), zoom) : extent;
			};
			zoom.scaleExtent = function(_) {
				return arguments.length ? (scaleExtent[0] = +_[0], scaleExtent[1] = +_[1], zoom) : [scaleExtent[0], scaleExtent[1]];
			};
			zoom.translateExtent = function(_) {
				return arguments.length ? (translateExtent[0][0] = +_[0][0], translateExtent[1][0] = +_[1][0], translateExtent[0][1] = +_[0][1], translateExtent[1][1] = +_[1][1], zoom) : [[translateExtent[0][0], translateExtent[0][1]], [translateExtent[1][0], translateExtent[1][1]]];
			};
			zoom.constrain = function(_) {
				return arguments.length ? (constrain = _, zoom) : constrain;
			};
			zoom.duration = function(_) {
				return arguments.length ? (duration = +_, zoom) : duration;
			};
			zoom.interpolate = function(_) {
				return arguments.length ? (interpolate = _, zoom) : interpolate;
			};
			zoom.on = function() {
				var value = listeners.on.apply(listeners, arguments);
				return value === listeners ? zoom : value;
			};
			zoom.clickDistance = function(_) {
				return arguments.length ? (clickDistance2 = (_ = +_) * _, zoom) : Math.sqrt(clickDistance2);
			};
			zoom.tapDistance = function(_) {
				return arguments.length ? (tapDistance = +_, zoom) : tapDistance;
			};
			return zoom;
		}
		//#endregion
		//#region ../../node_modules/.pnpm/@xyflow+system@1.0.2/node_modules/@xyflow/system/dist/index.js
		const errorMessages = {
			error001: (lib = "react") => `Seems like you have not used ${lib === "svelte" ? "SvelteFlowProvider" : "ReactFlowProvider"} as an ancestor. Help: https://${lib}flow.dev/error#001`,
			error002: () => "It looks like you've created a new nodeTypes or edgeTypes object. If this wasn't on purpose please define the nodeTypes/edgeTypes outside of the component or memoize them.",
			error003: (nodeType) => `Node type "${nodeType}" not found. Using fallback type "default".`,
			error004: () => "The parent container needs a width and a height to render the graph.",
			error005: () => "Only child nodes can use a parent extent.",
			error006: () => "Can't create edge. An edge needs a source and a target.",
			error007: (id) => `The old edge with id=${id} does not exist.`,
			error009: (type) => `Marker type "${type}" doesn't exist.`,
			error008: (handleType, { id, sourceHandle, targetHandle }) => `Couldn't create edge for ${handleType} handle id: "${handleType === "source" ? sourceHandle : targetHandle}", edge id: ${id}.`,
			error010: () => "Handle: No node id found. Make sure to only use a Handle inside a custom Node.",
			error011: (edgeType) => `Edge type "${edgeType}" not found. Using fallback type "default".`,
			error012: (id) => `Node with id "${id}" does not exist, it may have been removed. This can happen when a node is deleted before the "onNodeClick" handler is called.`,
			error013: (lib = "react") => `It seems that you haven't loaded the styles. Please import '@xyflow/${lib}/dist/style.css' or base.css to make sure everything is working properly.`,
			error014: () => "useNodeConnections: No node ID found. Call useNodeConnections inside a custom Node or provide a node ID.",
			error015: () => "It seems that you are trying to drag a node that is not initialized. Please use onNodesChange as explained in the docs.",
			error016: (id) => `Edge with id "${id}" does not exist, it may have been removed. This can happen when an edge is deleted before the "onEdgeClick" handler is called.`
		};
		const infiniteExtent = [[Number.NEGATIVE_INFINITY, Number.NEGATIVE_INFINITY], [Number.POSITIVE_INFINITY, Number.POSITIVE_INFINITY]];
		const elementSelectionKeys = [
			"Enter",
			" ",
			"Escape"
		];
		const defaultAriaLabelConfig = {
			"node.a11yDescription.default": "Press enter or space to select a node. You can then use the arrow keys to move the node around. Press delete to remove it and escape to cancel.",
			"node.a11yDescription.keyboardDisabled": "Press enter or space to select a node. Press delete to remove it and escape to cancel.",
			"node.a11yDescription.ariaLiveMessage": ({ direction, x, y }) => `Moved selected node ${direction}. New position, x: ${x}, y: ${y}`,
			"edge.a11yDescription.default": "Press enter or space to select an edge. You can then press delete to remove it or escape to cancel.",
			"controls.ariaLabel": "Control Panel",
			"controls.zoomIn.ariaLabel": "Zoom In",
			"controls.zoomOut.ariaLabel": "Zoom Out",
			"controls.fitView.ariaLabel": "Fit View",
			"controls.interactive.ariaLabel": "Toggle Interactivity",
			"minimap.ariaLabel": "Mini Map",
			"handle.ariaLabel": "Handle"
		};
		/**
		* The `ConnectionMode` is used to set the mode of connection between nodes.
		* The `Strict` mode is the default one and only allows source to target edges.
		* `Loose` mode allows source to source and target to target edges as well.
		*
		* @public
		*/
		let ConnectionMode = /* @__PURE__ */ function(ConnectionMode) {
			ConnectionMode["Strict"] = "strict";
			ConnectionMode["Loose"] = "loose";
			return ConnectionMode;
		}({});
		/**
		* This enum is used to set the different modes of panning the viewport when the
		* user scrolls. The `Free` mode allows the user to pan in any direction by scrolling
		* with a device like a trackpad. The `Vertical` and `Horizontal` modes restrict
		* scroll panning to only the vertical or horizontal axis, respectively.
		*
		* @public
		*/
		let PanOnScrollMode = /* @__PURE__ */ function(PanOnScrollMode) {
			PanOnScrollMode["Free"] = "free";
			PanOnScrollMode["Vertical"] = "vertical";
			PanOnScrollMode["Horizontal"] = "horizontal";
			return PanOnScrollMode;
		}({});
		let SelectionMode = /* @__PURE__ */ function(SelectionMode) {
			SelectionMode["Partial"] = "partial";
			SelectionMode["Full"] = "full";
			return SelectionMode;
		}({});
		const initialConnection = {
			inProgress: false,
			isValid: null,
			from: null,
			fromHandle: null,
			fromPosition: null,
			fromNode: null,
			to: null,
			toHandle: null,
			toPosition: null,
			toNode: null,
			pointer: null
		};
		/**
		* If you set the `connectionLineType` prop on your [`<ReactFlow />`](/api-reference/react-flow#connection-connectionLineType)
		*component, it will dictate the style of connection line rendered when creating
		*new edges.
		*
		* @public
		*
		* @remarks If you choose to render a custom connection line component, this value will be
		*passed to your component as part of its [`ConnectionLineComponentProps`](/api-reference/types/connection-line-component-props).
		*/
		let ConnectionLineType = /* @__PURE__ */ function(ConnectionLineType) {
			ConnectionLineType["Bezier"] = "default";
			ConnectionLineType["Straight"] = "straight";
			ConnectionLineType["Step"] = "step";
			ConnectionLineType["SmoothStep"] = "smoothstep";
			ConnectionLineType["SimpleBezier"] = "simplebezier";
			return ConnectionLineType;
		}({});
		/**
		* Edges may optionally have a marker on either end. The MarkerType type enumerates
		* the options available to you when configuring a given marker.
		*
		* @public
		*/
		let MarkerType = /* @__PURE__ */ function(MarkerType) {
			MarkerType["Arrow"] = "arrow";
			MarkerType["ArrowClosed"] = "arrowclosed";
			return MarkerType;
		}({});
		/**
		* While [`PanelPosition`](/api-reference/types/panel-position) can be used to place a
		* component in the corners of a container, the `Position` enum is less precise and used
		* primarily in relation to edges and handles.
		*
		* @public
		*/
		let Position = /* @__PURE__ */ function(Position) {
			Position["Left"] = "left";
			Position["Top"] = "top";
			Position["Right"] = "right";
			Position["Bottom"] = "bottom";
			return Position;
		}({});
		const oppositePosition = {
			["left"]: "right",
			["right"]: "left",
			["top"]: "bottom",
			["bottom"]: "top"
		};
		/**
		* Test whether an object is usable as an Edge
		* @public
		* @remarks In TypeScript this is a type guard that will narrow the type of whatever you pass in to Edge if it returns true
		* @param element - The element to test
		* @returns A boolean indicating whether the element is an Edge
		*/
		const isEdgeBase = (element) => !!element && typeof element === "object" && "id" in element && "source" in element && "target" in element;
		/**
		* Test whether an object is usable as a Node
		* @public
		* @remarks In TypeScript this is a type guard that will narrow the type of whatever you pass in to Node if it returns true
		* @param element - The element to test
		* @returns A boolean indicating whether the element is an Node
		*/
		const isNodeBase = (element) => !!element && typeof element === "object" && "id" in element && "position" in element && !("source" in element) && !("target" in element);
		const isInternalNodeBase = (element) => !!element && typeof element === "object" && "id" in element && "internals" in element && !("source" in element) && !("target" in element);
		const getNodePositionWithOrigin = (node, nodeOrigin = [0, 0]) => {
			const { width, height } = getNodeDimensions(node);
			const origin = node.origin ?? nodeOrigin;
			const offsetX = width * origin[0];
			const offsetY = height * origin[1];
			return {
				x: node.position.x - offsetX,
				y: node.position.y - offsetY
			};
		};
		/**
		* Returns the bounding box that contains all the given nodes in an array. This can
		* be useful when combined with [`getViewportForBounds`](/api-reference/utils/get-viewport-for-bounds)
		* to calculate the correct transform to fit the given nodes in a viewport.
		* @public
		* @remarks Useful when combined with {@link getViewportForBounds} to calculate the correct transform to fit the given nodes in a viewport.
		* @param nodes - Nodes to calculate the bounds for.
		* @returns Bounding box enclosing all nodes.
		*
		* @remarks This function was previously called `getRectOfNodes`
		*
		* @example
		* ```js
		*import { getNodesBounds } from '@xyflow/react';
		*
		*const nodes = [
		*  {
		*    id: 'a',
		*    position: { x: 0, y: 0 },
		*    data: { label: 'a' },
		*    width: 50,
		*    height: 25,
		*  },
		*  {
		*    id: 'b',
		*    position: { x: 100, y: 100 },
		*    data: { label: 'b' },
		*    width: 50,
		*    height: 25,
		*  },
		*];
		*
		*const bounds = getNodesBounds(nodes);
		*```
		*/
		const getNodesBounds = (nodes, params = { nodeOrigin: [0, 0] }) => {
			if (nodes.length === 0) return {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			};
			let hasNode = false;
			const box = nodes.reduce((currBox, nodeOrId) => {
				const isId = typeof nodeOrId === "string";
				let currentNode = !params.nodeLookup && !isId ? nodeOrId : void 0;
				if (params.nodeLookup) currentNode = isId ? params.nodeLookup.get(nodeOrId) : !isInternalNodeBase(nodeOrId) ? params.nodeLookup.get(nodeOrId.id) : nodeOrId;
				if (!currentNode) return currBox;
				hasNode = true;
				return getBoundsOfBoxes(currBox, nodeToBox(currentNode, params.nodeOrigin));
			}, {
				x: Infinity,
				y: Infinity,
				x2: -Infinity,
				y2: -Infinity
			});
			return hasNode ? boxToRect(box) : {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			};
		};
		/**
		* Determines a bounding box that contains all given nodes in an array
		* @internal
		*/
		const getInternalNodesBounds = (nodeLookup, params = {}) => {
			let box = {
				x: Infinity,
				y: Infinity,
				x2: -Infinity,
				y2: -Infinity
			};
			let hasVisibleNodes = false;
			nodeLookup.forEach((node) => {
				if (params.filter === void 0 || params.filter(node)) {
					box = getBoundsOfBoxes(box, nodeToBox(node));
					hasVisibleNodes = true;
				}
			});
			return hasVisibleNodes ? boxToRect(box) : {
				x: 0,
				y: 0,
				width: 0,
				height: 0
			};
		};
		const getNodesInside = (nodes, rect, [tx, ty, tScale] = [
			0,
			0,
			1
		], partially = false, excludeNonSelectableNodes = false) => {
			const paneX = (rect.x - tx) / tScale;
			const paneY = (rect.y - ty) / tScale;
			const paneWidth = rect.width / tScale;
			const paneHeight = rect.height / tScale;
			const visibleNodes = [];
			for (const node of nodes.values()) {
				const { measured, selectable = true, hidden = false } = node;
				if (excludeNonSelectableNodes && !selectable || hidden) continue;
				const width = measured.width ?? node.width ?? node.initialWidth ?? 0;
				const height = measured.height ?? node.height ?? node.initialHeight ?? 0;
				const { x, y } = node.internals.positionAbsolute;
				const overlappingArea = getRectsOverlappingArea(paneX, paneY, paneWidth, paneHeight, x, y, width, height);
				const area = width * height;
				const partiallyVisible = partially && overlappingArea > 0;
				if (!node.internals.handleBounds || partiallyVisible || overlappingArea >= area || node.dragging) visibleNodes.push(node);
			}
			return visibleNodes;
		};
		function getFitViewNodes(nodeLookup, options) {
			const fitViewNodes = /* @__PURE__ */ new Map();
			const optionNodeIds = options?.nodes ? new Set(options.nodes.map((node) => node.id)) : null;
			nodeLookup.forEach((n) => {
				let isVisible;
				if (options?.includeHiddenNodes) {
					const { width, height } = getNodeDimensions(n);
					isVisible = width > 0 && height > 0;
				} else isVisible = Boolean(n.measured.width && n.measured.height && !n.hidden);
				if (isVisible && (!optionNodeIds || optionNodeIds.has(n.id))) fitViewNodes.set(n.id, n);
			});
			return fitViewNodes;
		}
		async function fitViewport({ nodes, width, height, panZoom, minZoom, maxZoom }, options) {
			if (nodes.size === 0) return true;
			const nodesToFit = getFitViewNodes(nodes, options);
			if (nodesToFit.size === 0) return true;
			const bounds = getInternalNodesBounds(nodesToFit);
			const viewport = getViewportForBounds(bounds, width, height, options?.minZoom ?? minZoom, options?.maxZoom ?? maxZoom, options?.padding ?? "5%");
			return panZoom.setViewport(viewport, {
				duration: options?.duration,
				ease: options?.ease,
				interpolate: options?.interpolate
			});
		}
		/**
		* This function calculates the next position of a node, taking into account the node's extent, parent node, and origin.
		*
		* @internal
		* @returns position, positionAbsolute
		*/
		function calculateNodePosition({ nodeId, nextPosition, nodeLookup, nodeOrigin = [0, 0], nodeExtent, onError }) {
			const node = nodeLookup.get(nodeId);
			const parentNode = node.parentId ? nodeLookup.get(node.parentId) : void 0;
			const { x: parentX, y: parentY } = parentNode ? parentNode.internals.positionAbsolute : {
				x: 0,
				y: 0
			};
			const origin = node.origin ?? nodeOrigin;
			const extent = getNodeExtent(node, nodeLookup, nodeExtent, onError);
			const positionAbsolute = isCoordinateExtent(extent) ? clampPosition(nextPosition, extent, node.measured) : nextPosition;
			if (node.measured.width === void 0 || node.measured.height === void 0) onError?.("015", errorMessages["error015"]());
			return {
				position: {
					x: positionAbsolute.x - parentX + (node.measured.width ?? 0) * origin[0],
					y: positionAbsolute.y - parentY + (node.measured.height ?? 0) * origin[1]
				},
				positionAbsolute
			};
		}
		/**
		* Pass in nodes & edges to delete, get arrays of nodes and edges that actually can be deleted
		* @internal
		* @param param.nodesToRemove - The nodes to remove
		* @param param.edgesToRemove - The edges to remove
		* @param param.nodes - All nodes
		* @param param.edges - All edges
		* @param param.onBeforeDelete - Callback to check which nodes and edges can be deleted
		* @returns nodes: nodes that can be deleted, edges: edges that can be deleted
		*/
		async function getElementsToRemove({ nodesToRemove = [], edgesToRemove = [], nodes, edges, onBeforeDelete }) {
			const nodeIds = new Set(nodesToRemove.map((node) => node.id));
			const matchingNodeMap = /* @__PURE__ */ new Map();
			const children = /* @__PURE__ */ new Map();
			for (const node of nodes) {
				if (node.deletable === false) continue;
				if (nodeIds.has(node.id)) matchingNodeMap.set(node.id, node);
				if (node.parentId) {
					const siblings = children.get(node.parentId) ?? [];
					siblings.push(node);
					children.set(node.parentId, siblings);
				}
			}
			const queue = [...matchingNodeMap.keys()];
			for (let index = 0; index < queue.length; index++) for (const child of children.get(queue[index]) ?? []) if (!matchingNodeMap.has(child.id)) {
				matchingNodeMap.set(child.id, child);
				queue.push(child.id);
			}
			const edgeIds = new Set(edgesToRemove.map((edge) => edge.id));
			const matchingEdgeMap = /* @__PURE__ */ new Map();
			for (const edge of edges) if (edge.deletable !== false && (matchingNodeMap.has(edge.source) || matchingNodeMap.has(edge.target))) matchingEdgeMap.set(edge.id, edge);
			for (const edge of edges) if (edge.deletable !== false && edgeIds.has(edge.id) && !matchingEdgeMap.has(edge.id)) matchingEdgeMap.set(edge.id, edge);
			const matchingNodes = nodes.filter((node) => matchingNodeMap.has(node.id));
			const matchingEdges = Array.from(matchingEdgeMap.values());
			if (!onBeforeDelete) return {
				edges: matchingEdges,
				nodes: matchingNodes
			};
			const onBeforeDeleteResult = await onBeforeDelete({
				nodes: matchingNodes,
				edges: matchingEdges
			});
			if (typeof onBeforeDeleteResult === "boolean") return onBeforeDeleteResult ? {
				edges: matchingEdges,
				nodes: matchingNodes
			} : {
				edges: [],
				nodes: []
			};
			return onBeforeDeleteResult;
		}
		function getNodeExtent(node, nodeLookup, nodeExtent, onError) {
			const parentNode = node.parentId ? nodeLookup.get(node.parentId) : void 0;
			const { x: parentX, y: parentY } = parentNode?.internals.positionAbsolute ?? {
				x: 0,
				y: 0
			};
			if (node.extent === "parent") {
				if (node.expandParent) return void 0;
				if (!parentNode) {
					onError?.("005", errorMessages["error005"]());
					return;
				}
				const { width, height } = getNodeDimensions(parentNode);
				return width && height ? [[parentX, parentY], [parentX + width, parentY + height]] : void 0;
			}
			if (parentNode && isCoordinateExtent(node.extent)) return [[node.extent[0][0] + parentX, node.extent[0][1] + parentY], [node.extent[1][0] + parentX, node.extent[1][1] + parentY]];
			return isCoordinateExtent(node.extent) ? node.extent : nodeExtent;
		}
		const clamp = (val, min = 0, max = 1) => Math.min(Math.max(val, min), max);
		const clampPosition = (position = {
			x: 0,
			y: 0
		}, extent, dimensions) => ({
			x: clamp(position.x, extent[0][0], extent[1][0] - (dimensions?.width ?? 0)),
			y: clamp(position.y, extent[0][1], extent[1][1] - (dimensions?.height ?? 0))
		});
		function clampPositionToParent(childPosition, childDimensions, parent) {
			const { width: parentWidth, height: parentHeight } = getNodeDimensions(parent);
			const { x: parentX, y: parentY } = parent.internals.positionAbsolute;
			return clampPosition(childPosition, [[parentX, parentY], [parentX + parentWidth, parentY + parentHeight]], childDimensions);
		}
		/**
		* Calculates the velocity of panning when the mouse is close to the edge of the canvas
		* @internal
		* @param value - One dimensional position of the mouse (x or y)
		* @param min - Minimal position on canvas before panning starts
		* @param max - Maximal position on canvas before panning starts
		* @returns - A number between 0 and 1 that represents the velocity of panning
		*/
		const calcAutoPanVelocity = (value, min, max) => {
			if (value < min) return clamp(Math.abs(value - min), 1, min) / min;
			else if (value > max) return -clamp(Math.abs(value - max), 1, min) / min;
			return 0;
		};
		const calcAutoPan = (pos, bounds, speed = 15, distance = 40) => {
			return [calcAutoPanVelocity(pos.x, distance, bounds.width - distance) * speed, calcAutoPanVelocity(pos.y, distance, bounds.height - distance) * speed];
		};
		const getBoundsOfBoxes = (box1, box2) => ({
			x: Math.min(box1.x, box2.x),
			y: Math.min(box1.y, box2.y),
			x2: Math.max(box1.x2, box2.x2),
			y2: Math.max(box1.y2, box2.y2)
		});
		const rectToBox = ({ x, y, width, height }) => ({
			x,
			y,
			x2: x + width,
			y2: y + height
		});
		const boxToRect = ({ x, y, x2, y2 }) => ({
			x,
			y,
			width: x2 - x,
			height: y2 - y
		});
		const nodeToRect = (node, nodeOrigin = [0, 0]) => {
			const { x, y } = isInternalNodeBase(node) ? node.internals.positionAbsolute : getNodePositionWithOrigin(node, nodeOrigin);
			return {
				x,
				y,
				width: node.measured?.width ?? node.width ?? node.initialWidth ?? 0,
				height: node.measured?.height ?? node.height ?? node.initialHeight ?? 0
			};
		};
		const nodeToBox = (node, nodeOrigin = [0, 0]) => {
			const { x, y } = isInternalNodeBase(node) ? node.internals.positionAbsolute : getNodePositionWithOrigin(node, nodeOrigin);
			return {
				x,
				y,
				x2: x + (node.measured?.width ?? node.width ?? node.initialWidth ?? 0),
				y2: y + (node.measured?.height ?? node.height ?? node.initialHeight ?? 0)
			};
		};
		const getBoundsOfRects = (rect1, rect2) => boxToRect(getBoundsOfBoxes(rectToBox(rect1), rectToBox(rect2)));
		const getRectsOverlappingArea = (aX, aY, aWidth, aHeight, bX, bY, bWidth, bHeight) => {
			const xOverlap = Math.max(0, Math.min(aX + aWidth, bX + bWidth) - Math.max(aX, bX));
			const yOverlap = Math.max(0, Math.min(aY + aHeight, bY + bHeight) - Math.max(aY, bY));
			return Math.ceil(xOverlap * yOverlap);
		};
		const getOverlappingArea = (rectA, rectB) => getRectsOverlappingArea(rectA.x, rectA.y, rectA.width, rectA.height, rectB.x, rectB.y, rectB.width, rectB.height);
		/**
		* Checks if an overlap covers the whole rect. A rect without an area (e.g. a hidden
		* or not yet measured node) is never fully overlapped.
		* @internal
		*/
		const isRectFullyOverlapped = (overlappingArea, rect) => {
			const area = rect.width * rect.height;
			return area > 0 && overlappingArea >= area;
		};
		const isRectObject = (obj) => {
			if (typeof obj !== "object" || obj === null) return false;
			const rect = obj;
			return isNumeric(rect.width) && isNumeric(rect.height) && isNumeric(rect.x) && isNumeric(rect.y);
		};
		const isNumeric = (n) => typeof n === "number" && !isNaN(n) && isFinite(n);
		const createDevWarn = (lib, helpUrl) => (id, message) => {};
		const snapPosition = (position, snapGrid = [1, 1]) => {
			return {
				x: snapGrid[0] * Math.round(position.x / snapGrid[0]),
				y: snapGrid[1] * Math.round(position.y / snapGrid[1])
			};
		};
		const pointToRendererPoint = ({ x, y }, [tx, ty, tScale], snapToGrid = false, snapGrid = [1, 1]) => {
			const position = {
				x: (x - tx) / tScale,
				y: (y - ty) / tScale
			};
			return snapToGrid ? snapPosition(position, snapGrid) : position;
		};
		const rendererPointToPoint = ({ x, y }, [tx, ty, tScale]) => {
			return {
				x: x * tScale + tx,
				y: y * tScale + ty
			};
		};
		/**
		* Parses a single padding value to a number
		* @internal
		* @param padding - Padding to parse
		* @param viewport - Width or height of the viewport
		* @returns The padding in pixels
		*/
		function parsePadding(padding, viewport) {
			if (typeof padding === "number") return Math.floor(padding);
			if (typeof padding === "string" && padding.endsWith("px")) {
				const paddingValue = parseFloat(padding);
				if (!Number.isNaN(paddingValue)) return Math.floor(paddingValue);
			}
			if (typeof padding === "string" && padding.endsWith("%")) {
				const paddingValue = parseFloat(padding);
				if (!Number.isNaN(paddingValue)) return Math.floor(viewport * paddingValue * .01);
			}
			console.error(`The padding value "${padding}" is invalid. Please provide a number or a string with a valid unit (px or %).`);
			return 0;
		}
		/**
		* Parses the paddings to an object with top, right, bottom, left, x and y paddings
		* @internal
		* @param padding - Padding to parse
		* @param width - Width of the viewport
		* @param height - Height of the viewport
		* @returns An object with the paddings in pixels
		*/
		function parsePaddings(padding, width, height) {
			if (typeof padding === "string" || typeof padding === "number") {
				const paddingY = parsePadding(padding, height);
				const paddingX = parsePadding(padding, width);
				return {
					top: paddingY,
					right: paddingX,
					bottom: paddingY,
					left: paddingX,
					x: paddingX * 2,
					y: paddingY * 2
				};
			}
			if (typeof padding === "object") {
				const top = parsePadding(padding.top ?? padding.y ?? 0, height);
				const bottom = parsePadding(padding.bottom ?? padding.y ?? 0, height);
				const left = parsePadding(padding.left ?? padding.x ?? 0, width);
				const right = parsePadding(padding.right ?? padding.x ?? 0, width);
				return {
					top,
					right,
					bottom,
					left,
					x: left + right,
					y: top + bottom
				};
			}
			return {
				top: 0,
				right: 0,
				bottom: 0,
				left: 0,
				x: 0,
				y: 0
			};
		}
		/**
		* Calculates the resulting paddings if the new viewport is applied
		* @internal
		* @param bounds - Bounds to fit inside viewport
		* @param x - X position of the viewport
		* @param y - Y position of the viewport
		* @param zoom - Zoom level of the viewport
		* @param width - Width of the viewport
		* @param height - Height of the viewport
		* @returns An object with the minimum padding required to fit the bounds inside the viewport
		*/
		function calculateAppliedPaddings(bounds, x, y, zoom, width, height) {
			const { x: left, y: top } = rendererPointToPoint(bounds, [
				x,
				y,
				zoom
			]);
			const { x: boundRight, y: boundBottom } = rendererPointToPoint({
				x: bounds.x + bounds.width,
				y: bounds.y + bounds.height
			}, [
				x,
				y,
				zoom
			]);
			const right = width - boundRight;
			const bottom = height - boundBottom;
			return {
				left: Math.floor(left),
				top: Math.floor(top),
				right: Math.floor(right),
				bottom: Math.floor(bottom)
			};
		}
		/**
		* Returns a viewport that encloses the given bounds with padding.
		* @public
		* @remarks You can determine bounds of nodes with {@link getNodesBounds} and {@link getBoundsOfRects}
		* @param bounds - Bounds to fit inside viewport.
		* @param width - Width of the viewport.
		* @param height  - Height of the viewport.
		* @param minZoom - Minimum zoom level of the resulting viewport.
		* @param maxZoom - Maximum zoom level of the resulting viewport.
		* @param padding - Padding around the bounds.
		* @returns A transformed {@link Viewport} that encloses the given bounds which you can pass to e.g. {@link setViewport}.
		* @example
		* const { x, y, zoom } = getViewportForBounds(
		* { x: 0, y: 0, width: 100, height: 100},
		* 1200, 800, 0.5, 2);
		*/
		const getViewportForBounds = (bounds, width, height, minZoom = 0, maxZoom = Infinity, padding = 0) => {
			const p = parsePaddings(padding, width, height);
			const xZoom = (width - p.x) / bounds.width;
			const yZoom = (height - p.y) / bounds.height;
			const clampedZoom = clamp(Math.min(xZoom, yZoom), minZoom, maxZoom);
			const boundsCenterX = bounds.x + bounds.width / 2;
			const boundsCenterY = bounds.y + bounds.height / 2;
			const x = width / 2 - boundsCenterX * clampedZoom;
			const y = height / 2 - boundsCenterY * clampedZoom;
			const newPadding = calculateAppliedPaddings(bounds, x, y, clampedZoom, width, height);
			const offset = {
				left: Math.min(newPadding.left - p.left, 0),
				top: Math.min(newPadding.top - p.top, 0),
				right: Math.min(newPadding.right - p.right, 0),
				bottom: Math.min(newPadding.bottom - p.bottom, 0)
			};
			return {
				x: x - offset.left + offset.right,
				y: y - offset.top + offset.bottom,
				zoom: clampedZoom
			};
		};
		const isMacOs = () => typeof navigator !== "undefined" && navigator?.userAgent?.indexOf("Mac") >= 0;
		function isCoordinateExtent(extent) {
			return extent !== void 0 && extent !== null && extent !== "parent";
		}
		function getNodeDimensions(node) {
			return {
				width: node.measured?.width ?? node.width ?? node.initialWidth ?? 0,
				height: node.measured?.height ?? node.height ?? node.initialHeight ?? 0
			};
		}
		function nodeHasDimensions(node) {
			return (node.measured?.width ?? node.width ?? node.initialWidth) !== void 0 && (node.measured?.height ?? node.height ?? node.initialHeight) !== void 0;
		}
		/**
		* Convert child position to absolute position
		*
		* @internal
		* @param position
		* @param parentId
		* @param nodeLookup
		* @param nodeOrigin
		* @returns an internal node with an absolute position
		*/
		function evaluateAbsolutePosition(position, dimensions = {
			width: 0,
			height: 0
		}, parentId, nodeLookup, nodeOrigin) {
			const positionAbsolute = { ...position };
			const parent = nodeLookup.get(parentId);
			if (parent) {
				const origin = parent.origin || nodeOrigin;
				positionAbsolute.x += parent.internals.positionAbsolute.x - (dimensions.width ?? 0) * origin[0];
				positionAbsolute.y += parent.internals.positionAbsolute.y - (dimensions.height ?? 0) * origin[1];
			}
			return positionAbsolute;
		}
		function areSetsEqual(a, b) {
			if (a.size !== b.size) return false;
			for (const item of a) if (!b.has(item)) return false;
			return true;
		}
		/**
		* Polyfill for Promise.withResolvers until we can use it in all browsers
		* @internal
		*/
		function withResolvers() {
			let resolve;
			let reject;
			return {
				promise: new Promise((res, rej) => {
					resolve = res;
					reject = rej;
				}),
				resolve,
				reject
			};
		}
		function mergeAriaLabelConfig(partial) {
			return {
				...defaultAriaLabelConfig,
				...partial || {}
			};
		}
		/**
		* Parses numbers and pixel strings like `'240px'` into a number. Other values (e.g. `'50%'` or `'10rem'`)
		* can't be converted without measuring the element, so they return the fallback.
		*
		* @internal
		*/
		function parsePixelValue(value, fallback) {
			if (typeof value === "number") return value;
			const match = typeof value === "string" ? /^\s*(\d*\.?\d+)(px)?\s*$/.exec(value) : null;
			return match ? Number(match[1]) : fallback;
		}
		/**
		* Returns the key under which the connections of a node are stored in the connection lookup.
		* Without a handle type, the key covers all connections of the node. A handle id is only used
		* together with a handle type, because handle ids are only unique per handle type.
		*
		* @internal
		*/
		function getConnectionLookupKey(nodeId, handleType, handleId) {
			if (!handleType) return nodeId;
			return handleId ? `${nodeId}-${handleType}-${handleId}` : `${nodeId}-${handleType}`;
		}
		/**
		* Returns the connections of a node, optionally filtered by handle type and handle id.
		*
		* @internal
		*/
		function getConnectionsFromLookup(connectionLookup, { nodeId, type, handleId }) {
			return Array.from(connectionLookup.get(getConnectionLookupKey(nodeId, type, handleId))?.values() ?? []);
		}
		function getConnectionStatus(isValid) {
			return isValid === null ? null : isValid ? "valid" : "invalid";
		}
		function isPointerEvent(event) {
			return event instanceof MouseEvent || isTouchEvent(event);
		}
		function isWheelEvent(event) {
			return event instanceof WheelEvent;
		}
		function isTouchEvent(event) {
			return typeof TouchEvent !== "undefined" && event instanceof TouchEvent;
		}
		function isMouseEvent(event) {
			return event instanceof MouseEvent;
		}
		function getTouchPoint(event) {
			if (isTouchEvent(event)) {
				const touch = event.touches[0] ?? event.changedTouches[0];
				return [touch?.clientX ?? 0, touch?.clientY ?? 0];
			}
			return [event.clientX, event.clientY];
		}
		function getPointerPosition(event, { snapGrid = [0, 0], snapToGrid = false, transform, containerBounds }) {
			const { x, y } = getEventPosition(event);
			const pointerPos = pointToRendererPoint({
				x: x - (containerBounds?.left ?? 0),
				y: y - (containerBounds?.top ?? 0)
			}, transform);
			const { x: xSnapped, y: ySnapped } = snapToGrid ? snapPosition(pointerPos, snapGrid) : pointerPos;
			return {
				xSnapped,
				ySnapped,
				...pointerPos
			};
		}
		const getDimensions$1 = (node) => ({
			width: node.offsetWidth,
			height: node.offsetHeight
		});
		const getHostForElement = (element) => element?.getRootNode?.() || window?.document;
		const inputTags = [
			"INPUT",
			"SELECT",
			"TEXTAREA"
		];
		function isInputDOMNode(event) {
			const target = event.composedPath?.()?.[0] || event.target;
			if (target?.nodeType !== 1) return false;
			return inputTags.includes(target.nodeName) || target.hasAttribute("contenteditable") || !!target.closest(".nokey");
		}
		const modifierFlags = {
			control: "ctrlKey",
			meta: "metaKey",
			shift: "shiftKey",
			alt: "altKey"
		};
		const modifierKeyRegex = /^(control|meta|shift|alt)(left|right)?$/i;
		function getModifier(key) {
			return key.match(modifierKeyRegex)?.[1].toLowerCase();
		}
		/**
		* Splits a key combination like 'Control+Shift+z' into its keys ['Control', 'Shift', 'z'].
		* A '+' can be used as a key as well, e.g. 'a++' becomes ['a', '+'].
		*
		* @internal
		*/
		function parseKeyCombination(keyCombination) {
			return keyCombination.replace(/\+/g, "\n").replace("\n\n", "\n+").split("\n");
		}
		/**
		* Checks if the key or code is a modifier, e.g. 'Shift', 'ShiftLeft' or 'shift'.
		*
		* @internal
		*/
		function isModifierKey(key) {
			return modifierKeyRegex.test(key);
		}
		/**
		* Checks if the key (e.g. 'Shift', 'ShiftLeft' or 'shift') is a modifier that is not pressed according to the event.
		* Keyboard, mouse, pointer and wheel events all report the actual modifier state, so we can use this to release
		* modifiers whose keyup event never arrived (e.g. Chromium on macOS swallows it when the screenshot tool opens).
		*
		* @internal
		*/
		function isReleasedModifierKey(key, event) {
			const modifier = getModifier(key);
			return !!modifier && !event[modifierFlags[modifier]];
		}
		/**
		* Removes the modifiers from the pressed keys that are not pressed according to the event, because their keyup
		* event got lost. When Meta was released we remove the other keys as well, because macOS doesn't send keyup
		* events for them while Meta is pressed.
		*
		* @internal
		* @returns true if a modifier was released
		*/
		function releaseStaleModifierKeys(pressedKeys, event) {
			let released = false;
			let metaReleased = false;
			pressedKeys.forEach((key) => {
				if (isReleasedModifierKey(key, event)) {
					pressedKeys.delete(key);
					released = true;
					metaReleased = metaReleased || getModifier(key) === "meta";
				}
			});
			if (metaReleased) pressedKeys.forEach((key) => {
				if (!isModifierKey(key)) pressedKeys.delete(key);
			});
			return released;
		}
		/**
		* Adds the key of a keydown event to the pressed keys. The key value of a physical key can change while it is
		* pressed, e.g. a held 'z' repeats as 'Z' when Shift gets pressed, so we remember the last value per key code
		* and replace it.
		*
		* @internal
		*/
		function pressKey(pressedKeys, keysByCode, code, key) {
			const previousKey = keysByCode.get(code);
			if (previousKey !== void 0 && previousKey !== key) pressedKeys.delete(previousKey);
			if (code) keysByCode.set(code, key);
			pressedKeys.add(key);
		}
		/**
		* Forgets the key code of a keyup event and returns the key values to remove from the pressed keys, e.g. 'Z' was
		* pressed while Shift was held, but 'z' gets released after Shift.
		*
		* @internal
		*/
		function releaseKey(keysByCode, code, key) {
			const previousKey = keysByCode.get(code);
			keysByCode.delete(code);
			return previousKey === void 0 || previousKey === key ? [key] : [key, previousKey];
		}
		/**
		* Checks if the modifier state (shiftKey, ctrlKey etc.) of a keyboard, pointer or wheel event can be trusted.
		* Touch and pen events don't reliably report the keyboard modifiers, e.g. a touch drag while holding Shift
		* can report `shiftKey: false`, so we only use keyboard, mouse and wheel events to release stale modifiers.
		*
		* @internal
		*/
		function hasReliableModifierState(event) {
			return !("pointerType" in event) || event.pointerType === "mouse";
		}
		const getEventPosition = (event, bounds) => {
			const isMouse = isMouseEvent(event);
			const evtX = isMouse ? event.clientX : event.touches?.[0].clientX;
			const evtY = isMouse ? event.clientY : event.touches?.[0].clientY;
			return {
				x: evtX - (bounds?.left ?? 0),
				y: evtY - (bounds?.top ?? 0)
			};
		};
		const getHandleBounds = (type, nodeElement, nodeBounds, zoom, nodeId) => {
			const handles = nodeElement.querySelectorAll(`.${type}`);
			if (!handles || !handles.length) return null;
			return Array.from(handles).map((handle) => {
				const handleBounds = handle.getBoundingClientRect();
				return {
					id: handle.getAttribute("data-handleid"),
					type,
					nodeId,
					position: handle.getAttribute("data-handlepos"),
					x: (handleBounds.left - nodeBounds.left) / zoom,
					y: (handleBounds.top - nodeBounds.top) / zoom,
					...getDimensions$1(handle)
				};
			});
		};
		function getBezierEdgeCenter({ sourceX, sourceY, targetX, targetY, sourceControlX, sourceControlY, targetControlX, targetControlY }) {
			const centerX = sourceX * .125 + sourceControlX * .375 + targetControlX * .375 + targetX * .125;
			const centerY = sourceY * .125 + sourceControlY * .375 + targetControlY * .375 + targetY * .125;
			return [
				centerX,
				centerY,
				Math.abs(centerX - sourceX),
				Math.abs(centerY - sourceY)
			];
		}
		function calculateControlOffset(distance, curvature) {
			if (distance >= 0) return .5 * distance;
			return curvature * 25 * Math.sqrt(-distance);
		}
		function getControlWithCurvature({ pos, x1, y1, x2, y2, c }) {
			switch (pos) {
				case "left": return [x1 - calculateControlOffset(x1 - x2, c), y1];
				case "right": return [x1 + calculateControlOffset(x2 - x1, c), y1];
				case "top": return [x1, y1 - calculateControlOffset(y1 - y2, c)];
				case "bottom": return [x1, y1 + calculateControlOffset(y2 - y1, c)];
			}
		}
		/**
		* The `getBezierPath` util returns everything you need to render a bezier edge
		*between two nodes.
		* @public
		* @returns A path string you can use in an SVG, the `labelX` and `labelY` position (center of path)
		* and `offsetX`, `offsetY` between source handle and label.
		* - `path`: the path to use in an SVG `<path>` element.
		* - `labelX`: the `x` position you can use to render a label for this edge.
		* - `labelY`: the `y` position you can use to render a label for this edge.
		* - `offsetX`: the absolute difference between the source `x` position and the `x` position of the
		* middle of this path.
		* - `offsetY`: the absolute difference between the source `y` position and the `y` position of the
		* middle of this path.
		* @example
		* ```js
		*  const source = { x: 0, y: 20 };
		*  const target = { x: 150, y: 100 };
		*
		*  const [path, labelX, labelY, offsetX, offsetY] = getBezierPath({
		*    sourceX: source.x,
		*    sourceY: source.y,
		*    sourcePosition: Position.Right,
		*    targetX: target.x,
		*    targetY: target.y,
		*    targetPosition: Position.Left,
		*});
		*```
		*
		* @remarks This function returns a tuple (aka a fixed-size array) to make it easier to
		*work with multiple edge paths at once.
		*/
		function getBezierPath({ sourceX, sourceY, sourcePosition = "bottom", targetX, targetY, targetPosition = "top", curvature = .25 }) {
			const [sourceControlX, sourceControlY] = getControlWithCurvature({
				pos: sourcePosition,
				x1: sourceX,
				y1: sourceY,
				x2: targetX,
				y2: targetY,
				c: curvature
			});
			const [targetControlX, targetControlY] = getControlWithCurvature({
				pos: targetPosition,
				x1: targetX,
				y1: targetY,
				x2: sourceX,
				y2: sourceY,
				c: curvature
			});
			const [labelX, labelY, offsetX, offsetY] = getBezierEdgeCenter({
				sourceX,
				sourceY,
				targetX,
				targetY,
				sourceControlX,
				sourceControlY,
				targetControlX,
				targetControlY
			});
			return [
				`M${sourceX},${sourceY} C${sourceControlX},${sourceControlY} ${targetControlX},${targetControlY} ${targetX},${targetY}`,
				labelX,
				labelY,
				offsetX,
				offsetY
			];
		}
		function getEdgeCenter({ sourceX, sourceY, targetX, targetY }) {
			const xOffset = Math.abs(targetX - sourceX) / 2;
			const centerX = targetX < sourceX ? targetX + xOffset : targetX - xOffset;
			const yOffset = Math.abs(targetY - sourceY) / 2;
			return [
				centerX,
				targetY < sourceY ? targetY + yOffset : targetY - yOffset,
				xOffset,
				yOffset
			];
		}
		/**
		* Returns the z-index for an edge based on the node it connects and whether it is selected.
		* By default, edges are rendered below nodes. This behaviour is different for edges that are
		* connected to nodes with a parent, as they are rendered above the parent node.
		*/
		function getElevatedEdgeZIndex({ sourceNode, targetNode, selected = false, zIndex = 0, elevateOnSelect = false, zIndexMode = "basic" }) {
			if (zIndexMode === "manual") return zIndex;
			return (elevateOnSelect && selected ? zIndex + 1e3 : zIndex) + Math.max(sourceNode.parentId || elevateOnSelect && sourceNode.selected ? sourceNode.internals.z : 0, targetNode.parentId || elevateOnSelect && targetNode.selected ? targetNode.internals.z : 0);
		}
		function isEdgeVisible({ sourceNode, targetNode, width, height, transform }) {
			const edgeBox = getBoundsOfBoxes(nodeToBox(sourceNode), nodeToBox(targetNode));
			if (edgeBox.x === edgeBox.x2) edgeBox.x2 += 1;
			if (edgeBox.y === edgeBox.y2) edgeBox.y2 += 1;
			const viewRect = {
				x: -transform[0] / transform[2],
				y: -transform[1] / transform[2],
				width: width / transform[2],
				height: height / transform[2]
			};
			return getOverlappingArea(viewRect, boxToRect(edgeBox)) > 0;
		}
		/**
		* The default edge ID generator function. Generates an ID based on the source, target, and handles.
		* @public
		* @param params - The connection or edge to generate an ID for.
		* @returns The generated edge ID.
		*/
		const getEdgeId = ({ source, sourceHandle, target, targetHandle }) => `xy-edge__${source}${sourceHandle || ""}-${target}${targetHandle || ""}`;
		const connectionExists = (edge, edges) => {
			return edges.some((el) => el.source === edge.source && el.target === edge.target && (el.sourceHandle === edge.sourceHandle || !el.sourceHandle && !edge.sourceHandle) && (el.targetHandle === edge.targetHandle || !el.targetHandle && !edge.targetHandle));
		};
		/**
		* This util is a convenience function to add a new Edge to an array of edges. It also performs some validation to make sure you don't add an invalid edge or duplicate an existing one.
		* @public
		* @param edgeParams - Either an `Edge` or a `Connection` you want to add.
		* @param edges - The array of all current edges.
		* @param options - Optional configuration object.
		* @returns A new array of edges with the new edge added.
		*
		* @remarks If an edge with the same `target` and `source` already exists (and the same
		*`targetHandle` and `sourceHandle` if those are set), then this util won't add
		*a new edge even if the `id` property is different.
		*
		*/
		const addEdge = (edgeParams, edges, options = {}) => {
			if (!edgeParams.source || !edgeParams.target) {
				options.onError?.("006", errorMessages["error006"]());
				return edges;
			}
			const edgeIdGenerator = options.getEdgeId || getEdgeId;
			let edge;
			if (isEdgeBase(edgeParams)) edge = { ...edgeParams };
			else edge = {
				...edgeParams,
				id: edgeIdGenerator(edgeParams)
			};
			if (connectionExists(edge, edges)) return edges;
			if (edge.sourceHandle === null) delete edge.sourceHandle;
			if (edge.targetHandle === null) delete edge.targetHandle;
			return edges.concat(edge);
		};
		/**
		* Calculates the straight line path between two points.
		* @public
		* @returns A path string you can use in an SVG, the `labelX` and `labelY` position (center of path)
		* and `offsetX`, `offsetY` between source handle and label.
		*
		* - `path`: the path to use in an SVG `<path>` element.
		* - `labelX`: the `x` position you can use to render a label for this edge.
		* - `labelY`: the `y` position you can use to render a label for this edge.
		* - `offsetX`: the absolute difference between the source `x` position and the `x` position of the
		* middle of this path.
		* - `offsetY`: the absolute difference between the source `y` position and the `y` position of the
		* middle of this path.
		* @example
		* ```js
		*  const source = { x: 0, y: 20 };
		*  const target = { x: 150, y: 100 };
		*
		*  const [path, labelX, labelY, offsetX, offsetY] = getStraightPath({
		*    sourceX: source.x,
		*    sourceY: source.y,
		*    sourcePosition: Position.Right,
		*    targetX: target.x,
		*    targetY: target.y,
		*    targetPosition: Position.Left,
		*  });
		* ```
		* @remarks This function returns a tuple (aka a fixed-size array) to make it easier to work with multiple edge paths at once.
		*/
		function getStraightPath({ sourceX, sourceY, targetX, targetY }) {
			const [labelX, labelY, offsetX, offsetY] = getEdgeCenter({
				sourceX,
				sourceY,
				targetX,
				targetY
			});
			return [
				`M ${sourceX},${sourceY}L ${targetX},${targetY}`,
				labelX,
				labelY,
				offsetX,
				offsetY
			];
		}
		const handleDirections = {
			["left"]: {
				x: -1,
				y: 0
			},
			["right"]: {
				x: 1,
				y: 0
			},
			["top"]: {
				x: 0,
				y: -1
			},
			["bottom"]: {
				x: 0,
				y: 1
			}
		};
		const getDirection = ({ source, sourcePosition = "bottom", target }) => {
			if (sourcePosition === "left" || sourcePosition === "right") return source.x < target.x ? {
				x: 1,
				y: 0
			} : {
				x: -1,
				y: 0
			};
			return source.y < target.y ? {
				x: 0,
				y: 1
			} : {
				x: 0,
				y: -1
			};
		};
		const distance = (a, b) => Math.sqrt(Math.pow(b.x - a.x, 2) + Math.pow(b.y - a.y, 2));
		const isBetween = (a, b, c) => a.x === b.x && b.x === c.x && (b.y - a.y) * (c.y - b.y) >= 0 || a.y === b.y && b.y === c.y && (b.x - a.x) * (c.x - b.x) >= 0;
		function getPoints({ source, sourcePosition = "bottom", target, targetPosition = "top", center, offset, stepPosition }) {
			const sourceDir = handleDirections[sourcePosition];
			const targetDir = handleDirections[targetPosition];
			const sourceGapped = {
				x: source.x + sourceDir.x * offset,
				y: source.y + sourceDir.y * offset
			};
			const targetGapped = {
				x: target.x + targetDir.x * offset,
				y: target.y + targetDir.y * offset
			};
			const dir = getDirection({
				source: sourceGapped,
				sourcePosition,
				target: targetGapped
			});
			const dirAccessor = dir.x !== 0 ? "x" : "y";
			const currDir = dir[dirAccessor];
			let points;
			let centerX, centerY;
			const sourceGapOffset = {
				x: 0,
				y: 0
			};
			const targetGapOffset = {
				x: 0,
				y: 0
			};
			const [, , defaultOffsetX, defaultOffsetY] = getEdgeCenter({
				sourceX: source.x,
				sourceY: source.y,
				targetX: target.x,
				targetY: target.y
			});
			if (sourceDir[dirAccessor] * targetDir[dirAccessor] === -1) {
				if (dirAccessor === "x") {
					centerX = center.x ?? sourceGapped.x + (targetGapped.x - sourceGapped.x) * stepPosition;
					centerY = center.y ?? (sourceGapped.y + targetGapped.y) / 2;
				} else {
					centerX = center.x ?? (sourceGapped.x + targetGapped.x) / 2;
					centerY = center.y ?? sourceGapped.y + (targetGapped.y - sourceGapped.y) * stepPosition;
				}
				const verticalSplit = [{
					x: centerX,
					y: sourceGapped.y
				}, {
					x: centerX,
					y: targetGapped.y
				}];
				const horizontalSplit = [{
					x: sourceGapped.x,
					y: centerY
				}, {
					x: targetGapped.x,
					y: centerY
				}];
				if (sourceDir[dirAccessor] === currDir) points = dirAccessor === "x" ? verticalSplit : horizontalSplit;
				else points = dirAccessor === "x" ? horizontalSplit : verticalSplit;
			} else {
				const sourceTarget = [{
					x: sourceGapped.x,
					y: targetGapped.y
				}];
				const targetSource = [{
					x: targetGapped.x,
					y: sourceGapped.y
				}];
				if (dirAccessor === "x") points = sourceDir.x === currDir ? targetSource : sourceTarget;
				else points = sourceDir.y === currDir ? sourceTarget : targetSource;
				if (sourcePosition === targetPosition) {
					const diff = Math.abs(source[dirAccessor] - target[dirAccessor]);
					if (diff <= offset) {
						const gapOffset = Math.min(offset - 1, offset - diff);
						if (sourceDir[dirAccessor] === currDir) sourceGapOffset[dirAccessor] = (sourceGapped[dirAccessor] > source[dirAccessor] ? -1 : 1) * gapOffset;
						else targetGapOffset[dirAccessor] = (targetGapped[dirAccessor] > target[dirAccessor] ? -1 : 1) * gapOffset;
					}
				}
				if (sourcePosition !== targetPosition) {
					const dirAccessorOpposite = dirAccessor === "x" ? "y" : "x";
					const isSameDir = sourceDir[dirAccessor] === targetDir[dirAccessorOpposite];
					const sourceGtTargetOppo = sourceGapped[dirAccessorOpposite] > targetGapped[dirAccessorOpposite];
					const sourceLtTargetOppo = sourceGapped[dirAccessorOpposite] < targetGapped[dirAccessorOpposite];
					if (sourceDir[dirAccessor] === 1 && (!isSameDir && sourceGtTargetOppo || isSameDir && sourceLtTargetOppo) || sourceDir[dirAccessor] !== 1 && (!isSameDir && sourceLtTargetOppo || isSameDir && sourceGtTargetOppo)) points = dirAccessor === "x" ? sourceTarget : targetSource;
				}
				const sourceGapPoint = {
					x: sourceGapped.x + sourceGapOffset.x,
					y: sourceGapped.y + sourceGapOffset.y
				};
				const targetGapPoint = {
					x: targetGapped.x + targetGapOffset.x,
					y: targetGapped.y + targetGapOffset.y
				};
				if (Math.max(Math.abs(sourceGapPoint.x - points[0].x), Math.abs(targetGapPoint.x - points[0].x)) >= Math.max(Math.abs(sourceGapPoint.y - points[0].y), Math.abs(targetGapPoint.y - points[0].y))) {
					centerX = (sourceGapPoint.x + targetGapPoint.x) / 2;
					centerY = points[0].y;
				} else {
					centerX = points[0].x;
					centerY = (sourceGapPoint.y + targetGapPoint.y) / 2;
				}
			}
			const gappedSource = {
				x: sourceGapped.x + sourceGapOffset.x,
				y: sourceGapped.y + sourceGapOffset.y
			};
			const gappedTarget = {
				x: targetGapped.x + targetGapOffset.x,
				y: targetGapped.y + targetGapOffset.y
			};
			const pathPoints = [];
			for (const point of [
				source,
				gappedSource,
				...points,
				gappedTarget,
				target
			]) {
				const [a, b] = pathPoints.slice(-2);
				if (b && isBetween(a, b, point)) pathPoints.pop();
				pathPoints.push(point);
			}
			return [
				pathPoints,
				centerX,
				centerY,
				defaultOffsetX,
				defaultOffsetY
			];
		}
		function getBend(a, b, c, size) {
			const bendSize = Math.min(distance(a, b) / 2, distance(b, c) / 2, size);
			const { x, y } = b;
			if (a.x === x && x === c.x || a.y === y && y === c.y) return `L${x} ${y}`;
			if (a.y === y) {
				const xDir = a.x < c.x ? -1 : 1;
				const yDir = a.y < c.y ? 1 : -1;
				return `L ${x + bendSize * xDir},${y}Q ${x},${y} ${x},${y + bendSize * yDir}`;
			}
			const xDir = a.x < c.x ? 1 : -1;
			return `L ${x},${y + bendSize * (a.y < c.y ? -1 : 1)}Q ${x},${y} ${x + bendSize * xDir},${y}`;
		}
		/**
		* The `getSmoothStepPath` util returns everything you need to render a stepped path
		* between two nodes. The `borderRadius` property can be used to choose how rounded
		* the corners of those steps are.
		* @public
		* @returns A path string you can use in an SVG, the `labelX` and `labelY` position (center of path)
		* and `offsetX`, `offsetY` between source handle and label.
		*
		* - `path`: the path to use in an SVG `<path>` element.
		* - `labelX`: the `x` position you can use to render a label for this edge.
		* - `labelY`: the `y` position you can use to render a label for this edge.
		* - `offsetX`: the absolute difference between the source `x` position and the `x` position of the
		* middle of this path.
		* - `offsetY`: the absolute difference between the source `y` position and the `y` position of the
		* middle of this path.
		* @example
		* ```js
		*  const source = { x: 0, y: 20 };
		*  const target = { x: 150, y: 100 };
		*
		*  const [path, labelX, labelY, offsetX, offsetY] = getSmoothStepPath({
		*    sourceX: source.x,
		*    sourceY: source.y,
		*    sourcePosition: Position.Right,
		*    targetX: target.x,
		*    targetY: target.y,
		*    targetPosition: Position.Left,
		*  });
		* ```
		* @remarks This function returns a tuple (aka a fixed-size array) to make it easier to work with multiple edge paths at once.
		*/
		function getSmoothStepPath({ sourceX, sourceY, sourcePosition = "bottom", targetX, targetY, targetPosition = "top", borderRadius = 5, centerX, centerY, offset = 20, stepPosition = .5 }) {
			const [points, labelX, labelY, offsetX, offsetY] = getPoints({
				source: {
					x: sourceX,
					y: sourceY
				},
				sourcePosition,
				target: {
					x: targetX,
					y: targetY
				},
				targetPosition,
				center: {
					x: centerX,
					y: centerY
				},
				offset,
				stepPosition
			});
			let path = `M${points[0].x} ${points[0].y}`;
			for (let i = 1; i < points.length - 1; i++) path += getBend(points[i - 1], points[i], points[i + 1], borderRadius);
			path += `L${points[points.length - 1].x} ${points[points.length - 1].y}`;
			return [
				path,
				labelX,
				labelY,
				offsetX,
				offsetY
			];
		}
		function isNodeInitialized(node) {
			return node && !!(node.internals.handleBounds || node.handles?.length) && !!(node.measured.width || node.width || node.initialWidth);
		}
		function getEdgePosition(params) {
			const { sourceNode, targetNode } = params;
			if (!isNodeInitialized(sourceNode) || !isNodeInitialized(targetNode)) return null;
			const sourceHandleBounds = sourceNode.internals.handleBounds;
			const targetHandleBounds = targetNode.internals.handleBounds;
			const sourceHandle = getHandle$1(sourceHandleBounds?.source ?? [], params.sourceHandle);
			const targetHandle = getHandle$1(params.connectionMode === "strict" ? targetHandleBounds?.target ?? [] : (targetHandleBounds?.target ?? []).concat(targetHandleBounds?.source ?? []), params.targetHandle);
			if (!sourceHandle || !targetHandle) {
				params.onError?.("008", errorMessages["error008"](!sourceHandle ? "source" : "target", {
					id: params.id,
					sourceHandle: params.sourceHandle,
					targetHandle: params.targetHandle
				}));
				return null;
			}
			const sourcePosition = sourceHandle?.position || "bottom";
			const targetPosition = targetHandle?.position || "top";
			const source = getHandlePosition(sourceNode, sourceHandle, sourcePosition);
			const target = getHandlePosition(targetNode, targetHandle, targetPosition);
			return {
				sourceX: source.x,
				sourceY: source.y,
				targetX: target.x,
				targetY: target.y,
				sourcePosition,
				targetPosition
			};
		}
		function getHandlePosition(node, handle, fallbackPosition = "left", center = false) {
			const x = (handle?.x ?? 0) + node.internals.positionAbsolute.x;
			const y = (handle?.y ?? 0) + node.internals.positionAbsolute.y;
			const { width, height } = handle ?? getNodeDimensions(node);
			if (center) return {
				x: x + width / 2,
				y: y + height / 2
			};
			switch (handle?.position ?? fallbackPosition) {
				case "top": return {
					x: x + width / 2,
					y
				};
				case "right": return {
					x: x + width,
					y: y + height / 2
				};
				case "bottom": return {
					x: x + width / 2,
					y: y + height
				};
				case "left": return {
					x,
					y: y + height / 2
				};
			}
		}
		function getHandle$1(bounds, handleId) {
			if (!bounds) return null;
			return (!handleId ? bounds[0] : bounds.find((d) => d.id === handleId)) || null;
		}
		function getMarkerId(marker, id) {
			if (!marker) return "";
			if (typeof marker === "string") return marker;
			return `${id ? `${id}__` : ""}${Object.keys(marker).sort().map((key) => `${key}=${marker[key]}`).join("&")}`;
		}
		function createMarkerIds(edges, { id, defaultColor, defaultMarkerStart, defaultMarkerEnd }) {
			const ids = /* @__PURE__ */ new Set();
			return edges.reduce((markers, edge) => {
				[edge.markerStart || defaultMarkerStart, edge.markerEnd || defaultMarkerEnd].forEach((marker) => {
					if (marker && typeof marker === "object") {
						const markerId = getMarkerId(marker, id);
						if (!ids.has(markerId)) {
							markers.push({
								id: markerId,
								color: marker.color || defaultColor,
								...marker
							});
							ids.add(markerId);
						}
					}
				});
				return markers;
			}, []).sort((a, b) => a.id.localeCompare(b.id));
		}
		const SELECTED_NODE_Z = 1e3;
		const ROOT_PARENT_Z_INCREMENT = 10;
		const adoptUserNodesDefaultOptions = {
			nodeOrigin: [0, 0],
			nodeExtent: infiniteExtent,
			elevateNodesOnSelect: true,
			zIndexMode: "basic",
			defaults: {},
			checkEquality: true
		};
		function mergeObjects(base, incoming) {
			const result = { ...base };
			for (const key in incoming) if (incoming[key] !== void 0) result[key] = incoming[key];
			return result;
		}
		function getPositionAbsolute(node, nodeOrigin, nodeExtent = infiniteExtent) {
			const positionWithOrigin = getNodePositionWithOrigin(node, nodeOrigin);
			const extent = isCoordinateExtent(node.extent) ? node.extent : nodeExtent;
			return clampPosition(positionWithOrigin, extent, getNodeDimensions(node));
		}
		function parseHandles(userNode, internalNode) {
			if (!userNode.handles) return !userNode.measured ? void 0 : internalNode?.internals.handleBounds;
			const source = [];
			const target = [];
			for (const handle of userNode.handles) {
				const handleBounds = {
					id: handle.id,
					width: handle.width ?? 1,
					height: handle.height ?? 1,
					nodeId: userNode.id,
					x: handle.x,
					y: handle.y,
					position: handle.position,
					type: handle.type
				};
				if (handle.type === "source") source.push(handleBounds);
				else if (handle.type === "target") target.push(handleBounds);
			}
			return {
				source,
				target
			};
		}
		function isManualZIndexMode(zIndexMode) {
			return zIndexMode === "manual";
		}
		function adoptUserNodes(nodes, nodeLookup, parentLookup, options = {}) {
			const _options = mergeObjects(adoptUserNodesDefaultOptions, options);
			const rootParentIndex = { i: 0 };
			const tmpLookup = new Map(nodeLookup);
			const hasSubflows = !!options.defaults?.parentId || nodes.some((node) => !!node.parentId);
			const selectedNodeZ = _options?.elevateNodesOnSelect && !isManualZIndexMode(_options.zIndexMode) ? SELECTED_NODE_Z : 0;
			const processedNodes = /* @__PURE__ */ new Set();
			const deferredChildNodes = /* @__PURE__ */ new Map();
			let nodesInitialized = nodes.length > 0;
			let hasSelectedNodes = false;
			const updatedNodes = /* @__PURE__ */ new Set();
			function updateNode(node) {
				if (updatedNodes.has(node.id)) {
					const internalNode = nodeLookup.get(node.id);
					if (internalNode) Object.assign(internalNode, node);
				} else {
					updatedNodes.add(node.id);
					nodeLookup.set(node.id, node);
				}
			}
			nodeLookup.clear();
			parentLookup.clear();
			const subflowContext = {
				nodeLookup,
				parentLookup,
				options,
				rootParentIndex,
				processedNodes,
				deferredChildNodes,
				updateNode
			};
			for (const userNode of nodes) {
				let internalNode = tmpLookup.get(userNode.id);
				if (_options.checkEquality && userNode === internalNode?.internals.userNode) nodeLookup.set(userNode.id, internalNode);
				else {
					internalNode = {
						..._options.defaults,
						...userNode,
						measured: {
							width: userNode.measured?.width,
							height: userNode.measured?.height
						},
						internals: {
							positionAbsolute: getPositionAbsolute(userNode, _options.nodeOrigin, _options.nodeExtent),
							handleBounds: parseHandles(userNode, internalNode),
							z: calculateZ(userNode, selectedNodeZ, _options.zIndexMode),
							userNode,
							isParent: false
						}
					};
					updateNode(internalNode);
				}
				if ((internalNode.measured === void 0 || internalNode.measured.width === void 0 || internalNode.measured.height === void 0) && !internalNode.hidden) nodesInitialized = false;
				if (hasSubflows) resolveSubflowsForNode(internalNode, subflowContext);
				hasSelectedNodes || (hasSelectedNodes = userNode.selected ?? false);
			}
			for (const id of tmpLookup.keys()) {
				const node = nodeLookup.get(id);
				if (!node) updatedNodes.add(id);
				else if (node.internals.isParent && !parentLookup.has(id)) updateNode({
					...node,
					internals: {
						...node.internals,
						isParent: false
					}
				});
			}
			return {
				nodesInitialized,
				hasSelectedNodes,
				updatedNodes
			};
		}
		function resolveSubflowsForNode(node, context) {
			const { nodeLookup, parentLookup, options, rootParentIndex, processedNodes, deferredChildNodes, updateNode } = context;
			if (node.parentId && !processedNodes.has(node.parentId)) {
				const children = deferredChildNodes.get(node.parentId) ?? [];
				children.push(node);
				deferredChildNodes.set(node.parentId, children);
				return;
			}
			if (node.parentId) updateChildNode(node, nodeLookup, parentLookup, options, rootParentIndex, updateNode);
			processedNodes.add(node.id);
			const children = deferredChildNodes.get(node.id);
			if (children) {
				deferredChildNodes.delete(node.id);
				children.forEach((child) => resolveSubflowsForNode(child, context));
			}
		}
		function updateParentLookup(node, parentLookup, parentNode, updateNode) {
			if (!node.parentId) return;
			const childNodes = parentLookup.get(node.parentId);
			if (childNodes) childNodes.set(node.id, node);
			else parentLookup.set(node.parentId, /* @__PURE__ */ new Map([[node.id, node]]));
			if (!parentNode.internals.isParent) updateNode({
				...parentNode,
				internals: {
					...parentNode.internals,
					isParent: true
				}
			});
		}
		/**
		* Updates positionAbsolute and zIndex of a child node and the parentLookup.
		*/
		function updateChildNode(node, nodeLookup, parentLookup, options, rootParentIndex, updateNode = (node) => {
			nodeLookup.set(node.id, node);
		}) {
			const mergedOptions = mergeObjects(adoptUserNodesDefaultOptions, options);
			const { zIndexMode } = mergedOptions;
			const parentId = node.parentId;
			const parentNode = nodeLookup.get(parentId);
			if (!parentNode) {
				console.warn(`Parent node ${parentId} not found.`);
				return;
			}
			if (rootParentIndex && !parentNode.parentId && parentNode.internals.rootParentIndex === void 0 && zIndexMode === "auto") {
				parentNode.internals.rootParentIndex = ++rootParentIndex.i;
				parentNode.internals.z = parentNode.internals.z + rootParentIndex.i * ROOT_PARENT_Z_INCREMENT;
			}
			if (rootParentIndex && parentNode.internals.rootParentIndex !== void 0) rootParentIndex.i = parentNode.internals.rootParentIndex;
			updateParentLookup(updateChildXYZ(node, parentNode, {
				nodeLookup,
				options: mergedOptions,
				updateNode
			}), parentLookup, parentNode, updateNode);
		}
		/**
		* Updates positionAbsolute and zIndex of a child node and the parentLookup.
		*/
		function updateChildXYZ(node, parentNode, context) {
			const { elevateNodesOnSelect, nodeOrigin, nodeExtent, zIndexMode } = context.options;
			const { x, y, z } = calculateChildXYZ(node, parentNode, nodeOrigin, nodeExtent, elevateNodesOnSelect && !isManualZIndexMode(zIndexMode) ? SELECTED_NODE_Z : 0, zIndexMode);
			const { positionAbsolute } = node.internals;
			const positionChanged = x !== positionAbsolute.x || y !== positionAbsolute.y;
			if (positionChanged || z !== node.internals.z) {
				const newNode = {
					...node,
					internals: {
						...node.internals,
						positionAbsolute: positionChanged ? {
							x,
							y
						} : positionAbsolute,
						z
					}
				};
				context.updateNode(newNode);
				return newNode;
			}
			return node;
		}
		function calculateZ(node, selectedNodeZ, zIndexMode) {
			const zIndex = isNumeric(node.zIndex) ? node.zIndex : 0;
			if (isManualZIndexMode(zIndexMode)) return zIndex;
			return zIndex + (node.selected ? selectedNodeZ : 0);
		}
		function calculateChildXYZ(childNode, parentNode, nodeOrigin, nodeExtent, selectedNodeZ, zIndexMode) {
			const { x: parentX, y: parentY } = parentNode.internals.positionAbsolute;
			const childDimensions = getNodeDimensions(childNode);
			const positionWithOrigin = getNodePositionWithOrigin(childNode, nodeOrigin);
			const clampedPosition = isCoordinateExtent(childNode.extent) ? clampPosition(positionWithOrigin, childNode.extent, childDimensions) : positionWithOrigin;
			let absolutePosition = clampPosition({
				x: parentX + clampedPosition.x,
				y: parentY + clampedPosition.y
			}, nodeExtent, childDimensions);
			if (childNode.extent === "parent") absolutePosition = clampPositionToParent(absolutePosition, childDimensions, parentNode);
			const childZ = calculateZ(childNode, selectedNodeZ, zIndexMode);
			const parentZ = parentNode.internals.z ?? 0;
			return {
				x: absolutePosition.x,
				y: absolutePosition.y,
				z: parentZ >= childZ ? parentZ + 1 : childZ
			};
		}
		function handleExpandParent(children, nodeLookup, parentLookup, nodeOrigin = [0, 0]) {
			const changes = [];
			const parentExpansions = /* @__PURE__ */ new Map();
			for (const child of children) {
				const parent = nodeLookup.get(child.parentId);
				if (!parent) continue;
				const parentRect = parentExpansions.get(child.parentId)?.expandedRect ?? nodeToRect(parent);
				const expandedRect = getBoundsOfRects(parentRect, child.rect);
				parentExpansions.set(child.parentId, {
					expandedRect,
					parent
				});
			}
			if (parentExpansions.size > 0) parentExpansions.forEach(({ expandedRect, parent }, parentId) => {
				const positionAbsolute = parent.internals.positionAbsolute;
				const dimensions = getNodeDimensions(parent);
				const origin = parent.origin ?? nodeOrigin;
				const xChange = expandedRect.x < positionAbsolute.x ? Math.round(Math.abs(positionAbsolute.x - expandedRect.x)) : 0;
				const yChange = expandedRect.y < positionAbsolute.y ? Math.round(Math.abs(positionAbsolute.y - expandedRect.y)) : 0;
				const newWidth = Math.max(dimensions.width, Math.round(expandedRect.width));
				const newHeight = Math.max(dimensions.height, Math.round(expandedRect.height));
				const widthChange = (newWidth - dimensions.width) * origin[0];
				const heightChange = (newHeight - dimensions.height) * origin[1];
				if (xChange > 0 || yChange > 0 || widthChange || heightChange) {
					changes.push(positionChange(parentId, {
						x: parent.position.x - xChange + widthChange,
						y: parent.position.y - yChange + heightChange
					}));
					parentLookup.get(parentId)?.forEach((childNode) => {
						if (!children.some((child) => child.id === childNode.id)) changes.push(positionChange(childNode.id, {
							x: childNode.position.x + xChange,
							y: childNode.position.y + yChange
						}));
					});
				}
				if (dimensions.width < expandedRect.width || dimensions.height < expandedRect.height || xChange || yChange) changes.push({
					id: parentId,
					type: "dimensions",
					setAttributes: true,
					dimensions: {
						width: newWidth + (xChange ? origin[0] * xChange - widthChange : 0),
						height: newHeight + (yChange ? origin[1] * yChange - heightChange : 0)
					}
				});
			});
			return changes;
		}
		function updateNodeInternals(updates, nodeLookup, parentLookup, domNode, nodeOrigin, nodeExtent, zIndexMode) {
			const updatedNodes = /* @__PURE__ */ new Set();
			const updateNode = (node) => {
				nodeLookup.set(node.id, node);
				updatedNodes.add(node.id);
			};
			const viewportNode = domNode?.querySelector(".xyflow__viewport");
			let updatedInternals = false;
			if (!viewportNode) return {
				changes: [],
				updatedInternals,
				updatedNodes
			};
			const changes = [];
			const style = window.getComputedStyle(viewportNode);
			const { m22: zoom } = new window.DOMMatrixReadOnly(style.transform);
			const parentExpandChildren = [];
			const expandParentIds = [];
			for (const update of updates.values()) {
				const node = nodeLookup.get(update.id);
				if (!node) continue;
				if (node.hidden) {
					updateNode({
						...node,
						internals: {
							...node.internals,
							handleBounds: void 0
						}
					});
					updatedInternals = true;
					continue;
				}
				const dimensions = getDimensions$1(update.nodeElement);
				const dimensionChanged = node.measured.width !== dimensions.width || node.measured.height !== dimensions.height;
				if (!!(dimensions.width && dimensions.height && (dimensionChanged || !node.internals.handleBounds || update.force))) {
					const nodeBounds = update.nodeElement.getBoundingClientRect();
					const measuredNode = {
						...node,
						measured: dimensions
					};
					updateNode({
						...measuredNode,
						internals: {
							...node.internals,
							positionAbsolute: node.parentId ? node.internals.positionAbsolute : getPositionAbsolute(measuredNode, nodeOrigin, nodeExtent),
							handleBounds: {
								source: getHandleBounds("source", update.nodeElement, nodeBounds, zoom, node.id),
								target: getHandleBounds("target", update.nodeElement, nodeBounds, zoom, node.id)
							}
						}
					});
					updatedInternals = true;
					if (dimensionChanged) {
						changes.push(dimensionChange(node.id, dimensions));
						if (node.expandParent && node.parentId) expandParentIds.push(node.id);
					}
				}
			}
			if (updatedInternals) {
				const childOptions = {
					nodeOrigin,
					nodeExtent,
					zIndexMode
				};
				for (const childNodes of parentLookup.values()) for (const childId of childNodes.keys()) {
					const childNode = nodeLookup.get(childId);
					if (childNode) updateChildNode(childNode, nodeLookup, parentLookup, childOptions, void 0, (node) => updateNode(node));
				}
			}
			for (const id of expandParentIds) {
				const node = nodeLookup.get(id);
				parentExpandChildren.push({
					id,
					parentId: node.parentId,
					rect: nodeToRect(node, nodeOrigin)
				});
			}
			if (parentExpandChildren.length > 0) {
				const parentExpandChanges = handleExpandParent(parentExpandChildren, nodeLookup, parentLookup, nodeOrigin);
				changes.push(...parentExpandChanges);
			}
			return {
				changes,
				updatedInternals,
				updatedNodes
			};
		}
		async function panBy({ delta, panZoom, transform, translateExtent, width, height }) {
			if (!panZoom || !delta.x && !delta.y) return false;
			const nextViewport = await panZoom.setViewportConstrained({
				x: transform[0] + delta.x,
				y: transform[1] + delta.y,
				zoom: transform[2]
			}, [[0, 0], [width, height]], translateExtent);
			return !!nextViewport && (nextViewport.x !== transform[0] || nextViewport.y !== transform[1] || nextViewport.k !== transform[2]);
		}
		/**
		* this function adds the connection to the connectionLookup
		* at the following keys: nodeId-type-handleId, nodeId-type and nodeId
		* @param type type of the connection
		* @param connection connection that should be added to the lookup
		* @param connectionKey at which key the connection should be added
		* @param connectionLookup reference to the connection lookup
		* @param nodeId nodeId of the connection
		* @param handleId handleId of the connection
		*/
		function addConnectionToLookup(type, connection, connectionKey, connectionLookup, nodeId, handleId, updatedConnectionKeys) {
			let key = nodeId;
			let nodeMap = connectionLookup.get(key);
			if (!nodeMap || !updatedConnectionKeys.has(key)) {
				nodeMap = new Map(nodeMap);
				updatedConnectionKeys.add(key);
				connectionLookup.set(key, nodeMap);
			}
			nodeMap.set(connectionKey, connection);
			key = `${nodeId}-${type}`;
			let typeMap = connectionLookup.get(key);
			if (!typeMap || !updatedConnectionKeys.has(key)) {
				typeMap = new Map(typeMap);
				updatedConnectionKeys.add(key);
				connectionLookup.set(key, typeMap);
			}
			typeMap.set(connectionKey, connection);
			if (handleId) {
				key = `${nodeId}-${type}-${handleId}`;
				let handleMap = connectionLookup.get(key);
				if (!handleMap || !updatedConnectionKeys.has(key)) {
					handleMap = new Map(handleMap);
					updatedConnectionKeys.add(key);
					connectionLookup.set(key, handleMap);
				}
				handleMap.set(connectionKey, connection);
			}
		}
		function removeConnectionFromLookup(type, connectionKey, connectionLookup, nodeId, handleId, updatedConnectionKeys) {
			const keys = [nodeId, `${nodeId}-${type}`];
			if (handleId) keys.push(`${nodeId}-${type}-${handleId}`);
			for (const key of keys) {
				let map = connectionLookup.get(key);
				if (!map) continue;
				if (!updatedConnectionKeys.has(key)) {
					map = new Map(map);
					connectionLookup.set(key, map);
					updatedConnectionKeys.add(key);
				}
				map.delete(connectionKey);
				if (map.size === 0) connectionLookup.delete(key);
			}
		}
		function syncEdgeConnections(connectionLookup, edge, action, updatedConnectionKeys) {
			const { source: sourceNode, target: targetNode, sourceHandle = null, targetHandle = null } = edge;
			const connection = {
				edgeId: edge.id,
				source: sourceNode,
				target: targetNode,
				sourceHandle,
				targetHandle
			};
			const sourceKey = `${sourceNode}-${sourceHandle}--${targetNode}-${targetHandle}`;
			const targetKey = `${targetNode}-${targetHandle}--${sourceNode}-${sourceHandle}`;
			if (action === "add") {
				addConnectionToLookup("source", connection, targetKey, connectionLookup, sourceNode, sourceHandle, updatedConnectionKeys);
				addConnectionToLookup("target", connection, sourceKey, connectionLookup, targetNode, targetHandle, updatedConnectionKeys);
			} else {
				removeConnectionFromLookup("source", targetKey, connectionLookup, sourceNode, sourceHandle, updatedConnectionKeys);
				removeConnectionFromLookup("target", sourceKey, connectionLookup, targetNode, targetHandle, updatedConnectionKeys);
			}
		}
		function updateConnectionLookup(connectionLookup, edgeLookup, edges) {
			const tmpLookup = new Map(edgeLookup);
			const updatedEdges = /* @__PURE__ */ new Set();
			const updatedConnectionKeys = /* @__PURE__ */ new Set();
			const connectionsToAdd = [];
			edgeLookup.clear();
			for (const edge of edges) {
				const existing = tmpLookup.get(edge.id);
				if (existing === edge) {
					edgeLookup.set(edge.id, edge);
					continue;
				}
				if (!existing || existing.source !== edge.source || existing.target !== edge.target || existing.sourceHandle != edge.sourceHandle || existing.targetHandle != edge.targetHandle) {
					if (existing) syncEdgeConnections(connectionLookup, existing, "remove", updatedConnectionKeys);
					connectionsToAdd.push(edge);
				}
				edgeLookup.set(edge.id, edge);
				updatedEdges.add(edge.id);
			}
			for (const edge of tmpLookup.values()) if (!edgeLookup.has(edge.id)) {
				syncEdgeConnections(connectionLookup, edge, "remove", updatedConnectionKeys);
				updatedEdges.add(edge.id);
			}
			for (const edge of connectionsToAdd) syncEdgeConnections(connectionLookup, edge, "add", updatedConnectionKeys);
			return { updatedEdges };
		}
		function changeParentNode(nodeId, nodeLookup, parentId, nodeOrigin, updateNodeCallback) {
			const node = nodeLookup.get(nodeId);
			if (!node) {
				console.warn(`changeParent: Node "${nodeId}" does not exists`);
				return;
			}
			if (parentId === nodeId) return;
			const childPosition = node.internals.positionAbsolute;
			const childOrigin = node.origin ?? nodeOrigin;
			const childDimensions = getNodeDimensions(node);
			const originCorrection = {
				x: childOrigin[0] * childDimensions.width,
				y: childOrigin[1] * childDimensions.height
			};
			if (parentId === null) {
				updateNodeCallback({
					nodeId,
					parentId,
					x: childPosition.x + originCorrection.x,
					y: childPosition.y + originCorrection.y
				});
				return;
			}
			const parentNode = nodeLookup.get(parentId);
			if (!parentNode) {
				console.warn(`changeParent: Parent node "${parentId}" does not exists`);
				return;
			}
			const parentPosition = parentNode.internals.positionAbsolute;
			updateNodeCallback({
				nodeId,
				parentId,
				x: childPosition.x + originCorrection.x - parentPosition.x,
				y: childPosition.y + originCorrection.y - parentPosition.y
			});
		}
		function isParentSelected(node, nodeLookup) {
			if (!node.parentId) return false;
			const parentNode = nodeLookup.get(node.parentId);
			if (!parentNode) return false;
			if (parentNode.selected) return true;
			return isParentSelected(parentNode, nodeLookup);
		}
		function hasSelector(target, selector, domNode) {
			let current = target;
			do {
				if (current?.matches?.(selector)) return true;
				if (current === domNode) return false;
				current = current?.parentElement;
			} while (current);
			return false;
		}
		function getDragItems(nodeLookup, nodesDraggable, mousePos, nodeId, onlyDragNode) {
			const dragItems = /* @__PURE__ */ new Map();
			for (const [id, node] of nodeLookup) if ((onlyDragNode ? node.id === nodeId : node.selected || node.id === nodeId) && (onlyDragNode || !node.parentId || !isParentSelected(node, nodeLookup)) && (node.draggable || nodesDraggable && typeof node.draggable === "undefined")) {
				const internalNode = nodeLookup.get(id);
				if (internalNode) dragItems.set(id, {
					id,
					position: internalNode.position || {
						x: 0,
						y: 0
					},
					distance: {
						x: mousePos.x - internalNode.internals.positionAbsolute.x,
						y: mousePos.y - internalNode.internals.positionAbsolute.y
					},
					extent: internalNode.extent,
					parentId: internalNode.parentId,
					origin: internalNode.origin,
					expandParent: internalNode.expandParent,
					internals: { positionAbsolute: internalNode.internals.positionAbsolute || {
						x: 0,
						y: 0
					} },
					measured: {
						width: internalNode.measured.width ?? 0,
						height: internalNode.measured.height ?? 0
					}
				});
			}
			return dragItems;
		}
		function getEventHandlerParams({ nodeId, dragItems, nodeLookup, dragging = true }) {
			const nodesFromDragItems = [];
			for (const [id, dragItem] of dragItems) {
				const node = nodeLookup.get(id)?.internals.userNode;
				if (node) nodesFromDragItems.push({
					...node,
					position: dragItem.position,
					dragging
				});
			}
			if (!nodeId) return [nodesFromDragItems[0], nodesFromDragItems];
			const node = nodeLookup.get(nodeId)?.internals.userNode;
			return [!node ? nodesFromDragItems[0] : {
				...node,
				position: dragItems.get(nodeId)?.position || node.position,
				dragging
			}, nodesFromDragItems];
		}
		/**
		* If a selection is being dragged we want to apply the same snap offset to all nodes in the selection.
		* This function calculates the snap offset based on the first node in the selection.
		*/
		function calculateSnapOffset({ dragItems, snapGrid, x, y }) {
			const refDragItem = dragItems.values().next().value;
			if (!refDragItem) return null;
			const refPos = {
				x: x - refDragItem.distance.x,
				y: y - refDragItem.distance.y
			};
			const refPosSnapped = snapPosition(refPos, snapGrid);
			return {
				x: refPosSnapped.x - refPos.x,
				y: refPosSnapped.y - refPos.y
			};
		}
		function getDragItemExtent(dragItem, nodesBox, nodeExtent) {
			if (!nodesBox || !nodeExtent || dragItem.extent) return nodeExtent;
			const { positionAbsolute } = dragItem.internals;
			return [[positionAbsolute.x - nodesBox.x + nodeExtent[0][0], positionAbsolute.y - nodesBox.y + nodeExtent[0][1]], [positionAbsolute.x + dragItem.measured.width - nodesBox.x2 + nodeExtent[1][0], positionAbsolute.y + dragItem.measured.height - nodesBox.y2 + nodeExtent[1][1]]];
		}
		function XYDrag({ onNodeMouseDown, getStoreItems, onDragStart, onDrag, onDragStop }) {
			let lastPos = {
				x: null,
				y: null
			};
			let dragItems = /* @__PURE__ */ new Map();
			let autoPanLoop = null;
			let mousePosition = {
				x: 0,
				y: 0
			};
			let initialMousePosition = {
				x: 0,
				y: 0
			};
			let containerBounds = null;
			let dragStarted = false;
			let d3Selection = null;
			let abortDrag = false;
			let nodePositionsChanged = false;
			let dragEvent = null;
			let noDragClassName;
			let handleSelector;
			let isSelectable;
			let nodeId;
			let domNode;
			function stopAutoPan() {
				if (autoPanLoop?.frameId !== void 0) cancelAnimationFrame(autoPanLoop.frameId);
				autoPanLoop = null;
			}
			function draggedNodesRemoved(nodeLookup) {
				if (nodeId) return !nodeLookup.has(nodeId);
				if (!dragStarted || dragItems.size === 0) return false;
				for (const id of dragItems.keys()) if (nodeLookup.has(id)) return false;
				return true;
			}
			function preventNextClick(sourceEvent) {
				const view = sourceEvent.view ?? window;
				const suppressClick = (event) => {
					event.preventDefault();
					event.stopImmediatePropagation();
				};
				view.addEventListener("click", suppressClick, { capture: true });
				setTimeout(() => view.removeEventListener("click", suppressClick, { capture: true }), 0);
			}
			function updateNodes({ x, y }) {
				const { nodeLookup, nodeExtent, snapGrid, snapToGrid, nodeOrigin, onNodeDrag, onSelectionDrag, onError, updateNodePositions } = getStoreItems();
				lastPos = {
					x,
					y
				};
				let hasChange = false;
				const isMultiDrag = dragItems.size > 1;
				const nodesBox = isMultiDrag && nodeExtent ? rectToBox(getInternalNodesBounds(dragItems)) : null;
				const multiDragSnapOffset = isMultiDrag && snapToGrid ? calculateSnapOffset({
					dragItems,
					snapGrid,
					x,
					y
				}) : null;
				for (const [id, dragItem] of dragItems) {
					if (!nodeLookup.has(id)) continue;
					let nextPosition = {
						x: x - dragItem.distance.x,
						y: y - dragItem.distance.y
					};
					if (snapToGrid) nextPosition = multiDragSnapOffset ? {
						x: Math.round(nextPosition.x + multiDragSnapOffset.x),
						y: Math.round(nextPosition.y + multiDragSnapOffset.y)
					} : snapPosition(nextPosition, snapGrid);
					const adjustedNodeExtent = getDragItemExtent(dragItem, nodesBox, nodeExtent);
					const { position, positionAbsolute } = calculateNodePosition({
						nodeId: id,
						nextPosition,
						nodeLookup,
						nodeExtent: adjustedNodeExtent ? adjustedNodeExtent : nodeExtent,
						nodeOrigin,
						onError
					});
					hasChange = hasChange || dragItem.position.x !== position.x || dragItem.position.y !== position.y;
					dragItem.position = position;
					dragItem.internals.positionAbsolute = positionAbsolute;
				}
				nodePositionsChanged = nodePositionsChanged || hasChange;
				if (!hasChange) return;
				updateNodePositions(dragItems, true);
				if (dragEvent && (onDrag || onNodeDrag || !nodeId && onSelectionDrag)) {
					const [currentNode, currentNodes] = getEventHandlerParams({
						nodeId,
						dragItems,
						nodeLookup
					});
					onDrag?.(dragEvent, dragItems, currentNode, currentNodes);
					onNodeDrag?.(dragEvent, currentNode, currentNodes);
					if (!nodeId) onSelectionDrag?.(dragEvent, currentNodes);
				}
			}
			function constrainAutoPan(movement) {
				const [xMovement, yMovement] = movement;
				if (!xMovement && !yMovement) return movement;
				const { nodeLookup, nodeExtent } = getStoreItems();
				const nodesBox = dragItems.size > 1 && nodeExtent ? rectToBox(getInternalNodesBounds(dragItems)) : null;
				let canPanX = !xMovement;
				let canPanY = !yMovement;
				for (const [id, dragItem] of dragItems) {
					if (!nodeLookup.has(id)) continue;
					const extent = getNodeExtent(dragItem, nodeLookup, getDragItemExtent(dragItem, nodesBox, nodeExtent));
					if (!extent) return movement;
					const { x, y } = dragItem.internals.positionAbsolute;
					const { width, height } = dragItem.measured;
					canPanX || (canPanX = xMovement > 0 ? x > extent[0][0] : x < extent[1][0] - width);
					canPanY || (canPanY = yMovement > 0 ? y > extent[0][1] : y < extent[1][1] - height);
					if (canPanX && canPanY) break;
				}
				return [canPanX ? xMovement : 0, canPanY ? yMovement : 0];
			}
			async function autoPan(loop) {
				const { transform, panBy, autoPanSpeed, autoPanOnNodeDrag } = getStoreItems();
				if (!containerBounds || !autoPanOnNodeDrag) {
					stopAutoPan();
					return;
				}
				const [xMovement, yMovement] = constrainAutoPan(calcAutoPan(mousePosition, containerBounds, autoPanSpeed));
				if (xMovement !== 0 || yMovement !== 0) {
					lastPos.x = (lastPos.x ?? 0) - xMovement / transform[2];
					lastPos.y = (lastPos.y ?? 0) - yMovement / transform[2];
					if (await panBy({
						x: xMovement,
						y: yMovement
					}) && autoPanLoop === loop) updateNodes(lastPos);
				}
				if (autoPanLoop === loop) loop.frameId = requestAnimationFrame(() => {
					autoPan(loop);
				});
			}
			function startDrag(event) {
				const { nodeLookup, multiSelectionActive, nodesDraggable, transform, snapGrid, snapToGrid, selectNodesOnDrag, onNodeDragStart, onSelectionDragStart, unselectNodesAndEdges } = getStoreItems();
				dragStarted = true;
				const isUnselectedNodeDrag = !!nodeId && !multiSelectionActive && !nodeLookup.get(nodeId)?.selected;
				if ((!selectNodesOnDrag || !isSelectable) && !multiSelectionActive && nodeId) {
					if (!nodeLookup.get(nodeId)?.selected) unselectNodesAndEdges();
				}
				if (isSelectable && selectNodesOnDrag && nodeId) onNodeMouseDown?.(nodeId);
				const pointerPos = getPointerPosition(event.sourceEvent, {
					transform,
					snapGrid,
					snapToGrid,
					containerBounds
				});
				lastPos = pointerPos;
				dragItems = getDragItems(nodeLookup, nodesDraggable, pointerPos, nodeId, isUnselectedNodeDrag);
				if (dragItems.size > 0 && (onDragStart || onNodeDragStart || !nodeId && onSelectionDragStart)) {
					const [currentNode, currentNodes] = getEventHandlerParams({
						nodeId,
						dragItems,
						nodeLookup
					});
					onDragStart?.(event.sourceEvent, dragItems, currentNode, currentNodes);
					onNodeDragStart?.(event.sourceEvent, currentNode, currentNodes);
					if (!nodeId) onSelectionDragStart?.(event.sourceEvent, currentNodes);
				}
			}
			const d3DragInstance = drag().clickDistance(Infinity).on("start", (event) => {
				const { domNode, nodeDragThreshold, transform, snapGrid, snapToGrid } = getStoreItems();
				containerBounds = domNode?.getBoundingClientRect() || null;
				dragStarted = false;
				stopAutoPan();
				abortDrag = false;
				nodePositionsChanged = false;
				dragEvent = event.sourceEvent;
				if (nodeDragThreshold === 0) startDrag(event);
				lastPos = getPointerPosition(event.sourceEvent, {
					transform,
					snapGrid,
					snapToGrid,
					containerBounds
				});
				mousePosition = getEventPosition(event.sourceEvent, containerBounds);
				initialMousePosition = mousePosition;
			}).on("drag", (event) => {
				const { autoPanOnNodeDrag, transform, snapGrid, snapToGrid, nodeDragThreshold, nodeLookup } = getStoreItems();
				dragEvent = event.sourceEvent;
				const pointerPos = getPointerPosition(dragEvent, {
					transform,
					snapGrid,
					snapToGrid,
					containerBounds
				});
				if (isTouchEvent(dragEvent) && dragEvent.type === "touchmove" && dragEvent.touches.length > 1 || draggedNodesRemoved(nodeLookup)) abortDrag = true;
				if (abortDrag) {
					stopAutoPan();
					return;
				}
				if (!autoPanLoop && autoPanOnNodeDrag && dragStarted) {
					autoPanLoop = {};
					autoPan(autoPanLoop);
				}
				if (!dragStarted) {
					const currentMousePosition = getEventPosition(event.sourceEvent, containerBounds);
					const dx = currentMousePosition.x - initialMousePosition.x;
					const dy = currentMousePosition.y - initialMousePosition.y;
					if (Math.hypot(dx, dy) > nodeDragThreshold) startDrag(event);
				}
				if ((lastPos.x !== pointerPos.xSnapped || lastPos.y !== pointerPos.ySnapped) && dragItems && dragStarted) {
					mousePosition = getEventPosition(dragEvent, containerBounds);
					updateNodes(pointerPos);
				}
			}).on("end", (event) => {
				const target = event.sourceEvent.target;
				if (!domNode || !(event.sourceEvent.composedPath?.().includes(domNode) ?? domNode.contains(target)) || nodePositionsChanged) preventNextClick(event.sourceEvent);
				const wasDragging = dragStarted;
				const canceled = abortDrag || wasDragging && draggedNodesRemoved(getStoreItems().nodeLookup);
				dragStarted = false;
				stopAutoPan();
				if (!wasDragging || canceled) {
					if (canceled && dragItems.size > 0) getStoreItems().updateNodePositions(dragItems, false);
					return;
				}
				if (dragItems.size > 0) {
					const { nodeLookup, updateNodePositions, onNodeDragStop, onSelectionDragStop } = getStoreItems();
					if (nodePositionsChanged) {
						updateNodePositions(dragItems, false);
						nodePositionsChanged = false;
					}
					if (onDragStop || onNodeDragStop || !nodeId && onSelectionDragStop) {
						const [currentNode, currentNodes] = getEventHandlerParams({
							nodeId,
							dragItems,
							nodeLookup,
							dragging: false
						});
						onDragStop?.(event.sourceEvent, dragItems, currentNode, currentNodes);
						onNodeDragStop?.(event.sourceEvent, currentNode, currentNodes);
						if (!nodeId) onSelectionDragStop?.(event.sourceEvent, currentNodes);
					}
				}
			}).filter((event) => {
				const target = event.target;
				const boundNode = domNode;
				if (!boundNode) return false;
				return !event.button && (!noDragClassName || !hasSelector(target, `.${noDragClassName}`, boundNode)) && (!handleSelector || hasSelector(target, handleSelector, boundNode));
			});
			function update(params) {
				noDragClassName = params.noDragClassName;
				handleSelector = params.handleSelector;
				isSelectable = params.isSelectable;
				nodeId = params.nodeId;
				if (params.domNode === domNode) return;
				domNode = params.domNode;
				if (d3Selection) {
					stopAutoPan();
					d3Selection.on(".drag", null);
				}
				d3Selection = select(domNode);
				d3Selection.call(d3DragInstance);
			}
			function destroy() {
				stopAutoPan();
				d3Selection?.on(".drag", null);
				d3Selection = null;
				domNode = void 0;
			}
			return {
				update,
				destroy
			};
		}
		function getNodesWithinDistance(position, nodeLookup, distance) {
			const nodes = [];
			const rect = {
				x: position.x - distance,
				y: position.y - distance,
				width: distance * 2,
				height: distance * 2
			};
			for (const node of nodeLookup.values()) if (getOverlappingArea(rect, nodeToRect(node)) > 0) nodes.push(node);
			return nodes;
		}
		const ADDITIONAL_DISTANCE = 250;
		function getClosestHandle(position, connectionRadius, nodeLookup, fromHandle) {
			let closestHandles = [];
			let minDistance = Infinity;
			const closeNodes = getNodesWithinDistance(position, nodeLookup, connectionRadius + ADDITIONAL_DISTANCE);
			for (const node of closeNodes) {
				const allHandles = [...node.internals.handleBounds?.source ?? [], ...node.internals.handleBounds?.target ?? []];
				for (const handle of allHandles) {
					if (fromHandle.nodeId === handle.nodeId && fromHandle.type === handle.type && fromHandle.id === handle.id) continue;
					const { x, y } = getHandlePosition(node, handle, handle.position, true);
					const distance = Math.sqrt(Math.pow(x - position.x, 2) + Math.pow(y - position.y, 2));
					if (distance > connectionRadius) continue;
					if (distance < minDistance) {
						closestHandles = [{
							...handle,
							x,
							y
						}];
						minDistance = distance;
					} else if (distance === minDistance) closestHandles.push({
						...handle,
						x,
						y
					});
				}
			}
			if (!closestHandles.length) return null;
			if (closestHandles.length > 1) {
				const oppositeHandleType = fromHandle.type === "source" ? "target" : "source";
				return closestHandles.find((handle) => handle.type === oppositeHandleType) ?? closestHandles[0];
			}
			return closestHandles[0];
		}
		function getHandle(nodeId, handleType, handleId, nodeLookup, connectionMode, withAbsolutePosition = false) {
			const node = nodeLookup.get(nodeId);
			if (!node) return null;
			const handles = connectionMode === "strict" ? node.internals.handleBounds?.[handleType] : [...node.internals.handleBounds?.source ?? [], ...node.internals.handleBounds?.target ?? []];
			const handle = (handleId ? handles?.find((h) => h.id === handleId) : handles?.[0]) ?? null;
			return handle && withAbsolutePosition ? {
				...handle,
				...getHandlePosition(node, handle, handle.position, true)
			} : handle;
		}
		function getHandleType(edgeUpdaterType, handleDomNode) {
			if (edgeUpdaterType) return edgeUpdaterType;
			else if (handleDomNode?.classList.contains("target")) return "target";
			else if (handleDomNode?.classList.contains("source")) return "source";
			return null;
		}
		function isConnectionValid(isInsideConnectionRadius, isHandleValid) {
			let isValid = null;
			if (isHandleValid) isValid = true;
			else if (isInsideConnectionRadius && !isHandleValid) isValid = false;
			return isValid;
		}
		const alwaysValid = () => true;
		const connectionDragEndedOn = /* @__PURE__ */ new WeakSet();
		/**
		* Returns `true` if the click on this handle ends a connection drag that started on it. Resets the state, so
		* only the click that directly follows the drag is affected.
		*/
		function isClickAfterConnectionDrag(handleDomNode) {
			const dragEnded = connectionDragEndedOn.has(handleDomNode);
			connectionDragEndedOn.delete(handleDomNode);
			return dragEnded;
		}
		function onPointerDown(event, { connectionMode, connectionRadius, handleId, nodeId, edgeUpdaterType, isTarget, domNode, nodeLookup, lib, autoPanOnConnect, flowId, panBy, cancelConnection, onConnectStart, onConnect, onConnectEnd, isValidConnection = alwaysValid, onReconnectEnd, updateConnection, getTransform, getFromHandle, autoPanSpeed, dragThreshold = 1, handleDomNode }) {
			const doc = getHostForElement(event.target);
			connectionDragEndedOn.delete(handleDomNode);
			let autoPanId = 0;
			let closestHandle;
			const { x, y } = getEventPosition(event);
			const handleType = getHandleType(edgeUpdaterType, handleDomNode);
			const containerBounds = domNode?.getBoundingClientRect();
			let connectionStarted = false;
			if (!containerBounds || !handleType) return;
			const fromHandleInternal = getHandle(nodeId, handleType, handleId, nodeLookup, connectionMode);
			if (!fromHandleInternal) return;
			let position = getEventPosition(event, containerBounds);
			let autoPanStarted = false;
			let connection = null;
			let isValid = false;
			let resultHandleDomNode = null;
			function autoPan() {
				if (!autoPanOnConnect || !containerBounds) return;
				const [x, y] = calcAutoPan(position, containerBounds, autoPanSpeed);
				panBy({
					x,
					y
				});
				autoPanId = requestAnimationFrame(autoPan);
			}
			const fromHandle = {
				...fromHandleInternal,
				nodeId,
				type: handleType,
				position: fromHandleInternal.position
			};
			const fromInternalNode = nodeLookup.get(nodeId);
			let previousConnection = {
				inProgress: true,
				isValid: null,
				from: getHandlePosition(fromInternalNode, fromHandle, "left", true),
				fromHandle,
				fromPosition: fromHandle.position,
				fromNode: fromInternalNode,
				to: position,
				toHandle: null,
				toPosition: oppositePosition[fromHandle.position],
				toNode: null,
				pointer: position
			};
			function startConnection() {
				connectionStarted = true;
				updateConnection(previousConnection);
				onConnectStart?.(event, {
					nodeId,
					handleId,
					handleType
				});
			}
			if (dragThreshold === 0) startConnection();
			function onPointerMove(event) {
				if (!connectionStarted) {
					const { x: evtX, y: evtY } = getEventPosition(event);
					const dx = evtX - x;
					const dy = evtY - y;
					if (!(dx * dx + dy * dy > dragThreshold * dragThreshold)) return;
					startConnection();
				}
				if (!getFromHandle() || !fromHandle) {
					onPointerUp(event);
					return;
				}
				const transform = getTransform();
				position = getEventPosition(event, containerBounds);
				closestHandle = getClosestHandle(pointToRendererPoint(position, transform, false, [1, 1]), connectionRadius, nodeLookup, fromHandle);
				if (!autoPanStarted) {
					autoPan();
					autoPanStarted = true;
				}
				const result = isValidHandle(event, {
					handle: closestHandle,
					connectionMode,
					fromNodeId: nodeId,
					fromHandleId: handleId,
					fromType: isTarget ? "target" : "source",
					isValidConnection,
					doc,
					lib,
					flowId,
					nodeLookup
				});
				resultHandleDomNode = result.handleDomNode;
				connection = result.connection;
				isValid = isConnectionValid(!!closestHandle, result.isValid);
				const fromInternalNode = nodeLookup.get(nodeId);
				const from = fromInternalNode ? getHandlePosition(fromInternalNode, fromHandle, "left", true) : previousConnection.from;
				const newConnection = {
					...previousConnection,
					from,
					isValid,
					to: result.toHandle && isValid ? rendererPointToPoint({
						x: result.toHandle.x,
						y: result.toHandle.y
					}, transform) : position,
					toHandle: result.toHandle,
					toPosition: isValid && result.toHandle ? result.toHandle.position : oppositePosition[fromHandle.position],
					toNode: result.toHandle ? nodeLookup.get(result.toHandle.nodeId) : null,
					pointer: position
				};
				updateConnection(newConnection);
				previousConnection = newConnection;
			}
			function onPointerUp(event) {
				if ("touches" in event && event.touches.length > 0) return;
				if (connectionStarted) {
					if ((closestHandle || resultHandleDomNode) && connection && isValid) onConnect?.(connection);
					const { inProgress, ...connectionState } = previousConnection;
					const finalConnectionState = {
						...connectionState,
						to: pointToRendererPoint(previousConnection.to, getTransform()),
						toPosition: previousConnection.toHandle ? previousConnection.toPosition : null
					};
					onConnectEnd?.(event, finalConnectionState);
					if (edgeUpdaterType) onReconnectEnd?.(event, finalConnectionState);
					connectionDragEndedOn.add(handleDomNode);
				}
				cancelConnection();
				cancelAnimationFrame(autoPanId);
				autoPanStarted = false;
				isValid = false;
				connection = null;
				resultHandleDomNode = null;
				doc.removeEventListener("mousemove", onPointerMove);
				doc.removeEventListener("mouseup", onPointerUp);
				doc.removeEventListener("touchmove", onPointerMove);
				doc.removeEventListener("touchend", onPointerUp);
			}
			doc.addEventListener("mousemove", onPointerMove);
			doc.addEventListener("mouseup", onPointerUp);
			doc.addEventListener("touchmove", onPointerMove);
			doc.addEventListener("touchend", onPointerUp);
		}
		function isValidHandle(event, { handle, connectionMode, fromNodeId, fromHandleId, fromType, doc, lib, flowId, isValidConnection = alwaysValid, nodeLookup }) {
			const isTarget = fromType === "target";
			const handleDomNode = handle ? doc.querySelector(`.${lib}-flow__handle[data-id="${flowId}-${handle?.nodeId}-${handle?.id}-${handle?.type}"]`) : null;
			const { x, y } = getEventPosition(event);
			const handleBelow = doc.elementFromPoint(x, y);
			const handleToCheck = handleBelow?.classList.contains(`${lib}-flow__handle`) ? handleBelow : handleDomNode;
			const result = {
				handleDomNode: handleToCheck,
				isValid: false,
				connection: null,
				toHandle: null
			};
			if (handleToCheck) {
				const handleType = getHandleType(void 0, handleToCheck);
				const handleNodeId = handleToCheck.getAttribute("data-nodeid");
				const handleId = handleToCheck.getAttribute("data-handleid");
				const connectable = handleToCheck.classList.contains("connectable");
				const connectableEnd = handleToCheck.classList.contains("connectableend");
				if (!handleNodeId || !handleType) return result;
				const connection = {
					source: isTarget ? handleNodeId : fromNodeId,
					sourceHandle: isTarget ? handleId : fromHandleId,
					target: isTarget ? fromNodeId : handleNodeId,
					targetHandle: isTarget ? fromHandleId : handleId
				};
				result.connection = connection;
				result.isValid = connectable && connectableEnd && (connectionMode === "strict" ? isTarget && handleType === "source" || !isTarget && handleType === "target" : handleNodeId !== fromNodeId || handleId !== fromHandleId) && isValidConnection(connection);
				result.toHandle = getHandle(handleNodeId, handleType, handleId, nodeLookup, connectionMode, true);
			}
			return result;
		}
		const XYHandle = {
			onPointerDown,
			isValid: isValidHandle,
			isClickAfterConnectionDrag
		};
		function XYMinimap({ domNode, panZoom, getTransform, getViewScale }) {
			const selection = select(domNode);
			function update({ translateExtent, width, height, zoomStep = 1, pannable = true, zoomable = true, inversePan = false }) {
				const zoomHandler = (event) => {
					const sourceEvent = event.sourceEvent;
					if (!isWheelEvent(sourceEvent) || !panZoom) return;
					const transform = getTransform();
					const factor = sourceEvent.ctrlKey && isMacOs() ? 10 : 1;
					const pinchDelta = -sourceEvent.deltaY * (sourceEvent.deltaMode === 1 ? .05 : sourceEvent.deltaMode ? 1 : .002) * zoomStep;
					const nextZoom = transform[2] * Math.pow(2, pinchDelta * factor);
					panZoom.scaleTo(nextZoom);
				};
				let panStart = [0, 0];
				const panStartHandler = (event) => {
					const sourceEvent = event.sourceEvent;
					if (!isPointerEvent(sourceEvent)) return;
					if (sourceEvent.type === "mousedown" || sourceEvent.type === "touchstart") panStart = getTouchPoint(sourceEvent);
				};
				const panHandler = (event) => {
					const transform = getTransform();
					const sourceEvent = event.sourceEvent;
					if (!isPointerEvent(sourceEvent) || isWheelEvent(sourceEvent) || !panZoom) return;
					const panCurrent = getTouchPoint(sourceEvent);
					const panDelta = [panCurrent[0] - panStart[0], panCurrent[1] - panStart[1]];
					panStart = panCurrent;
					const moveScale = getViewScale() * Math.max(transform[2], Math.log(transform[2])) * (inversePan ? -1 : 1);
					const position = {
						x: transform[0] - panDelta[0] * moveScale,
						y: transform[1] - panDelta[1] * moveScale
					};
					const extent = [[0, 0], [width, height]];
					panZoom.setViewportConstrained({
						x: position.x,
						y: position.y,
						zoom: transform[2]
					}, extent, translateExtent);
				};
				const zoomAndPanHandler = zoom().on("start", panStartHandler).on("zoom", pannable ? panHandler : null).on("zoom.wheel", zoomable ? zoomHandler : null);
				selection.call(zoomAndPanHandler, {});
			}
			function destroy() {
				selection.on("zoom", null);
			}
			return {
				update,
				destroy,
				pointer
			};
		}
		const transformToViewport = (transform) => ({
			x: transform.x,
			y: transform.y,
			zoom: transform.k
		});
		const viewportToTransform = ({ x, y, zoom }) => identity$1.translate(x, y).scale(zoom);
		const isWrappedWithClass = (event, className) => {
			if (!className) return false;
			const target = event.target;
			return target instanceof Element && !!target.closest(`.${className}`);
		};
		const isLeftClickPan = (panOnDrag) => panOnDrag === true || Array.isArray(panOnDrag) && panOnDrag.includes(0);
		const isRightClickPan = (panOnDrag, usedButton) => usedButton === 2 && Array.isArray(panOnDrag) && panOnDrag.includes(2);
		const defaultEase = (t) => ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
		const getD3Transition = (selection, duration = 0, ease = defaultEase, onEnd = () => {}) => {
			const hasDuration = typeof duration === "number" && duration > 0;
			if (!hasDuration) onEnd(true);
			return hasDuration ? selection.transition().duration(duration).ease(ease).on("end", () => onEnd(true)).on("interrupt cancel", () => onEnd(false)) : selection;
		};
		const wheelDelta = (event) => {
			const factor = event.ctrlKey && isMacOs() ? 10 : 1;
			return -event.deltaY * (event.deltaMode === 1 ? .05 : event.deltaMode ? 1 : .002) * factor;
		};
		function createPanOnScrollHandler({ zoomPanValues, noWheelClassName, d3Selection, d3Zoom, panOnScrollMode, panOnScrollSpeed, zoomOnPinch, onPanZoomStart, onPanZoom, onPanZoomEnd }) {
			return (event) => {
				if (isWrappedWithClass(event, noWheelClassName)) {
					if (event.ctrlKey) event.preventDefault();
					return false;
				}
				event.preventDefault();
				event.stopImmediatePropagation();
				const currentZoom = d3Selection.property("__zoom").k || 1;
				if (event.ctrlKey && zoomOnPinch) {
					const point = pointer(event);
					const pinchDelta = wheelDelta(event);
					const zoom = currentZoom * Math.pow(2, pinchDelta);
					d3Zoom.scaleTo(d3Selection, zoom, point, event);
					return;
				}
				const deltaNormalize = event.deltaMode === 1 ? 20 : 1;
				let deltaX = panOnScrollMode === "vertical" ? 0 : event.deltaX * deltaNormalize;
				let deltaY = panOnScrollMode === "horizontal" ? 0 : event.deltaY * deltaNormalize;
				if (!isMacOs() && event.shiftKey && panOnScrollMode !== "vertical") {
					deltaX = event.deltaY * deltaNormalize;
					deltaY = 0;
				}
				d3Zoom.translateBy(d3Selection, -(deltaX / currentZoom) * panOnScrollSpeed, -(deltaY / currentZoom) * panOnScrollSpeed, { internal: true });
				const nextViewport = transformToViewport(d3Selection.property("__zoom"));
				clearTimeout(zoomPanValues.panScrollTimeout);
				if (!zoomPanValues.isPanScrolling) {
					zoomPanValues.isPanScrolling = true;
					onPanZoomStart?.(event, nextViewport);
				} else onPanZoom?.(event, nextViewport);
				zoomPanValues.panScrollTimeout = setTimeout(() => {
					onPanZoomEnd?.(event, nextViewport);
					zoomPanValues.isPanScrolling = false;
				}, 150);
			};
		}
		function createZoomOnScrollHandler({ noWheelClassName, preventScrolling, d3ZoomHandler }) {
			return function(event, d) {
				const isWheel = event.type === "wheel";
				const preventZoom = !preventScrolling && isWheel && !event.ctrlKey;
				const hasNoWheelClass = isWrappedWithClass(event, noWheelClassName);
				if (event.ctrlKey && isWheel && hasNoWheelClass) event.preventDefault();
				if (preventZoom || hasNoWheelClass) return null;
				event.preventDefault();
				d3ZoomHandler.call(this, event, d);
			};
		}
		function startMove(zoomPanValues, sourceEvent, onPanZoomStart) {
			const pointerDrag = zoomPanValues.pointerDrag;
			if (!pointerDrag || pointerDrag.moveStarted) return;
			pointerDrag.moveStarted = true;
			onPanZoomStart?.(sourceEvent, zoomPanValues.prevViewport);
		}
		function startPointerDrag(zoomPanValues, sourceEvent, onDraggingChange, onPanZoomStart) {
			const pointerDrag = zoomPanValues.pointerDrag;
			if (!pointerDrag) return;
			startMove(zoomPanValues, sourceEvent, onPanZoomStart);
			pointerDrag.dragging = true;
			if (!pointerDrag.isTouch) onDraggingChange(true);
		}
		function isPointerMove(sourceEvent) {
			return sourceEvent?.type === "mousemove" || sourceEvent?.type === "touchmove";
		}
		function getPointerPosition$1(sourceEvent, touchId) {
			if (!("touches" in sourceEvent)) return sourceEvent;
			return Array.from(sourceEvent.touches).find((touch) => touch.identifier === touchId) ?? null;
		}
		function createPanZoomStartHandler({ zoomPanValues, paneDragThreshold, onDraggingChange, onPanZoomStart }) {
			return (event) => {
				const sourceEvent = event.sourceEvent;
				if (!sourceEvent || sourceEvent.internal) return;
				const viewport = transformToViewport(event.transform);
				zoomPanValues.mouseButton = "button" in sourceEvent ? sourceEvent.button : 0;
				zoomPanValues.isZoomingOrPanning = true;
				zoomPanValues.prevViewport = viewport;
				zoomPanValues.pointerDrag = null;
				const isTouch = sourceEvent.type === "touchstart";
				if (sourceEvent.type === "mousedown" || isTouch) {
					const touch = isTouch ? sourceEvent.touches[0] : null;
					const { clientX, clientY } = touch ?? sourceEvent;
					zoomPanValues.pointerDrag = {
						isTouch,
						touchId: touch?.identifier ?? null,
						startX: clientX,
						startY: clientY,
						startTransform: event.transform,
						thresholdCrossed: false,
						lastMove: null,
						moveStarted: false,
						dragging: false
					};
					if (paneDragThreshold === 0) startPointerDrag(zoomPanValues, sourceEvent, onDraggingChange, onPanZoomStart);
					return;
				}
				onPanZoomStart?.(sourceEvent, viewport);
			};
		}
		function createPanZoomHandler({ zoomPanValues, d3Selection, paneDragThreshold, onDraggingChange, onTransformChange, onPanZoomStart, onPanZoom }) {
			return (event) => {
				const sourceEvent = event.sourceEvent;
				const pointerDrag = zoomPanValues.pointerDrag;
				if (pointerDrag) {
					const isMove = isPointerMove(sourceEvent) && sourceEvent !== pointerDrag.lastMove;
					if (isMove) pointerDrag.lastMove = sourceEvent;
					if (isMove && !pointerDrag.thresholdCrossed) {
						const position = getPointerPosition$1(sourceEvent, pointerDrag.touchId);
						const isMultiTouch = "touches" in sourceEvent && sourceEvent.touches.length > 1;
						if (!position || isMultiTouch) pointerDrag.thresholdCrossed = true;
						else {
							const dx = position.clientX - pointerDrag.startX;
							const dy = position.clientY - pointerDrag.startY;
							pointerDrag.thresholdCrossed = dx * dx + dy * dy > paneDragThreshold * paneDragThreshold;
						}
					}
					if (!pointerDrag.dragging) {
						if (!isMove) {
							pointerDrag.startTransform = event.transform;
							if (!sourceEvent?.internal) startMove(zoomPanValues, sourceEvent, onPanZoomStart);
						} else if (pointerDrag.thresholdCrossed) startPointerDrag(zoomPanValues, sourceEvent, onDraggingChange, onPanZoomStart);
						else {
							d3Selection.property("__zoom", pointerDrag.startTransform);
							return;
						}
					}
				}
				if (!sourceEvent?.sync) onTransformChange([
					event.transform.x,
					event.transform.y,
					event.transform.k
				]);
				if (onPanZoom && !sourceEvent?.internal && (!pointerDrag || pointerDrag.moveStarted)) onPanZoom?.(event.sourceEvent, transformToViewport(event.transform));
			};
		}
		function createPanZoomEndHandler({ zoomPanValues, panOnDrag, panOnScroll, onDraggingChange, onPanZoomEnd, onPaneContextMenu }) {
			return (event) => {
				if (event.sourceEvent?.internal) return;
				zoomPanValues.isZoomingOrPanning = false;
				const pointerDrag = zoomPanValues.pointerDrag;
				zoomPanValues.pointerDrag = null;
				if (onPaneContextMenu && isRightClickPan(panOnDrag, zoomPanValues.mouseButton ?? 0) && !pointerDrag?.thresholdCrossed && event.sourceEvent) onPaneContextMenu(event.sourceEvent);
				if (pointerDrag && !pointerDrag.moveStarted) return;
				onDraggingChange(false);
				if (onPanZoomEnd) {
					const viewport = transformToViewport(event.transform);
					zoomPanValues.prevViewport = viewport;
					clearTimeout(zoomPanValues.timerId);
					zoomPanValues.timerId = setTimeout(() => {
						onPanZoomEnd?.(event.sourceEvent, viewport);
					}, panOnScroll ? 150 : 0);
				}
			};
		}
		function createFilter({ panActivationKeyPressed, zoomActivationKeyPressed, zoomOnScroll, zoomOnPinch, panOnDrag, panOnScroll, zoomOnDoubleClick, userSelectionActive, noWheelClassName, noPanClassName, lib, connectionInProgress }) {
			return (event) => {
				const zoomScroll = zoomActivationKeyPressed || zoomOnScroll;
				const pinchZoom = zoomOnPinch && event.ctrlKey;
				const isWheelEvent = event.type === "wheel";
				if ((panOnDrag === true || Array.isArray(panOnDrag) && panOnDrag.includes(1)) && isMouseEvent(event) && event.button === 1 && event.type === "mousedown" && (isWrappedWithClass(event, `${lib}-flow__node`) || isWrappedWithClass(event, `${lib}-flow__edge`) || isWrappedWithClass(event, `${lib}-flow__selection`) || isWrappedWithClass(event, `${lib}-flow__nodesselection`))) return true;
				if (!panOnDrag && !zoomScroll && !panOnScroll && !zoomOnDoubleClick && !zoomOnPinch) return false;
				if (userSelectionActive) return false;
				if (connectionInProgress && !isWheelEvent) return false;
				if (isWrappedWithClass(event, noWheelClassName) && isWheelEvent) return false;
				if (isWrappedWithClass(event, noPanClassName) && (!isWheelEvent || panOnScroll && isWheelEvent && !zoomActivationKeyPressed)) return false;
				if (!zoomOnPinch && event.ctrlKey && isWheelEvent) return false;
				if (!zoomOnPinch && isTouchEvent(event) && event.type === "touchstart" && event.touches.length > 1) {
					event.preventDefault();
					return false;
				}
				if (!zoomScroll && !panOnScroll && !pinchZoom && isWheelEvent) return false;
				if (!panOnDrag && (event.type === "mousedown" || event.type === "touchstart")) return false;
				if (Array.isArray(panOnDrag) && isMouseEvent(event) && event.type === "mousedown" && !panOnDrag.includes(event.button)) return false;
				const button = isMouseEvent(event) ? event.button : 0;
				const buttonAllowed = Array.isArray(panOnDrag) && panOnDrag.includes(button) || button <= 1;
				return (!event.ctrlKey || isWheelEvent || panActivationKeyPressed) && buttonAllowed;
			};
		}
		function XYPanZoom({ domNode, minZoom, maxZoom, translateExtent, viewport, onPanZoom, onPanZoomStart, onPanZoomEnd, onDraggingChange }) {
			const zoomPanValues = {
				isZoomingOrPanning: false,
				prevViewport: {
					x: 0,
					y: 0,
					zoom: 0
				},
				mouseButton: 0,
				timerId: void 0,
				panScrollTimeout: void 0,
				isPanScrolling: false,
				pointerDrag: null
			};
			const bbox = domNode.getBoundingClientRect();
			let cachedExtent = [[0, 0], [bbox.width, bbox.height]];
			const extentResizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver((entries) => {
				const entry = entries[0];
				if (entry?.contentRect) cachedExtent = [[0, 0], [entry.contentRect.width, entry.contentRect.height]];
			}) : null;
			extentResizeObserver?.observe(domNode);
			const d3ZoomInstance = zoom().extent(() => cachedExtent).scaleExtent([minZoom, maxZoom]).translateExtent(translateExtent);
			const d3Selection = select(domNode).call(d3ZoomInstance);
			setViewportConstrained({
				x: viewport.x,
				y: viewport.y,
				zoom: clamp(viewport.zoom, minZoom, maxZoom)
			}, [[0, 0], [bbox.width, bbox.height]], translateExtent);
			const d3ZoomHandler = d3Selection.on("wheel.zoom");
			const d3DblClickZoomHandler = d3Selection.on("dblclick.zoom");
			d3ZoomInstance.wheelDelta(wheelDelta);
			async function setTransform(transform, options) {
				if (d3Selection) return new Promise((resolve) => {
					d3ZoomInstance?.interpolate(options?.interpolate === "linear" ? value : zoom$1).transform(getD3Transition(d3Selection, options?.duration, options?.ease, resolve), transform);
				});
				return false;
			}
			function update({ noWheelClassName, noPanClassName, onPaneContextMenu, userSelectionActive, panOnScroll, panOnDrag, panOnScrollMode, panOnScrollSpeed, preventScrolling, zoomOnPinch, zoomOnScroll, zoomOnDoubleClick, panActivationKeyPressed = false, zoomActivationKeyPressed, lib, onTransformChange, connectionInProgress, paneDragThreshold }) {
				if (userSelectionActive && !zoomPanValues.isZoomingOrPanning) d3ZoomInstance.on("zoom", null);
				const isPanOnScroll = panOnScroll && !zoomActivationKeyPressed && !userSelectionActive;
				const dragThreshold = isNumeric(paneDragThreshold) && paneDragThreshold > 0 ? paneDragThreshold : 0;
				d3ZoomInstance.clickDistance(dragThreshold);
				const wheelHandler = isPanOnScroll ? createPanOnScrollHandler({
					zoomPanValues,
					noWheelClassName,
					d3Selection,
					d3Zoom: d3ZoomInstance,
					panOnScrollMode,
					panOnScrollSpeed,
					zoomOnPinch,
					onPanZoomStart,
					onPanZoom,
					onPanZoomEnd
				}) : createZoomOnScrollHandler({
					noWheelClassName,
					preventScrolling,
					d3ZoomHandler
				});
				if (panOnScroll || zoomOnScroll || zoomOnPinch || preventScrolling) d3Selection.on("wheel.zoom", wheelHandler, { passive: false });
				else d3Selection.on("wheel.zoom", null);
				const startHandler = createPanZoomStartHandler({
					zoomPanValues,
					paneDragThreshold: dragThreshold,
					onDraggingChange,
					onPanZoomStart
				});
				d3ZoomInstance.on("start", startHandler);
				const panZoomHandler = createPanZoomHandler({
					zoomPanValues,
					d3Selection,
					paneDragThreshold: dragThreshold,
					onPanZoomStart,
					onPanZoom,
					onDraggingChange,
					onTransformChange
				});
				d3ZoomInstance.on("zoom", panZoomHandler);
				const panZoomEndHandler = createPanZoomEndHandler({
					zoomPanValues,
					panOnDrag,
					panOnScroll,
					onPaneContextMenu,
					onPanZoomEnd,
					onDraggingChange
				});
				d3ZoomInstance.on("end", panZoomEndHandler);
				const filter = createFilter({
					panActivationKeyPressed,
					zoomActivationKeyPressed,
					panOnDrag,
					zoomOnScroll,
					panOnScroll,
					zoomOnDoubleClick,
					zoomOnPinch,
					userSelectionActive,
					noPanClassName,
					noWheelClassName,
					lib,
					connectionInProgress
				});
				d3ZoomInstance.filter(filter);
				if (zoomOnDoubleClick) d3Selection.on("dblclick.zoom", d3DblClickZoomHandler);
				else d3Selection.on("dblclick.zoom", null);
			}
			function destroy() {
				d3ZoomInstance.on("zoom", null);
				extentResizeObserver?.disconnect();
			}
			async function setViewportConstrained(viewport, extent, translateExtent) {
				const nextTransform = viewportToTransform(viewport);
				const contrainedTransform = d3ZoomInstance?.constrain()(nextTransform, extent, translateExtent);
				if (contrainedTransform) await setTransform(contrainedTransform);
				return contrainedTransform;
			}
			async function setViewport(viewport, options) {
				return setTransform(viewportToTransform(viewport), options);
			}
			function syncViewport(viewport) {
				if (d3Selection) {
					const nextTransform = viewportToTransform(viewport);
					const currentTransform = d3Selection.property("__zoom");
					if (currentTransform.k !== viewport.zoom || currentTransform.x !== viewport.x || currentTransform.y !== viewport.y) d3ZoomInstance?.transform(d3Selection, nextTransform, null, { sync: true });
				}
			}
			function getViewport() {
				const transform$1 = d3Selection ? transform(d3Selection.node()) : {
					x: 0,
					y: 0,
					k: 1
				};
				return {
					x: transform$1.x,
					y: transform$1.y,
					zoom: transform$1.k
				};
			}
			async function scaleTo(zoom, options) {
				if (d3Selection) return new Promise((resolve) => {
					d3ZoomInstance?.interpolate(options?.interpolate === "linear" ? value : zoom$1).scaleTo(getD3Transition(d3Selection, options?.duration, options?.ease, resolve), zoom);
				});
				return false;
			}
			async function scaleBy(factor, options) {
				if (d3Selection) return new Promise((resolve) => {
					d3ZoomInstance?.interpolate(options?.interpolate === "linear" ? value : zoom$1).scaleBy(getD3Transition(d3Selection, options?.duration, options?.ease, resolve), factor);
				});
				return false;
			}
			function setScaleExtent(scaleExtent) {
				d3ZoomInstance?.scaleExtent(scaleExtent);
			}
			function setTranslateExtent(translateExtent) {
				d3ZoomInstance?.translateExtent(translateExtent);
			}
			return {
				update,
				destroy,
				setViewport,
				setViewportConstrained,
				getViewport,
				scaleTo,
				scaleBy,
				setScaleExtent,
				setTranslateExtent,
				syncViewport
			};
		}
		/**
		* Used to determine the variant of the resize control
		*
		* @public
		*/
		let ResizeControlVariant = /* @__PURE__ */ function(ResizeControlVariant) {
			ResizeControlVariant["Line"] = "line";
			ResizeControlVariant["Handle"] = "handle";
			return ResizeControlVariant;
		}({});
		/**
		* Get all connecting edges for a given set of nodes
		* @param width - new width of the node
		* @param prevWidth - previous width of the node
		* @param height - new height of the node
		* @param prevHeight - previous height of the node
		* @param affectsX - whether to invert the resize direction for the x axis
		* @param affectsY - whether to invert the resize direction for the y axis
		* @returns array of two numbers representing the direction of the resize for each axis, 0 = no change, 1 = increase, -1 = decrease
		*/
		function getResizeDirection({ width, prevWidth, height, prevHeight, affectsX, affectsY }) {
			const deltaWidth = width - prevWidth;
			const deltaHeight = height - prevHeight;
			const direction = [deltaWidth > 0 ? 1 : deltaWidth < 0 ? -1 : 0, deltaHeight > 0 ? 1 : deltaHeight < 0 ? -1 : 0];
			if (deltaWidth && affectsX) direction[0] = direction[0] * -1;
			if (deltaHeight && affectsY) direction[1] = direction[1] * -1;
			return direction;
		}
		/**
		* Parses the control position that is being dragged to dimensions that are being resized
		* @param controlPosition - position of the control that is being dragged
		* @returns isHorizontal, isVertical, affectsX, affectsY,
		*/
		function getControlDirection(controlPosition) {
			return {
				isHorizontal: controlPosition.includes("right") || controlPosition.includes("left"),
				isVertical: controlPosition.includes("bottom") || controlPosition.includes("top"),
				affectsX: controlPosition.includes("left"),
				affectsY: controlPosition.includes("top")
			};
		}
		function getLowerExtentClamp(lowerExtent, lowerBound) {
			return Math.max(0, lowerBound - lowerExtent);
		}
		function getUpperExtentClamp(upperExtent, upperBound) {
			return Math.max(0, upperExtent - upperBound);
		}
		function getSizeClamp(size, minSize, maxSize) {
			return Math.max(0, minSize - size, size - maxSize);
		}
		function xor(a, b) {
			return a ? !b : b;
		}
		/**
		* Calculates new width & height and x & y of node after resize based on pointer position
		* @description - Buckle up, this is a chunky one... If you want to determine the new dimensions of a node after a resize,
		* you have to account for all possible restrictions: min/max width/height of the node, the maximum extent the node is allowed
		* to move in (in this case: resize into) determined by the parent node, the minimal extent determined by child nodes
		* with expandParent or extent: 'parent' set and oh yeah, these things also have to work with keepAspectRatio!
		* The way this is done is by determining how much each of these restricting actually restricts the resize and then applying the
		* strongest restriction. Because the resize affects x, y and width, height and width, height of a opposing side with keepAspectRatio,
		* the resize amount is always kept in distX & distY amount (the distance in mouse movement)
		* Instead of clamping each value, we first calculate the biggest 'clamp' (for the lack of a better name) and then apply it to all values.
		* To complicate things nodeOrigin has to be taken into account as well. This is done by offsetting the nodes as if their origin is [0, 0],
		* then calculating the restrictions as usual
		* @param startValues - starting values of resize
		* @param controlDirection - dimensions affected by the resize
		* @param pointerPosition - the current pointer position corrected for snapping
		* @param boundaries - minimum and maximum dimensions of the node
		* @param keepAspectRatio - prevent changes of asprect ratio
		* @returns x, y, width and height of the node after resize
		*/
		function getDimensionsAfterResize(startValues, controlDirection, pointerPosition, boundaries, keepAspectRatio, nodeOrigin, extent, childExtent) {
			let { affectsX, affectsY } = controlDirection;
			const { isHorizontal, isVertical } = controlDirection;
			const isDiagonal = isHorizontal && isVertical;
			const { xSnapped, ySnapped } = pointerPosition;
			const { minWidth, maxWidth, minHeight, maxHeight } = boundaries;
			const { x: startX, y: startY, width: startWidth, height: startHeight, aspectRatio } = startValues;
			let distX = Math.floor(isHorizontal ? xSnapped - startValues.pointerX : 0);
			let distY = Math.floor(isVertical ? ySnapped - startValues.pointerY : 0);
			const newWidth = startWidth + (affectsX ? -distX : distX);
			const newHeight = startHeight + (affectsY ? -distY : distY);
			const originOffsetX = -nodeOrigin[0] * startWidth;
			const originOffsetY = -nodeOrigin[1] * startHeight;
			let clampX = getSizeClamp(newWidth, minWidth, maxWidth);
			let clampY = getSizeClamp(newHeight, minHeight, maxHeight);
			if (extent) {
				let xExtentClamp = 0;
				let yExtentClamp = 0;
				if (affectsX && distX < 0) xExtentClamp = getLowerExtentClamp(startX + distX + originOffsetX, extent[0][0]);
				else if (!affectsX && distX > 0) xExtentClamp = getUpperExtentClamp(startX + newWidth + originOffsetX, extent[1][0]);
				if (affectsY && distY < 0) yExtentClamp = getLowerExtentClamp(startY + distY + originOffsetY, extent[0][1]);
				else if (!affectsY && distY > 0) yExtentClamp = getUpperExtentClamp(startY + newHeight + originOffsetY, extent[1][1]);
				clampX = Math.max(clampX, xExtentClamp);
				clampY = Math.max(clampY, yExtentClamp);
			}
			if (childExtent) {
				let xExtentClamp = 0;
				let yExtentClamp = 0;
				if (affectsX && distX > 0) xExtentClamp = getUpperExtentClamp(startX + distX, childExtent[0][0]);
				else if (!affectsX && distX < 0) xExtentClamp = getLowerExtentClamp(startX + newWidth, childExtent[1][0]);
				if (affectsY && distY > 0) yExtentClamp = getUpperExtentClamp(startY + distY, childExtent[0][1]);
				else if (!affectsY && distY < 0) yExtentClamp = getLowerExtentClamp(startY + newHeight, childExtent[1][1]);
				clampX = Math.max(clampX, xExtentClamp);
				clampY = Math.max(clampY, yExtentClamp);
			}
			if (keepAspectRatio) {
				if (isHorizontal) {
					const aspectHeightClamp = getSizeClamp(newWidth / aspectRatio, minHeight, maxHeight) * aspectRatio;
					clampX = Math.max(clampX, aspectHeightClamp);
					if (extent) {
						const aspectExtentClamp = !affectsX && !affectsY || affectsX && !affectsY && isDiagonal ? getUpperExtentClamp(startY + originOffsetY + newWidth / aspectRatio, extent[1][1]) * aspectRatio : getLowerExtentClamp(startY + originOffsetY + (affectsX ? distX : -distX) / aspectRatio, extent[0][1]) * aspectRatio;
						clampX = Math.max(clampX, aspectExtentClamp);
					}
					if (childExtent) {
						const aspectExtentClamp = !affectsX && !affectsY || affectsX && !affectsY && isDiagonal ? getLowerExtentClamp(startY + newWidth / aspectRatio, childExtent[1][1]) * aspectRatio : getUpperExtentClamp(startY + (affectsX ? distX : -distX) / aspectRatio, childExtent[0][1]) * aspectRatio;
						clampX = Math.max(clampX, aspectExtentClamp);
					}
				}
				if (isVertical) {
					const aspectWidthClamp = getSizeClamp(newHeight * aspectRatio, minWidth, maxWidth) / aspectRatio;
					clampY = Math.max(clampY, aspectWidthClamp);
					if (extent) {
						const aspectExtentClamp = !affectsX && !affectsY || affectsY && !affectsX && isDiagonal ? getUpperExtentClamp(startX + newHeight * aspectRatio + originOffsetX, extent[1][0]) / aspectRatio : getLowerExtentClamp(startX + (affectsY ? distY : -distY) * aspectRatio + originOffsetX, extent[0][0]) / aspectRatio;
						clampY = Math.max(clampY, aspectExtentClamp);
					}
					if (childExtent) {
						const aspectExtentClamp = !affectsX && !affectsY || affectsY && !affectsX && isDiagonal ? getLowerExtentClamp(startX + newHeight * aspectRatio, childExtent[1][0]) / aspectRatio : getUpperExtentClamp(startX + (affectsY ? distY : -distY) * aspectRatio, childExtent[0][0]) / aspectRatio;
						clampY = Math.max(clampY, aspectExtentClamp);
					}
				}
			}
			distY = distY + (distY < 0 ? clampY : -clampY);
			distX = distX + (distX < 0 ? clampX : -clampX);
			if (keepAspectRatio) {
				if (isDiagonal) {
					if (newWidth > newHeight * aspectRatio) distY = (xor(affectsX, affectsY) ? -distX : distX) / aspectRatio;
					else distX = (xor(affectsX, affectsY) ? -distY : distY) * aspectRatio;
				} else if (isHorizontal) {
					distY = distX / aspectRatio;
					affectsY = affectsX;
				} else {
					distX = distY * aspectRatio;
					affectsX = affectsY;
				}
			}
			const x = affectsX ? startX + distX : startX;
			const y = affectsY ? startY + distY : startY;
			return {
				width: startWidth + (affectsX ? -distX : distX),
				height: startHeight + (affectsY ? -distY : distY),
				x: nodeOrigin[0] * distX * (!affectsX ? 1 : -1) + x,
				y: nodeOrigin[1] * distY * (!affectsY ? 1 : -1) + y
			};
		}
		const initPrevValues = {
			width: 0,
			height: 0,
			x: 0,
			y: 0
		};
		const initStartValues = {
			...initPrevValues,
			pointerX: 0,
			pointerY: 0,
			aspectRatio: 1
		};
		function nodeToChildExtent(child, parent, parentPosition) {
			const x = parentPosition.x + child.internals.positionAbsolute.x - parent.internals.positionAbsolute.x;
			const y = parentPosition.y + child.internals.positionAbsolute.y - parent.internals.positionAbsolute.y;
			const width = child.measured.width ?? 0;
			const height = child.measured.height ?? 0;
			return [[x, y], [x + width, y + height]];
		}
		function XYResizer({ domNode, nodeId, getStoreItems, onChange, onEnd }) {
			const selection = select(domNode);
			let params = {
				controlDirection: getControlDirection("bottom-right"),
				boundaries: {
					minWidth: 0,
					minHeight: 0,
					maxWidth: Number.MAX_VALUE,
					maxHeight: Number.MAX_VALUE
				},
				resizeDirection: void 0,
				keepAspectRatio: false
			};
			function update({ controlPosition, boundaries, keepAspectRatio, resizeDirection, onResizeStart, onResize, onResizeEnd, shouldResize }) {
				let prevValues = { ...initPrevValues };
				let startValues = { ...initStartValues };
				params = {
					boundaries,
					resizeDirection,
					keepAspectRatio,
					controlDirection: getControlDirection(controlPosition)
				};
				let node = void 0;
				let containerBounds = null;
				let childNodes = [];
				let parentNode = void 0;
				let nodeExtent = void 0;
				let childExtent = void 0;
				const dragHandler = drag().on("start", (event) => {
					const { nodeLookup, transform, snapGrid, snapToGrid, nodeOrigin, paneDomNode } = getStoreItems();
					node = nodeLookup.get(nodeId);
					if (!node) return;
					containerBounds = paneDomNode?.getBoundingClientRect() ?? null;
					const { xSnapped, ySnapped } = getPointerPosition(event.sourceEvent, {
						transform,
						snapGrid,
						snapToGrid,
						containerBounds
					});
					const width = node.measured.width ?? 0;
					const height = node.measured.height ?? 0;
					const origin = node.origin ?? nodeOrigin;
					const parentPosition = node.parentId ? nodeLookup.get(node.parentId)?.internals.positionAbsolute : void 0;
					prevValues = {
						width,
						height,
						x: node.internals.positionAbsolute.x - (parentPosition?.x ?? 0) + origin[0] * width,
						y: node.internals.positionAbsolute.y - (parentPosition?.y ?? 0) + origin[1] * height
					};
					startValues = {
						...prevValues,
						pointerX: xSnapped,
						pointerY: ySnapped,
						aspectRatio: prevValues.width / prevValues.height
					};
					parentNode = void 0;
					nodeExtent = isCoordinateExtent(node.extent) ? node.extent : void 0;
					if (node.parentId && (node.extent === "parent" || node.expandParent)) parentNode = nodeLookup.get(node.parentId);
					if (parentNode && node.extent === "parent") nodeExtent = [[0, 0], [parentNode.measured.width, parentNode.measured.height]];
					childNodes = [];
					childExtent = void 0;
					for (const [childId, child] of nodeLookup) if (child.parentId === nodeId) {
						childNodes.push({
							id: childId,
							position: { ...child.position },
							extent: child.extent
						});
						if (child.extent === "parent" || child.expandParent) {
							const extent = nodeToChildExtent(child, node, prevValues);
							if (childExtent) childExtent = [[Math.min(extent[0][0], childExtent[0][0]), Math.min(extent[0][1], childExtent[0][1])], [Math.max(extent[1][0], childExtent[1][0]), Math.max(extent[1][1], childExtent[1][1])]];
							else childExtent = extent;
						}
					}
					onResizeStart?.(event, { ...prevValues });
				}).on("drag", (event) => {
					const { transform, snapGrid, snapToGrid, nodeOrigin: storeNodeOrigin } = getStoreItems();
					const pointerPosition = getPointerPosition(event.sourceEvent, {
						transform,
						snapGrid,
						snapToGrid,
						containerBounds
					});
					const childChanges = [];
					if (!node) return;
					const { x: prevX, y: prevY, width: prevWidth, height: prevHeight } = prevValues;
					const change = {};
					const nodeOrigin = node.origin ?? storeNodeOrigin;
					const { width, height, x, y } = getDimensionsAfterResize(startValues, params.controlDirection, pointerPosition, params.boundaries, params.keepAspectRatio, nodeOrigin, nodeExtent, childExtent);
					const isWidthChange = width !== prevWidth;
					const isHeightChange = height !== prevHeight;
					const isXPosChange = x !== prevX && isWidthChange;
					const isYPosChange = y !== prevY && isHeightChange;
					if (!isXPosChange && !isYPosChange && !isWidthChange && !isHeightChange) return;
					const lastValid = {
						prevValues: { ...prevValues },
						startX: startValues.x,
						startY: startValues.y,
						childNodes: childNodes.map((child) => ({
							...child,
							position: { ...child.position }
						}))
					};
					if (isXPosChange || isYPosChange || nodeOrigin[0] === 1 || nodeOrigin[1] === 1) {
						change.x = isXPosChange ? x : prevValues.x;
						change.y = isYPosChange ? y : prevValues.y;
						prevValues.x = change.x;
						prevValues.y = change.y;
						if (childNodes.length > 0) {
							const xChange = x - prevX;
							const yChange = y - prevY;
							for (const childNode of childNodes) {
								childNode.position = {
									x: childNode.position.x - xChange + nodeOrigin[0] * (width - prevWidth),
									y: childNode.position.y - yChange + nodeOrigin[1] * (height - prevHeight)
								};
								childChanges.push(childNode);
							}
						}
					}
					if (isWidthChange || isHeightChange) {
						change.width = isWidthChange && (!params.resizeDirection || params.resizeDirection === "horizontal") ? width : prevValues.width;
						change.height = isHeightChange && (!params.resizeDirection || params.resizeDirection === "vertical") ? height : prevValues.height;
						prevValues.width = change.width;
						prevValues.height = change.height;
					}
					if (parentNode && node.expandParent) {
						const xLimit = nodeOrigin[0] * (change.width ?? 0);
						if (change.x && change.x < xLimit) {
							prevValues.x = xLimit;
							startValues.x = startValues.x - (change.x - xLimit);
						}
						const yLimit = nodeOrigin[1] * (change.height ?? 0);
						if (change.y && change.y < yLimit) {
							prevValues.y = yLimit;
							startValues.y = startValues.y - (change.y - yLimit);
						}
					}
					const direction = getResizeDirection({
						width: prevValues.width,
						prevWidth,
						height: prevValues.height,
						prevHeight,
						affectsX: params.controlDirection.affectsX,
						affectsY: params.controlDirection.affectsY
					});
					const nextValues = {
						...prevValues,
						direction
					};
					if (shouldResize?.(event, nextValues) === false) {
						prevValues = lastValid.prevValues;
						startValues.x = lastValid.startX;
						startValues.y = lastValid.startY;
						childNodes.forEach((child, i) => {
							child.position = lastValid.childNodes[i].position;
						});
						return;
					}
					onResize?.(event, nextValues);
					onChange(change, childChanges);
				}).on("end", (event) => {
					onResizeEnd?.(event, { ...prevValues });
					onEnd?.({ ...prevValues });
				});
				selection.call(dragHandler);
			}
			function destroy() {
				selection.on(".drag", null);
			}
			return {
				update,
				destroy
			};
		}
		function applyNodeChanges(nodes, nodeChanges) {
			return applyChanges(nodes, nodeChanges, applyNodeChange);
		}
		function applyEdgeChanges(edges, edgeChanges) {
			return applyChanges(edges, edgeChanges, applyEdgeChange);
		}
		function applyChanges(previousElements, changes, applyChange) {
			const newElements = [];
			const addedElements = changes.getNewElements();
			const addedIds = new Set(addedElements.map((element) => element.id));
			let isPreviousElement;
			for (const elements of [previousElements, addedElements]) {
				isPreviousElement = !isPreviousElement;
				elementsLoop: for (const element of elements) {
					if (!isPreviousElement && !addedIds.has(element.id)) continue;
					const elementChanges = changes.getForElement(element.id);
					if (!elementChanges.length) {
						newElements.push(element);
						addedIds.delete(element.id);
						continue;
					}
					let updatedElement = { ...element };
					for (const change of elementChanges) switch (change.type) {
						case "remove":
							addedIds.delete(element.id);
							continue elementsLoop;
						case "replace":
							updatedElement = { ...change.item };
							continue;
						default: applyChange(updatedElement, change);
					}
					newElements.push(updatedElement);
					addedIds.delete(element.id);
				}
			}
			return newElements;
		}
		function applyNodeChange(node, change) {
			switch (change.type) {
				case "select":
					node.selected = change.selected;
					break;
				case "position":
					if (typeof change.position !== "undefined") node.position = change.position;
					if (typeof change.dragging !== "undefined") node.dragging = change.dragging;
					break;
				case "dimensions":
					if (typeof change.dimensions !== "undefined") {
						node.measured = { ...change.dimensions };
						if (change.setAttributes === true || change.setAttributes === "width") node.width = change.dimensions.width;
						if (change.setAttributes === true || change.setAttributes === "height") node.height = change.dimensions.height;
					}
					if (typeof change.resizing === "boolean") node.resizing = change.resizing;
					break;
				case "update":
					Object.assign(node, change.item);
					break;
				case "data":
					node.data = change.replace ? change.data : {
						...node.data,
						...change.data
					};
					break;
				default: return;
			}
		}
		function applyEdgeChange(edge, change) {
			switch (change.type) {
				case "select":
					edge.selected = change.selected;
					break;
				case "update":
					Object.assign(edge, change.item);
					break;
				case "data":
					edge.data = change.replace ? change.data : {
						...edge.data,
						...change.data
					};
					break;
				default: return;
			}
		}
		function selectionChange(id, selected) {
			return {
				id,
				type: "select",
				selected
			};
		}
		function positionChange(id, position) {
			return {
				id,
				type: "position",
				position
			};
		}
		function dimensionChange(id, dimensions) {
			return {
				id,
				type: "dimensions",
				dimensions
			};
		}
		function removeChange(id) {
			return {
				id,
				type: "remove"
			};
		}
		function addChange(item) {
			return {
				id: item.id,
				item,
				type: "add"
			};
		}
		function replaceChange(item) {
			return {
				id: item.id,
				item,
				type: "replace"
			};
		}
		function _typeof(o) {
			"@babel/helpers - typeof";
			return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
				return typeof o;
			} : function(o) {
				return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
			}, _typeof(o);
		}
		function toPrimitive(t, e) {
			if ("object" != _typeof(t) || !t) return t;
			var r;
			if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
				var i = r.call(t, e || "default");
				if ("object" != _typeof(i)) return i;
				throw new TypeError("@@toPrimitive must return a primitive value.");
			}
			return ("string" === e ? String : Number)(t);
		}
		function toPropertyKey(t) {
			var i = toPrimitive(t, "string");
			return "symbol" == _typeof(i) ? i : i + "";
		}
		function _defineProperty(e, r, t) {
			return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
				value: t,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}) : e[r] = t, e;
		}
		let _Symbol$iterator;
		_Symbol$iterator = Symbol.iterator;
		/**
		* Tracks a batch of changes to be applied to either edges or nodes
		* TODO: include a way to split ephemeral dimension changes to split
		*
		* @example
		* ```ts
		* const changes = new NodeChanges();
		* changes.add({ id: '1', type: 'position', position: { x: 10, y: 20 } });
		* const nextNodes = changes.applyTo(nodes);
		* ```
		*/
		var Changeset = class {
			constructor(applyChanges) {
				this.applyChanges = applyChanges;
				_defineProperty(this, "changeTypes", {});
				_defineProperty(this, "changeMap", /* @__PURE__ */ new Map());
				_defineProperty(this, "addChanges", /* @__PURE__ */ new Map());
			}
			/**
			* Queues a change for an element.
			*
			* @example
			* ```ts
			* changes.add(selectionChange('1', true));
			* changes.add(positionChnage('1', { x: 0, y: 0 }));
			* ```
			*/
			add(change) {
				const newChanges = Array.isArray(change) ? change : [change];
				for (const change of newChanges) {
					this.changeTypes[change.type] = true;
					if (change.type === "add") {
						this.addChanges.set(change.id, change);
						continue;
					}
					const changes = this.changeMap.get(change.id);
					if (changes) changes.push(change);
					else this.changeMap.set(change.id, [change]);
				}
			}
			/**
			* Removes a specific change by object reference
			*
			* @example
			* ```ts
			* const change = { id: '1', type: 'select', selected: true };
			* changes.add(change);
			* changes.remove(change);
			* ```
			*/
			remove(change) {
				if (change.type === "add") {
					if (this.addChanges.get(change.id) === change) this.addChanges.delete(change.id);
					return;
				}
				const changes = this.changeMap.get(change.id);
				if (!changes) return;
				const index = changes.indexOf(change);
				if (index < 0) return;
				if (changes.length === 1) {
					this.changeMap.delete(change.id);
					return;
				}
				changes.splice(index, 1);
			}
			/**
			* Returns all queued changes for an element.
			*
			* @example
			* ```ts
			* const elementChanges = changes.getForElement('1');
			* ```
			*/
			getForElement(elementId) {
				return this.changeMap.get(elementId) || [];
			}
			/**
			* Clears every change for an element.
			*
			* @example
			* ```ts
			* changes.removeForElement('1');
			* ```
			*/
			removeForElement(elementId) {
				this.changeMap.delete(elementId);
				this.addChanges.delete(elementId);
			}
			/**
			* Clears all queued changes.
			*
			* @example
			* ```ts
			* changes.clear();
			* ```
			*/
			clear() {
				this.changeTypes = {};
				this.changeMap.clear();
				this.addChanges.clear();
			}
			/**
			* Returns true if there are no queued changes.
			*
			* @example
			* ```ts
			* if (changes.isEmpty()) return;
			* ```
			*/
			isEmpty() {
				return this.changeMap.size === 0 && this.addChanges.size === 0;
			}
			/**
			* Iterates over all queued changes.
			*
			* @example
			* ```ts
			* for (const change of changes) {
			*   console.log(change.type, change.id);
			* }
			* ```
			*/
			*[_Symbol$iterator]() {
				yield* this.addChanges.values();
				for (const changes of this.changeMap.values()) yield* changes;
			}
			/**
			* Returns all elements that are added by this changeset.
			*
			* @example
			* ```ts
			* const newElements = changes.getNewElements();
			* ```
			*/
			getNewElements() {
				const newElements = [];
				for (const change of this.addChanges.values()) newElements.push(change.item);
				return newElements;
			}
			/**
			* Returns all queued changes as a flat array.
			*
			* @example
			* ```ts
			* const list = changes.toArray();
			* ```
			*/
			toArray() {
				const array = [];
				for (const change of this.addChanges.values()) array.push(change);
				for (const changes of this.changeMap.values()) for (const change of changes) array.push(change);
				return array;
			}
			/**
			* Returns all changes of a given type (e.g. `'position'`, `'select'`).
			*
			* @example
			* ```ts
			* const positionChanges = changes.getByType('position');
			* ```
			*/
			getByType(changeType) {
				if (this.changeTypes[changeType]) {
					if (changeType === "add") return Array.from(this.addChanges.values());
					const changesOfType = [];
					for (const changes of this.changeMap.values()) for (const change of changes) if (change.type === changeType) changesOfType.push(change);
					return changesOfType;
				}
				return [];
			}
			/**
			* Applies the queued changes to an elements array and returns the result.
			*
			* @example
			* ```ts
			* const nextElements = changes.applyTo(elements);
			* ```
			*/
			applyTo(elements) {
				return this.applyChanges(elements, this);
			}
		};
		/**
		* Defines a batch of changes to be applied to nodes
		*
		* @example
		* ```ts
		* const changes = new NodeChanges();
		* changes.add({ id: '1', type: 'position', position: { x: 10, y: 20 } });
		* const nextNodes = changes.applyTo(nodes);
		* ```
		*/
		var NodeChangeset = class extends Changeset {
			constructor(changes) {
				super(applyNodeChanges);
				if (changes) this.add(changes);
			}
			/**
			* Returns all queued changes for a node.
			*
			* @example
			* ```ts
			* const nodeChanges = changes.getForNode('1');
			* ```
			*/
			getForNode(nodeId) {
				return this.getForElement(nodeId);
			}
			/**
			* Clears every change for a node.
			*
			* @example
			* ```ts
			* changes.removeForNode('1');
			* ```
			*/
			removeForNode(nodeId) {
				this.removeForElement(nodeId);
			}
			/**
			* Returns all nodes that are added by this changeset.
			*
			* @example
			* ```ts
			* const newNodes = changes.getNewNodes();
			* ```
			*/
			getNewNodes() {
				return this.getNewElements();
			}
		};
		/**
		* Defines a batch of changes to be applied to the edges
		*
		* @example
		* ```ts
		* const changes = new EdgeChanges();
		* changes.add({ id: 'e1', type: 'select', selected: true });
		* const nextEdges = changes.applyTo(edges);
		* ```
		*/
		var EdgeChangeset = class extends Changeset {
			constructor(changes) {
				super(applyEdgeChanges);
				if (changes) this.add(changes);
			}
			/**
			* Returns all queued changes for an edge.
			*
			* @example
			* ```ts
			* const edgeChanges = changes.getForEdge('e1');
			* ```
			*/
			getForEdge(edgeId) {
				return this.getForElement(edgeId);
			}
			/**
			* Clears every change for an edge.
			*
			* @example
			* ```ts
			* changes.removeForEdge('e1');
			* ```
			*/
			removeForEdge(edgeId) {
				this.removeForElement(edgeId);
			}
			/**
			* Returns all edges that are added by this changeset.
			*
			* @example
			* ```ts
			* const newEdges = changes.getNewEdges();
			* ```
			*/
			getNewEdges() {
				return this.getNewElements();
			}
		};
		function getSelectionChanges(items, selectedIds = /* @__PURE__ */ new Set()) {
			const changes = [];
			for (const [, item] of items) {
				const willBeSelected = selectedIds.has(item.id);
				if (!(item.selected === void 0 && !willBeSelected) && item.selected !== willBeSelected) changes.push(selectionChange(item.id, willBeSelected));
			}
			return changes;
		}
		//#endregion
		//#region ../../node_modules/.pnpm/zustand@5.1.0_@types+react@19.3.4_react@19.3.1/node_modules/zustand/esm/vanilla.mjs
		const createStoreImpl = (createState) => {
			let state;
			const listeners = /* @__PURE__ */ new Set();
			const setState = (partial, replace) => {
				const nextState = typeof partial === "function" ? partial(state) : partial;
				if (!Object.is(nextState, state)) {
					const previousState = state;
					state = (replace != null ? replace : typeof nextState !== "object" || nextState === null) ? nextState : Object.assign({}, state, nextState);
					listeners.forEach((listener) => listener(state, previousState));
				}
			};
			const getState = () => state;
			const getInitialState = () => initialState;
			const subscribe = (listener) => {
				listeners.add(listener);
				return () => listeners.delete(listener);
			};
			const api = {
				setState,
				getState,
				getInitialState,
				subscribe
			};
			const initialState = state = createState(setState, getState, api);
			return api;
		};
		const createStore = ((createState) => createState ? createStoreImpl(createState) : createStoreImpl);
		//#endregion
		//#region ../../node_modules/.pnpm/zustand@5.1.0_@types+react@19.3.4_react@19.3.1/node_modules/zustand/esm/react.mjs
		const identity = (arg) => arg;
		function useStore(api, selector = identity) {
			const slice = react.default.useSyncExternalStore(api.subscribe, react.default.useCallback(() => selector(api.getState()), [api, selector]), () => selector(api.getInitialState()));
			react.default.useDebugValue(slice);
			return slice;
		}
		//#endregion
		//#region ../../node_modules/.pnpm/zustand@5.1.0_@types+react@19.3.4_react@19.3.1/node_modules/zustand/esm/vanilla/shallow.mjs
		const isIterable = (obj) => Symbol.iterator in obj;
		const hasIterableEntries = (value) => "entries" in value;
		const compareEntries = (valueA, valueB) => {
			const mapA = valueA instanceof Map ? valueA : new Map(valueA.entries());
			const mapB = valueB instanceof Map ? valueB : new Map(valueB.entries());
			if (mapA.size !== mapB.size) return false;
			for (const [key, value] of mapA) if (!mapB.has(key) || !Object.is(value, mapB.get(key))) return false;
			return true;
		};
		const compareIterables = (valueA, valueB) => {
			const iteratorA = valueA[Symbol.iterator]();
			const iteratorB = valueB[Symbol.iterator]();
			let nextA = iteratorA.next();
			let nextB = iteratorB.next();
			while (!nextA.done && !nextB.done) {
				if (!Object.is(nextA.value, nextB.value)) return false;
				nextA = iteratorA.next();
				nextB = iteratorB.next();
			}
			return !!nextA.done && !!nextB.done;
		};
		function shallow(valueA, valueB) {
			if (Object.is(valueA, valueB)) return true;
			if (typeof valueA !== "object" || valueA === null || typeof valueB !== "object" || valueB === null) return false;
			if (Object.getPrototypeOf(valueA) !== Object.getPrototypeOf(valueB)) return false;
			if (isIterable(valueA) && isIterable(valueB)) {
				if (hasIterableEntries(valueA) && hasIterableEntries(valueB)) return compareEntries(valueA, valueB);
				return compareIterables(valueA, valueB);
			}
			return compareEntries({ entries: () => Object.entries(valueA) }, { entries: () => Object.entries(valueB) });
		}
		//#endregion
		//#region ../../node_modules/.pnpm/@xyflow+react@13.1.0_@types+react-dom@19.3.0_@types+react@19.3.4__@types+react@19.3.4_r_f5bbd850125059355752798ebf97eaec/node_modules/@xyflow/react/dist/index.js
		const kt = (0, react.createContext)(null);
		const At = kt.Provider;
		function jt(e, t) {
			if (Object.is(e, t)) return !0;
			if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
			if (e instanceof Map && t instanceof Map) {
				if (e.size !== t.size) return !1;
				for (let [n, r] of e) if (!t.has(n) || !Object.is(r, t.get(n))) return !1;
				return !0;
			}
			if (e instanceof Set && t instanceof Set) {
				if (e.size !== t.size) return !1;
				for (let n of e) if (!t.has(n)) return !1;
				return !0;
			}
			let n = Object.keys(e);
			if (n.length !== Object.keys(t).length) return !1;
			for (let r of n) if (!Object.prototype.hasOwnProperty.call(t, r) || !Object.is(e[r], t[r])) return !1;
			return !0;
		}
		function Mt(t) {
			let n = (0, import_dist.c)(2), r = (0, react.useRef)(void 0), i;
			return n[0] === t ? i = n[1] : (i = (e) => {
				let n = t(e);
				return jt(r.current, n) ? r.current : r.current = n;
			}, n[0] = t, n[1] = i), i;
		}
		const Nt = (e) => e;
		const Pt = errorMessages.error001(`react`);
		function Q(e) {
			let t = e === void 0 ? Nt : e, { optionsStore: n } = $();
			return useStore(n, t);
		}
		function $() {
			let e = (0, react.useContext)(kt);
			if (e === null) throw Error(Pt);
			return e;
		}
		function Ft(e) {
			let t = e === void 0 ? Nt : e;
			return useStore($().viewportStore, t);
		}
		function It(e) {
			let t = e === void 0 ? Nt : e;
			return useStore($().connectionStore, t);
		}
		function Lt(e) {
			let t = e === void 0 ? Nt : e;
			return useStore($().nodesStore, t);
		}
		function Rt(e) {
			let t = e === void 0 ? Nt : e;
			return useStore($().edgesStore, t);
		}
		function zt(e) {
			let t = e === void 0 ? Nt : e;
			return useStore($().selectionStore, t);
		}
		function Bt(t, n) {
			let r = (0, import_dist.c)(3), i = (0, react.useRef)(), a;
			return r[0] !== n || r[1] !== t ? (a = (e) => {
				let r = t(e);
				return i.current !== void 0 && n(i.current, r) ? i.current : (i.current = r, r);
			}, r[0] = n, r[1] = t, r[2] = a) : a = r[2], a;
		}
		const Vt = { display: `none` };
		const Ht = {
			position: `absolute`,
			width: 1,
			height: 1,
			margin: -1,
			border: 0,
			padding: 0,
			overflow: `hidden`,
			clip: `rect(0px, 0px, 0px, 0px)`,
			clipPath: `inset(100%)`
		};
		const Ut = `react-flow__node-desc`;
		const Wt = `react-flow__edge-desc`;
		function Gt(t) {
			let n = (0, import_dist.c)(3), { rfId: r } = t, i = Q(Kt), a = `react-flow__aria-live-${r}`, o;
			return n[0] !== i || n[1] !== a ? (o = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				id: a,
				"aria-live": `assertive`,
				"aria-atomic": `true`,
				style: Ht,
				children: i
			}), n[0] = i, n[1] = a, n[2] = o) : o = n[2], o;
		}
		function Kt(e) {
			return e.ariaLiveMessage;
		}
		function qt(t) {
			let n = (0, import_dist.c)(13), { rfId: r, disableKeyboardA11y: i } = t, a = Q(Jt), o = `${Ut}-${r}`, s = i ? a[`node.a11yDescription.keyboardDisabled`] : a[`node.a11yDescription.default`], c;
			n[0] !== o || n[1] !== s ? (c = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				id: o,
				style: Vt,
				children: s
			}), n[0] = o, n[1] = s, n[2] = c) : c = n[2];
			let l = `${Wt}-${r}`, u = a[`edge.a11yDescription.default`], d;
			n[3] !== l || n[4] !== u ? (d = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				id: l,
				style: Vt,
				children: u
			}), n[3] = l, n[4] = u, n[5] = d) : d = n[5];
			let f;
			n[6] !== i || n[7] !== r ? (f = !i && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Gt, { rfId: r }), n[6] = i, n[7] = r, n[8] = f) : f = n[8];
			let p;
			return n[9] !== c || n[10] !== d || n[11] !== f ? (p = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				c,
				d,
				f
			] }), n[9] = c, n[10] = d, n[11] = f, n[12] = p) : p = n[12], p;
		}
		function Jt(e) {
			return e.ariaLabelConfig;
		}
		const Yt = (0, react.forwardRef)((n, r) => {
			let i = (0, import_dist.c)(15), a, o, s, c, l;
			i[0] === n ? (a = i[1], o = i[2], s = i[3], c = i[4], l = i[5]) : ({position: l, children: a, className: o, style: c, ...s} = n, i[0] = n, i[1] = a, i[2] = o, i[3] = s, i[4] = c, i[5] = l);
			let u = l === void 0 ? `top-left` : l, d;
			if (i[6] !== o || i[7] !== u) {
				let e = `${u}`.split(`-`);
				d = cc([
					`react-flow__panel`,
					o,
					...e
				]), i[6] = o, i[7] = u, i[8] = d;
			} else d = i[8];
			let f;
			return i[9] !== a || i[10] !== r || i[11] !== s || i[12] !== c || i[13] !== d ? (f = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				className: d,
				style: c,
				ref: r,
				...s,
				children: a
			}), i[9] = a, i[10] = r, i[11] = s, i[12] = c, i[13] = d, i[14] = f) : f = i[14], f;
		});
		Yt.displayName = `Panel`;
		const Xt = `https://reactflow.dev?utm_source=attribution`;
		function Zt(t) {
			let n = (0, import_dist.c)(4), { proOptions: r, position: i } = t, a = i === void 0 ? `bottom-right` : i, o;
			if (n[0] === Symbol.for(`react.memo_cache_sentinel`) ? (o = [], n[0] = o) : o = n[0], (0, react.useEffect)(Qt, o), r?.hideAttribution) return null;
			let s;
			n[1] === Symbol.for(`react.memo_cache_sentinel`) ? (s = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`a`, {
				href: Xt,
				target: `_blank`,
				rel: `noopener noreferrer`,
				"aria-label": `React Flow attribution`,
				children: `React Flow`
			}), n[1] = s) : s = n[1];
			let c;
			return n[2] === a ? c = n[3] : (c = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Yt, {
				position: a,
				className: `react-flow__attribution`,
				"data-message": `Please only hide this attribution when you are subscribed to React Flow Pro: ${Xt}`,
				children: s
			}), n[2] = a, n[3] = c), c;
		}
		function Qt() {}
		const $t = (e) => {
			let t = [];
			for (let [, n] of e.nodeLookup) n.selected && t.push(n.internals.userNode);
			return t;
		};
		const en = (e) => {
			let t = [];
			for (let [, n] of e.edgeLookup) n.selected && t.push(n);
			return t;
		};
		const tn = (e) => e.id;
		function nn(e, t) {
			return shallow(e.map(tn), t.map(tn));
		}
		function rn(t) {
			let n = (0, import_dist.c)(12), { onSelectionChange: r } = t, { optionsStore: i, nodesStore: a, edgesStore: o } = $(), s = Lt(Bt($t, nn)), c = Rt(Bt(en, nn)), l;
			n[0] !== o || n[1] !== a || n[2] !== r || n[3] !== i ? (l = () => {
				let e = {
					nodes: $t(a.getState()),
					edges: en(o.getState())
				};
				r?.(e), i.getState().onSelectionChangeHandlers.forEach((t) => t(e));
			}, n[0] = o, n[1] = a, n[2] = r, n[3] = i, n[4] = l) : l = n[4];
			let u;
			return n[5] !== o || n[6] !== a || n[7] !== r || n[8] !== i || n[9] !== c || n[10] !== s ? (u = [
				s,
				c,
				r,
				i,
				a,
				o
			], n[5] = o, n[6] = a, n[7] = r, n[8] = i, n[9] = c, n[10] = s, n[11] = u) : u = n[11], (0, react.useEffect)(l, u), null;
		}
		const an = (e) => e.onSelectionChangeHandlers.length > 0;
		function on(t) {
			let n = (0, import_dist.c)(2), { onSelectionChange: r } = t, i = Q(an);
			if (r || i) {
				let e;
				return n[0] === r ? e = n[1] : (e = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(rn, { onSelectionChange: r }), n[0] = r, n[1] = e), e;
			}
			return null;
		}
		const sn = [0, 0];
		const cn = {
			x: 0,
			y: 0,
			zoom: 1
		};
		const ln = [.../* @__PURE__ */ `nodes.edges.defaultNodes.defaultEdges.onConnect.onConnectStart.onConnectEnd.onClickConnectStart.onClickConnectEnd.nodesDraggable.autoPanOnNodeFocus.nodesConnectable.nodesFocusable.edgesFocusable.edgesReconnectable.elevateNodesOnSelect.elevateEdgesOnSelect.minZoom.maxZoom.nodeExtent.onNodesChange.onEdgesChange.elementsSelectable.connectionMode.snapGrid.snapToGrid.translateExtent.connectOnClick.defaultEdgeOptions.fitView.fitViewOptions.onNodesDelete.onEdgesDelete.onDelete.onNodeDrag.onNodeDragStart.onNodeDragStop.onSelectionDrag.onSelectionDragStart.onSelectionDragStop.onMoveStart.onMove.onMoveEnd.noPanClassName.nodeOrigin.autoPanOnConnect.autoPanOnNodeDrag.onError.connectionRadius.isValidConnection.selectNodesOnDrag.nodeDragThreshold.connectionDragThreshold.onBeforeDelete.debug.autoPanSpeed.ariaLabelConfig.zIndexMode`.split(`.`), `rfId`];
		const un = {
			translateExtent: infiniteExtent,
			nodeOrigin: sn,
			minZoom: .5,
			maxZoom: 2,
			elementsSelectable: !0,
			noPanClassName: `nopan`,
			rfId: `1`
		};
		function dn(e) {
			let { optionsStore: t } = $(), n = (0, react.useRef)(un);
			return (0, react.useEffect)(() => {
				let { setDefaultNodesAndEdges: r, reset: i } = t.getState();
				return r(e.defaultNodes, e.defaultEdges), () => {
					n.current = un, i();
				};
			}, []), (0, react.useEffect)(() => {
				let { setNodes: r, setEdges: i, setMinZoom: a, setMaxZoom: o, setTranslateExtent: s, setNodeExtent: c } = t.getState();
				for (let l of ln) {
					let u = e[l];
					u !== n.current[l] && e[l] !== void 0 && (l === `nodes` ? r(u) : l === `edges` ? i(u) : l === `minZoom` ? a(u) : l === `maxZoom` ? o(u) : l === `translateExtent` ? s(u) : l === `nodeExtent` ? c(u) : l === `ariaLabelConfig` ? t.setState({ ariaLabelConfig: mergeAriaLabelConfig(u) }) : l === `fitView` ? t.setState({ fitViewQueued: u }) : l === `fitViewOptions` ? t.setState({ fitViewOptions: u }) : t.setState({ [l]: u }));
				}
				n.current = e;
			}, ln.map((t) => e[t])), null;
		}
		const fn = typeof document < `u` ? document : null;
		const pn = {
			capture: !0,
			passive: !0
		};
		function mn(t, n) {
			let r = (0, import_dist.c)(15), i = t === void 0 ? null : t, a;
			r[0] === n ? a = r[1] : (a = n === void 0 ? {
				target: fn,
				actInsideInputWithModifier: !0
			} : n, r[0] = n, r[1] = a);
			let o = a, [s, c] = (0, react.useState)(!1), l = (0, react.useRef)(!1), u;
			r[2] === Symbol.for(`react.memo_cache_sentinel`) ? (u = /* @__PURE__ */ new Set([]), r[2] = u) : u = r[2];
			let d = (0, react.useRef)(u), f;
			r[3] === Symbol.for(`react.memo_cache_sentinel`) ? (f = /* @__PURE__ */ new Map(), r[3] = f) : f = r[3];
			let p = (0, react.useRef)(f), m;
			r[4] === i ? m = r[5] : (m = hn(i), r[4] = i, r[5] = m);
			let [h, g] = m, _;
			r[6] === i ? _ = r[7] : (_ = Array.isArray(i) ? JSON.stringify(i) : i, r[6] = i, r[7] = _);
			let v = _, y;
			r[8] !== i || r[9] !== h || r[10] !== g || r[11] !== o ? (y = () => {
				let e = o?.target ?? fn, t = o?.actInsideInputWithModifier ?? !0;
				if (i !== null) {
					let n = (e) => {
						releaseStaleModifierKeys(d.current, e) && !gn(h, d.current, !1) && (0, react_dom.flushSync)(() => c(!1));
					}, r = (e) => {
						if (n(e), l.current = e.ctrlKey || e.metaKey || e.shiftKey || e.altKey, (!l.current || l.current && !t) && isInputDOMNode(e)) return !1;
						let r = _n(e.code, g), i = !e.repeat && p.current.has(e.code);
						if (pressKey(d.current, p.current, e.code, e[r]), gn(h, d.current, !1)) {
							let t = e.composedPath?.()?.[0] || e.target, n = t?.nodeName === `BUTTON` || t?.nodeName === `A`;
							o.preventDefault !== !1 && (l.current || !n) && e.preventDefault(), i && (0, react_dom.flushSync)(() => c(!1)), c(!0);
						}
					}, i = (e) => {
						let t = _n(e.code, g), n = releaseKey(p.current, e.code, e[t]);
						gn(h, d.current, !0, n) || e.key === `Meta` ? (d.current.forEach((t) => {
							(n.includes(t) || !isModifierKey(t) || isReleasedModifierKey(t, e)) && d.current.delete(t);
						}), c(gn(h, d.current, !1))) : n.forEach((e) => d.current.delete(e)), l.current = !1;
					}, a = () => {
						d.current.clear(), p.current.clear(), c(!1);
					}, s = (e) => {
						d.current.size > 0 && hasReliableModifierState(e) && n(e);
					};
					return e?.addEventListener(`keydown`, r), e?.addEventListener(`keyup`, i), window.addEventListener(`blur`, a), window.addEventListener(`contextmenu`, a), window.addEventListener(`pointerdown`, s, pn), window.addEventListener(`wheel`, s, pn), () => {
						e?.removeEventListener(`keydown`, r), e?.removeEventListener(`keyup`, i), window.removeEventListener(`blur`, a), window.removeEventListener(`contextmenu`, a), window.removeEventListener(`pointerdown`, s, pn), window.removeEventListener(`wheel`, s, pn);
					};
				}
			}, r[8] = i, r[9] = h, r[10] = g, r[11] = o, r[12] = y) : y = r[12];
			let b;
			return r[13] === v ? b = r[14] : (b = [v, c], r[13] = v, r[14] = b), (0, react.useEffect)(y, b), s;
		}
		function hn(e) {
			if (e !== null) {
				let t = (Array.isArray(e) ? e : [e]).filter((e) => typeof e == `string`).map(parseKeyCombination);
				return [t, t.reduce((e, t) => e.concat(...t), [])];
			}
			return [[], []];
		}
		function gn(e, t, n, r = []) {
			return e.filter((e) => n ? e.some((e) => r.includes(e)) : e.length === t.size).some((e) => e.every((e) => t.has(e)));
		}
		function _n(e, t) {
			return t.includes(e) ? `code` : `key`;
		}
		const vn = () => {
			let t = (0, import_dist.c)(29), { optionsStore: n, viewportStore: r } = $(), i, a, o;
			t[0] === n ? (i = t[1], a = t[2], o = t[3]) : (i = async (e) => {
				let { panZoom: t } = n.getState();
				return t ? t.scaleBy(1.2, e) : !1;
			}, a = async (e) => {
				let { panZoom: t } = n.getState();
				return t ? t.scaleBy(.8333333333333334, e) : !1;
			}, o = async (e, t) => {
				let { panZoom: r } = n.getState();
				return r ? r.scaleTo(e, t) : !1;
			}, t[0] = n, t[1] = i, t[2] = a, t[3] = o);
			let s;
			t[4] === r ? s = t[5] : (s = () => r.getState().transform[2], t[4] = r, t[5] = s);
			let c;
			t[6] !== n || t[7] !== r ? (c = async (e, t) => {
				let { transform: i } = r.getState(), [a, o, s] = i, { panZoom: c } = n.getState();
				return c ? c.setViewport({
					x: e.x ?? a,
					y: e.y ?? o,
					zoom: e.zoom ?? s
				}, t) : !1;
			}, t[6] = n, t[7] = r, t[8] = c) : c = t[8];
			let l;
			t[9] === r ? l = t[10] : (l = () => {
				let [e, t, n] = r.getState().transform;
				return {
					x: e,
					y: t,
					zoom: n
				};
			}, t[9] = r, t[10] = l);
			let u;
			t[11] === n ? u = t[12] : (u = async (e, t, r) => n.getState().setCenter(e, t, r), t[11] = n, t[12] = u);
			let d, f, p;
			t[13] !== n || t[14] !== r ? (d = async (e, t) => {
				let { width: i, height: a } = r.getState(), { minZoom: o, maxZoom: s, panZoom: c } = n.getState(), l = getViewportForBounds(e, i, a, o, s, t?.padding ?? "5%");
				return c ? c.setViewport(l, t) : !1;
			}, f = (e, t) => {
				let i = t === void 0 ? {} : t, { transform: a } = r.getState(), { snapGrid: o, snapToGrid: s, domNode: c } = n.getState();
				if (!c) return e;
				let { x: l, y: u } = c.getBoundingClientRect(), d = {
					x: e.x - l,
					y: e.y - u
				}, f = i.snapGrid ?? o, p = i.snapToGrid ?? s;
				return pointToRendererPoint(d, a, p, f);
			}, p = (e) => {
				let { transform: t } = r.getState(), { domNode: i } = n.getState();
				if (!i) return e;
				let { x: a, y: o } = i.getBoundingClientRect(), s = rendererPointToPoint(e, t);
				return {
					x: s.x + a,
					y: s.y + o
				};
			}, t[13] = n, t[14] = r, t[15] = d, t[16] = f, t[17] = p) : (d = t[15], f = t[16], p = t[17]);
			let m;
			return t[18] !== i || t[19] !== a || t[20] !== o || t[21] !== s || t[22] !== c || t[23] !== l || t[24] !== u || t[25] !== d || t[26] !== f || t[27] !== p ? (m = {
				zoomIn: i,
				zoomOut: a,
				zoomTo: o,
				getZoom: s,
				setViewport: c,
				getViewport: l,
				setCenter: u,
				fitBounds: d,
				screenToFlowPosition: f,
				flowToScreenPosition: p
			}, t[18] = i, t[19] = a, t[20] = o, t[21] = s, t[22] = c, t[23] = l, t[24] = u, t[25] = d, t[26] = f, t[27] = p, t[28] = m) : m = t[28], m;
		};
		function yn({ items: e = [], lookup: t }) {
			let n = [], r = new Map(e.map((e) => [e.id, e]));
			for (let [, r] of e.entries()) {
				let e = t.get(r.id), i = e?.internals?.userNode ?? e;
				i !== void 0 && i !== r && n.push(replaceChange({ ...r })), i === void 0 && n.push(addChange({ ...r }));
			}
			for (let [e] of t) r.get(e) === void 0 && n.push(removeChange(e));
			return n;
		}
		const bn = createDevWarn(`React Flow`, `https://reactflow.dev/`);
		function xn(e, t, n = {}) {
			return addEdge(e, t, {
				...n,
				onError: n.onError ?? bn
			});
		}
		const Cn = (e) => isNodeBase(e);
		const wn = (e) => isEdgeBase(e);
		function Tn(e) {
			return (0, react.forwardRef)(e);
		}
		const En = typeof window < `u` ? react.useLayoutEffect : react.useEffect;
		function Dn(t) {
			let n = (0, import_dist.c)(7), r;
			n[0] === Symbol.for(`react.memo_cache_sentinel`) ? (r = BigInt(0), n[0] = r) : r = n[0];
			let [i, a] = (0, react.useState)(r), o;
			n[1] === Symbol.for(`react.memo_cache_sentinel`) ? (o = () => kn(() => a(On)), n[1] = o) : o = n[1];
			let [s] = (0, react.useState)(o), c;
			n[2] !== s || n[3] !== t ? (c = () => {
				let e = s.get();
				e.length && (t(e), s.reset());
			}, n[2] = s, n[3] = t, n[4] = c) : c = n[4];
			let l;
			return n[5] === i ? l = n[6] : (l = [i], n[5] = i, n[6] = l), En(c, l), s;
		}
		function On(e) {
			return e + BigInt(1);
		}
		function kn(e) {
			let t = [];
			return {
				get: () => t,
				reset: () => {
					t = [];
				},
				push: (n) => {
					t.push(n), e();
				}
			};
		}
		const An = (0, react.createContext)(null);
		function jn(t) {
			let n = (0, import_dist.c)(12), { children: r } = t, { optionsStore: i, nodesStore: a, edgesStore: o } = $(), c;
			n[0] !== a || n[1] !== i ? (c = (e) => {
				let { nodes: t, nodeLookup: n } = a.getState(), r = t === void 0 ? [] : t, { onNodesChange: o, fitViewQueued: s, onNodesChangeMiddlewareMap: c, setNodes: l, hasDefaultNodes: u } = i.getState(), f = r;
				for (let t of e) f = typeof t == `function` ? t(f) : t;
				let p = yn({
					items: f,
					lookup: n
				});
				for (let e of c.values()) p = e(p);
				u && l(f), p.length > 0 ? o?.(new NodeChangeset(p)) : s && window.requestAnimationFrame(() => {
					let { fitViewQueued: e, setNodes: t } = i.getState(), { nodes: n } = a.getState();
					e && t(n);
				});
			}, n[0] = a, n[1] = i, n[2] = c) : c = n[2];
			let l = Dn(c), u;
			n[3] !== o || n[4] !== i ? (u = (e) => {
				let { edges: t, edgeLookup: n } = o.getState(), r = t === void 0 ? [] : t, { setEdges: a, hasDefaultEdges: c, onEdgesChange: l } = i.getState(), u = r;
				for (let t of e) u = typeof t == `function` ? t(u) : t;
				if (c) a(u);
				else if (l) {
					let e = yn({
						items: u,
						lookup: n
					});
					l?.(new EdgeChangeset(e));
				}
			}, n[3] = o, n[4] = i, n[5] = u) : u = n[5];
			let f = Dn(u), p;
			n[6] !== f || n[7] !== l ? (p = {
				nodeQueue: l,
				edgeQueue: f
			}, n[6] = f, n[7] = l, n[8] = p) : p = n[8];
			let m = p, h;
			return n[9] !== r || n[10] !== m ? (h = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(An.Provider, {
				value: m,
				children: r
			}), n[9] = r, n[10] = m, n[11] = h) : h = n[11], h;
		}
		function Mn() {
			let e = (0, react.useContext)(An);
			if (!e) throw Error(`useBatchContext must be used within a BatchProvider`);
			return e;
		}
		const Nn = (e) => !!e.panZoom;
		function Pn() {
			let t = (0, import_dist.c)(79), n = vn(), { optionsStore: r, viewportStore: i, nodesStore: a, edgesStore: o } = $(), s = Mn(), c = Q(Nn), l;
			t[0] === a ? l = t[1] : (l = (e) => a.getState().nodeLookup.get(e), t[0] = a, t[1] = l);
			let u = l, d;
			t[2] === s ? d = t[3] : (d = (e) => {
				s.nodeQueue.push(e);
			}, t[2] = s, t[3] = d);
			let f = d, p;
			t[4] === s ? p = t[5] : (p = (e) => {
				s.edgeQueue.push(e);
			}, t[4] = s, t[5] = p);
			let m = p, h;
			t[6] !== a || t[7] !== r ? (h = (e) => {
				let { nodeLookup: t } = a.getState(), { nodeOrigin: n } = r.getState(), i = Cn(e) ? e : t.get(e.id), o = i.parentId ? evaluateAbsolutePosition(i.position, i.measured, i.parentId, t, n) : i.position, s = {
					...i,
					position: o,
					width: i.measured?.width ?? i.width,
					height: i.measured?.height ?? i.height
				};
				return nodeToRect(s, i.parentId ? void 0 : n);
			}, t[6] = a, t[7] = r, t[8] = h) : h = t[8];
			let g = h, _;
			t[9] === f ? _ = t[10] : (_ = (e, t, n) => {
				let r = n === void 0 ? { replace: !1 } : n;
				f((n) => n.map((n) => {
					if (n.id === e) {
						let e = typeof t == `function` ? t(n) : t;
						return r.replace && Cn(e) ? e : {
							...n,
							...e
						};
					}
					return n;
				}));
			}, t[9] = f, t[10] = _);
			let v = _, y;
			t[11] === m ? y = t[12] : (y = (e, t, n) => {
				let r = n === void 0 ? { replace: !1 } : n;
				m((n) => n.map((n) => {
					if (n.id === e) {
						let e = typeof t == `function` ? t(n) : t;
						return r.replace && wn(e) ? e : {
							...n,
							...e
						};
					}
					return n;
				}));
			}, t[11] = m, t[12] = y);
			let b = y, x;
			t[13] === a ? x = t[14] : (x = () => a.getState().nodes.map(Vn), t[13] = a, t[14] = x);
			let S;
			t[15] === u ? S = t[16] : (S = (e) => u(e)?.internals.userNode, t[15] = u, t[16] = S);
			let C, w;
			t[17] === o ? (C = t[18], w = t[19]) : (C = () => {
				let { edges: e } = o.getState();
				return (e === void 0 ? [] : e).map(Bn);
			}, w = (e) => o.getState().edgeLookup.get(e), t[17] = o, t[18] = C, t[19] = w);
			let T, E;
			t[20] === s ? (T = t[21], E = t[22]) : (T = (e) => {
				let t = Array.isArray(e) ? e : [e];
				s.nodeQueue.push((e) => [...e, ...t]);
			}, E = (e) => {
				let t = Array.isArray(e) ? e : [e];
				s.edgeQueue.push((e) => [...e, ...t]);
			}, t[20] = s, t[21] = T, t[22] = E);
			let D;
			t[23] !== o || t[24] !== a || t[25] !== i ? (D = () => {
				let { nodes: e } = a.getState(), t = e === void 0 ? [] : e, { edges: n } = o.getState(), r = n === void 0 ? [] : n, { transform: s } = i.getState(), [c, l, u] = s;
				return {
					nodes: t.map(zn),
					edges: r.map(Rn),
					viewport: {
						x: c,
						y: l,
						zoom: u
					}
				};
			}, t[23] = o, t[24] = a, t[25] = i, t[26] = D) : D = t[26];
			let O;
			t[27] !== o || t[28] !== a || t[29] !== r ? (O = async (e) => {
				let { nodes: t, edges: n } = e, i = t === void 0 ? [] : t, s = n === void 0 ? [] : n, { nodes: c } = a.getState(), { edges: l } = o.getState(), { onNodesDelete: u, onEdgesDelete: d, emitNodeChanges: f, emitEdgeChanges: p, onDelete: m, onBeforeDelete: h } = r.getState(), { nodes: g, edges: _ } = await getElementsToRemove({
					nodesToRemove: i,
					edgesToRemove: s,
					nodes: c,
					edges: l,
					onBeforeDelete: h
				}), v = _.length > 0, y = g.length > 0;
				if (v) {
					let e = _.map(Ln);
					d?.(_), p(e);
				}
				if (y) {
					let e = g.map(In);
					u?.(g), f(e);
				}
				return (y || v) && m?.({
					nodes: g,
					edges: _
				}), {
					deletedNodes: g,
					deletedEdges: _
				};
			}, t[27] = o, t[28] = a, t[29] = r, t[30] = O) : O = t[30];
			let k;
			t[31] !== g || t[32] !== a || t[33] !== r ? (k = (e, t, n) => {
				let i = t === void 0 || t, o = isRectObject(e), s = o ? e : g(e), c = n !== void 0;
				if (!s) return [];
				let { nodeOrigin: l } = r.getState();
				return (n || a.getState().nodes).filter((t) => {
					let n = a.getState().nodeLookup.get(t.id);
					if (n && !o && (t.id === e.id || !n.internals.positionAbsolute)) return !1;
					let r = nodeToRect(c ? t : n, l), u = getOverlappingArea(r, s);
					return i && u > 0 || isRectFullyOverlapped(u, r) || isRectFullyOverlapped(u, s);
				});
			}, t[31] = g, t[32] = a, t[33] = r, t[34] = k) : k = t[34];
			let A;
			t[35] === g ? A = t[36] : (A = (e, t, n) => {
				let r = n === void 0 || n, i = isRectObject(e) ? e : g(e);
				if (!i) return !1;
				let a = getOverlappingArea(i, t);
				return r && a > 0 || isRectFullyOverlapped(a, t) || isRectFullyOverlapped(a, i);
			}, t[35] = g, t[36] = A);
			let j;
			t[37] === v ? j = t[38] : (j = (e, t, n) => {
				let r = n === void 0 ? { replace: !1 } : n;
				v(e, (e) => {
					let n = typeof t == `function` ? t(e) : t;
					return r.replace ? {
						...e,
						data: n
					} : {
						...e,
						data: {
							...e.data,
							...n
						}
					};
				}, r);
			}, t[37] = v, t[38] = j);
			let M;
			t[39] !== a || t[40] !== r || t[41] !== v ? (M = (e, t) => {
				changeParentNode(e, a.getState().nodeLookup, t, r.getState().nodeOrigin, (e) => {
					let { nodeId: t, parentId: n, x: r, y: i } = e;
					v(t, {
						parentId: n ?? void 0,
						position: {
							x: r,
							y: i
						}
					});
				});
			}, t[39] = a, t[40] = r, t[41] = v, t[42] = M) : M = t[42];
			let N;
			t[43] === b ? N = t[44] : (N = (e, t, n) => {
				let r = n === void 0 ? { replace: !1 } : n;
				b(e, (e) => {
					let n = typeof t == `function` ? t(e) : t;
					return r.replace ? {
						...e,
						data: n
					} : {
						...e,
						data: {
							...e.data,
							...n
						}
					};
				}, r);
			}, t[43] = b, t[44] = N);
			let F;
			t[45] !== a || t[46] !== r ? (F = (e) => {
				let { nodeLookup: t } = a.getState(), { nodeOrigin: n } = r.getState();
				return getNodesBounds(e, {
					nodeLookup: t,
					nodeOrigin: n
				});
			}, t[45] = a, t[46] = r, t[47] = F) : F = t[47];
			let I;
			t[48] === o ? I = t[49] : (I = (e) => {
				let { type: t, handleId: n, nodeId: r } = e;
				return getConnectionsFromLookup(o.getState().connectionLookup, {
					nodeId: r,
					type: t,
					handleId: n
				});
			}, t[48] = o, t[49] = I);
			let L;
			t[50] !== s || t[51] !== r ? (L = async (e) => {
				let t = r.getState().fitViewResolver ?? withResolvers();
				return r.setState({
					fitViewQueued: !0,
					fitViewOptions: e,
					fitViewResolver: t
				}), s.nodeQueue.push(Fn), t.promise;
			}, t[50] = s, t[51] = r, t[52] = L) : L = t[52];
			let R;
			t[53] !== u || t[54] !== m || t[55] !== f || t[56] !== T || t[57] !== E || t[58] !== D || t[59] !== O || t[60] !== k || t[61] !== A || t[62] !== j || t[63] !== M || t[64] !== N || t[65] !== F || t[66] !== I || t[67] !== L || t[68] !== x || t[69] !== S || t[70] !== C || t[71] !== w || t[72] !== b || t[73] !== v ? (R = {
				getNodes: x,
				getNode: S,
				getInternalNode: u,
				getEdges: C,
				getEdge: w,
				setNodes: f,
				setEdges: m,
				addNodes: T,
				addEdges: E,
				toObject: D,
				deleteElements: O,
				getIntersectingNodes: k,
				isNodeIntersecting: A,
				updateNode: v,
				updateNodeData: j,
				changeParent: M,
				updateEdge: b,
				updateEdgeData: N,
				getNodesBounds: F,
				getNodeConnections: I,
				fitView: L
			}, t[53] = u, t[54] = m, t[55] = f, t[56] = T, t[57] = E, t[58] = D, t[59] = O, t[60] = k, t[61] = A, t[62] = j, t[63] = M, t[64] = N, t[65] = F, t[66] = I, t[67] = L, t[68] = x, t[69] = S, t[70] = C, t[71] = w, t[72] = b, t[73] = v, t[74] = R) : R = t[74];
			let ee = R, z;
			return t[75] !== ee || t[76] !== n || t[77] !== c ? (z = {
				...ee,
				...n,
				viewportInitialized: c
			}, t[75] = ee, t[76] = n, t[77] = c, t[78] = z) : z = t[78], z;
		}
		function Fn(e) {
			return [...e];
		}
		function In(e) {
			return removeChange(e.id);
		}
		function Ln(e) {
			return removeChange(e.id);
		}
		function Rn(e) {
			return { ...e };
		}
		function zn(e) {
			return { ...e };
		}
		function Bn(e) {
			return { ...e };
		}
		function Vn(e) {
			return { ...e };
		}
		const Hn = (e) => e.selected;
		const Un = typeof window < `u` ? window : void 0;
		function Wn(t) {
			let n = (0, import_dist.c)(15), { deleteKeyCode: r, multiSelectionKeyCode: i } = t, { optionsStore: a, nodesStore: o, edgesStore: s } = $(), { deleteElements: c } = Pn(), l;
			n[0] === Symbol.for(`react.memo_cache_sentinel`) ? (l = { actInsideInputWithModifier: !1 }, n[0] = l) : l = n[0];
			let u = mn(r, l), d;
			n[1] === Symbol.for(`react.memo_cache_sentinel`) ? (d = { target: Un }, n[1] = d) : d = n[1];
			let f = mn(i, d), p;
			n[2] !== c || n[3] !== u || n[4] !== s || n[5] !== o || n[6] !== a ? (p = () => {
				if (u) {
					let { edges: e } = s.getState(), { nodes: t } = o.getState();
					c({
						nodes: t.filter(Hn),
						edges: e.filter(Hn)
					}), a.getState().nodesSelectionActive && a.setState({ nodesSelectionActive: !1 });
				}
			}, n[2] = c, n[3] = u, n[4] = s, n[5] = o, n[6] = a, n[7] = p) : p = n[7];
			let m;
			n[8] === u ? m = n[9] : (m = [u], n[8] = u, n[9] = m), (0, react.useEffect)(p, m);
			let h;
			n[10] !== f || n[11] !== a ? (h = () => {
				a.setState({ multiSelectionActive: f });
			}, n[10] = f, n[11] = a, n[12] = h) : h = n[12];
			let g;
			n[13] === f ? g = n[14] : (g = [f], n[13] = f, n[14] = g), (0, react.useEffect)(h, g);
		}
		function Gn(t) {
			let n = (0, import_dist.c)(5), { optionsStore: r, viewportStore: i } = $(), a;
			n[0] !== t.current || n[1] !== r || n[2] !== i ? (a = () => {
				let e = () => {
					if (!t.current || !(t.current.checkVisibility?.() ?? !0)) return !1;
					let e = getDimensions$1(t.current);
					(e.height === 0 || e.width === 0) && r.getState().onError?.(`004`, errorMessages.error004()), i.setState({
						width: e.width || 500,
						height: e.height || 500
					});
				};
				if (t.current) {
					e(), window.addEventListener(`resize`, e);
					let n = new ResizeObserver(() => e());
					return n.observe(t.current), () => {
						window.removeEventListener(`resize`, e), n.disconnect();
					};
				}
			}, n[0] = t.current, n[1] = r, n[2] = i, n[3] = a) : a = n[3];
			let o;
			n[4] === Symbol.for(`react.memo_cache_sentinel`) ? (o = [], n[4] = o) : o = n[4], (0, react.useEffect)(a, o);
		}
		const Kn = {
			position: `absolute`,
			width: `100%`,
			height: `100%`,
			top: 0,
			left: 0
		};
		function qn(t) {
			let n = (0, import_dist.c)(35), { onPaneContextMenu: r, zoomOnScroll: i, zoomOnPinch: a, panOnScroll: o, panActivationKeyPressed: s, panOnScrollSpeed: c, panOnScrollMode: l, zoomOnDoubleClick: u, panOnDrag: d, defaultViewport: f, translateExtent: m, minZoom: h, maxZoom: g, zoomActivationKeyCode: _, preventScrolling: v, children: y, noWheelClassName: b, noPanClassName: x, onViewportChange: S, isControlledViewport: w, paneDragThreshold: T } = t, E = i === void 0 || i, D = a === void 0 || a, O = o !== void 0 && o, k = c === void 0 ? .5 : c, A = l === void 0 ? PanOnScrollMode.Free : l, j = u === void 0 || u, M = d === void 0 || d, N = v === void 0 || v, { optionsStore: P, viewportStore: F } = $(), I = Q(Yn), L = It(Jn), R = mn(_), ee = (0, react.useRef)(null), z = (0, react.useRef)(), B;
			n[0] !== f || n[1] !== g || n[2] !== h || n[3] !== m ? (B = () => ({
				minZoom: h,
				maxZoom: g,
				translateExtent: m,
				defaultViewport: f
			}), n[0] = f, n[1] = g, n[2] = h, n[3] = m, n[4] = B) : B = n[4];
			let [V] = (0, react.useState)(B);
			Gn(ee);
			let H;
			n[5] !== w || n[6] !== S || n[7] !== F ? (H = (e) => {
				S?.({
					x: e[0],
					y: e[1],
					zoom: e[2]
				}), w || F.setState({ transform: e });
			}, n[5] = w, n[6] = S, n[7] = F, n[8] = H) : H = n[8];
			let U = H, W, G;
			n[9] !== P || n[10] !== V || n[11] !== F ? (W = () => {
				if (ee.current) {
					z.current = XYPanZoom({
						domNode: ee.current,
						minZoom: V.minZoom,
						maxZoom: V.maxZoom,
						translateExtent: V.translateExtent,
						viewport: V.defaultViewport,
						onDraggingChange: (e) => F.setState((t) => t.paneDragging === e ? t : { paneDragging: e }),
						onPanZoomStart: (e, t) => {
							let { onViewportChangeStart: n, onMoveStart: r } = P.getState();
							r?.(e, t), n?.(t);
						},
						onPanZoom: (e, t) => {
							let { onViewportChange: n, onMove: r } = P.getState();
							r?.(e, t), n?.(t);
						},
						onPanZoomEnd: (e, t) => {
							let { onViewportChangeEnd: n, onMoveEnd: r } = P.getState();
							r?.(e, t), n?.(t);
						}
					});
					let { x: e, y: t, zoom: n } = z.current.getViewport();
					return P.setState({
						panZoom: z.current,
						domNode: ee.current.closest(`.react-flow`)
					}), F.setState({ transform: [
						e,
						t,
						n
					] }), () => {
						z.current?.destroy();
					};
				}
			}, G = [
				V,
				P,
				F
			], n[9] = P, n[10] = V, n[11] = F, n[12] = W, n[13] = G) : (W = n[12], G = n[13]), (0, react.useEffect)(W, G);
			let K, q;
			n[14] !== L || n[15] !== x || n[16] !== b || n[17] !== r || n[18] !== U || n[19] !== s || n[20] !== M || n[21] !== O || n[22] !== A || n[23] !== k || n[24] !== T || n[25] !== N || n[26] !== I || n[27] !== R || n[28] !== j || n[29] !== D || n[30] !== E ? (K = () => {
				z.current?.update({
					onPaneContextMenu: r,
					zoomOnScroll: E,
					zoomOnPinch: D,
					panOnScroll: O,
					panActivationKeyPressed: s,
					panOnScrollSpeed: k,
					panOnScrollMode: A,
					zoomOnDoubleClick: j,
					panOnDrag: M,
					zoomActivationKeyPressed: R,
					preventScrolling: N,
					noPanClassName: x,
					userSelectionActive: I,
					noWheelClassName: b,
					lib: `react`,
					onTransformChange: U,
					connectionInProgress: L,
					paneDragThreshold: T
				});
			}, q = [
				r,
				E,
				D,
				O,
				s,
				k,
				A,
				j,
				M,
				R,
				N,
				x,
				I,
				b,
				U,
				L,
				T
			], n[14] = L, n[15] = x, n[16] = b, n[17] = r, n[18] = U, n[19] = s, n[20] = M, n[21] = O, n[22] = A, n[23] = k, n[24] = T, n[25] = N, n[26] = I, n[27] = R, n[28] = j, n[29] = D, n[30] = E, n[31] = K, n[32] = q) : (K = n[31], q = n[32]), (0, react.useEffect)(K, q);
			let J;
			return n[33] === y ? J = n[34] : (J = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				className: `react-flow__renderer`,
				ref: ee,
				style: Kn,
				children: y
			}), n[33] = y, n[34] = J), J;
		}
		function Jn(e) {
			return e.connection.inProgress;
		}
		function Yn(e) {
			return e.userSelectionActive;
		}
		function Xn() {
			let t = (0, import_dist.c)(4), n = Q(Qn), r = zt(Mt(Zn));
			if (!(n && r)) return null;
			let i = `translate(${r.x}px, ${r.y}px)`, a;
			return t[0] !== i || t[1] !== r.height || t[2] !== r.width ? (a = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				className: `react-flow__selection react-flow__container`,
				style: {
					width: r.width,
					height: r.height,
					transform: i
				}
			}), t[0] = i, t[1] = r.height, t[2] = r.width, t[3] = a) : a = t[3], a;
		}
		function Zn(e) {
			return e.userSelectionRect;
		}
		function Qn(e) {
			return e.userSelectionActive;
		}
		const $n = (e, t, n) => {
			e.target === n.current && t?.(e);
		};
		function er(n) {
			let r = (0, import_dist.c)(79), { isSelecting: i, selectionKeyPressed: a, selectionMode: o, panOnDrag: s, autoPanOnSelection: c, paneDragThreshold: l, selectionOnDrag: u, onSelectionStart: d, onSelectionEnd: f, onPaneClick: p, onPaneContextMenu: m, onPaneScroll: h, onPaneMouseEnter: g, onPaneMouseMove: _, onPaneMouseLeave: v, children: b } = n, x = o === void 0 ? SelectionMode.Full : o, S = (0, react.useRef)(0), { optionsStore: C, viewportStore: w, connectionStore: T, nodesStore: E, edgesStore: D, selectionStore: O } = $(), k = Q(sr), A = Q(or), N = Q(ar), P = Q(ir), F = Ft(rr), I = A && (i || k), L = (0, react.useRef)(null), R = (0, react.useRef)(), ee;
			r[0] === Symbol.for(`react.memo_cache_sentinel`) ? (ee = /* @__PURE__ */ new Set(), r[0] = ee) : ee = r[0];
			let z = (0, react.useRef)(ee), B;
			r[1] === Symbol.for(`react.memo_cache_sentinel`) ? (B = /* @__PURE__ */ new Set(), r[1] = B) : B = r[1];
			let V = (0, react.useRef)(B), H = (0, react.useRef)(!1), U = (0, react.useRef)(!1), W;
			r[2] === Symbol.for(`react.memo_cache_sentinel`) ? (W = {
				x: 0,
				y: 0
			}, r[2] = W) : W = r[2];
			let G = (0, react.useRef)(W), K = (0, react.useRef)(!1), q;
			r[3] !== T || r[4] !== p || r[5] !== C ? (q = (e) => {
				if (U.current || H.current || T.getState().connection.inProgress) {
					U.current = !1, H.current = !1;
					return;
				}
				let { nodesSelectionActive: t, onClickConnectEnd: n, resetSelectedElements: r } = C.getState(), { connectionClickStartHandle: i, connection: a } = T.getState();
				if (i) {
					let t = structuredClone(a);
					delete t.inProgress, t.toPosition = t.toHandle ? t.toHandle.position : null, n?.(e.nativeEvent, t), C.getState().updateConnectionClickStart(null);
				}
				p?.(e), r(), t && C.setState({ nodesSelectionActive: !1 });
			}, r[3] = T, r[4] = p, r[5] = C, r[6] = q) : q = r[6];
			let J = q, Y;
			r[7] !== m || r[8] !== s ? (Y = (e) => {
				Array.isArray(s) && s?.includes(2) ? e.preventDefault() : m?.(e);
			}, r[7] = m, r[8] = s, r[9] = Y) : Y = r[9];
			let te = Y, ne;
			r[10] === h ? ne = r[11] : (ne = h ? (e) => h(e) : void 0, r[10] = h, r[11] = ne);
			let re = ne, ie;
			r[12] === Symbol.for(`react.memo_cache_sentinel`) ? (ie = (e) => {
				U.current && (e.stopPropagation(), U.current = !1);
			}, r[12] = ie) : ie = r[12];
			let ae = ie, oe;
			r[13] !== i || r[14] !== C || r[15] !== s || r[16] !== a || r[17] !== u || r[18] !== O || r[19] !== w ? (oe = (e) => {
				if (e.pointerType === `touch` && s !== !1 && !a) return;
				let { domNode: t } = C.getState(), { transform: n } = w.getState();
				if (R.current = t?.getBoundingClientRect(), !R.current) return;
				let r = e.target === L.current;
				if (!r && e.target.closest(`.nokey`) || !i || !(u && r || a) || e.button !== 0 || !e.isPrimary) return;
				e.target?.setPointerCapture?.(e.pointerId), U.current = !1;
				let { x: o, y: c } = getEventPosition(e.nativeEvent, R.current), l = pointToRendererPoint({
					x: o,
					y: c
				}, n);
				O.setState({ userSelectionRect: {
					width: 0,
					height: 0,
					startX: l.x,
					startY: l.y,
					x: o,
					y: c
				} }), r || (e.stopPropagation(), e.preventDefault());
			}, r[13] = i, r[14] = C, r[15] = s, r[16] = a, r[17] = u, r[18] = O, r[19] = w, r[20] = oe) : oe = r[20];
			let se = oe, ce;
			r[21] !== D || r[22] !== E || r[23] !== C || r[24] !== x || r[25] !== O || r[26] !== w ? (ce = function(e, t) {
				let { userSelectionRect: n } = O.getState();
				if (!n) return;
				let { transform: r } = w.getState(), { nodeLookup: i } = E.getState(), { edgeLookup: a, connectionLookup: o } = D.getState(), { emitNodeChanges: s, emitEdgeChanges: c, defaultEdgeOptions: l } = C.getState(), u = {
					x: n.startX,
					y: n.startY
				}, { x: d, y: f } = rendererPointToPoint(u, r), p = {
					startX: u.x,
					startY: u.y,
					x: e < d ? e : d,
					y: t < f ? t : f,
					width: Math.abs(e - d),
					height: Math.abs(t - f)
				}, m = z.current, h = V.current;
				z.current = new Set(getNodesInside(i, p, r, x === SelectionMode.Partial, !0).map(nr)), V.current = /* @__PURE__ */ new Set();
				let g = l?.selectable ?? !0;
				for (let e of z.current) {
					let t = o.get(e);
					if (t) for (let { edgeId: e } of t.values()) {
						let t = a.get(e);
						t && (t.selectable ?? g) && V.current.add(e);
					}
				}
				areSetsEqual(m, z.current) || s(getSelectionChanges(i, z.current)), areSetsEqual(h, V.current) || c(getSelectionChanges(a, V.current)), O.setState({ userSelectionRect: p }), C.setState(tr);
			}, r[21] = D, r[22] = E, r[23] = C, r[24] = x, r[25] = O, r[26] = w, r[27] = ce) : ce = r[27];
			let ue = ce, de;
			r[28] !== c || r[29] !== P || r[30] !== ue || r[31] !== N ? (de = () => {
				if (!c || !R.current) return;
				let [e, t] = calcAutoPan(G.current, R.current, P);
				N({
					x: e,
					y: t
				}).then((e) => {
					if (!U.current || !e) {
						S.current = requestAnimationFrame(de);
						return;
					}
					let { x: t, y: n } = G.current;
					ue(t, n), S.current = requestAnimationFrame(de);
				});
			}, r[28] = c, r[29] = P, r[30] = ue, r[31] = N, r[32] = de) : de = r[32];
			let fe;
			r[33] === Symbol.for(`react.memo_cache_sentinel`) ? (fe = () => {
				cancelAnimationFrame(S.current), S.current = 0, K.current = !1;
			}, r[33] = fe) : fe = r[33];
			let pe = fe, me, he;
			r[34] === Symbol.for(`react.memo_cache_sentinel`) ? (me = () => () => pe(), he = [], r[34] = me, r[35] = he) : (me = r[34], he = r[35]), (0, react.useEffect)(me, he);
			let ge;
			r[36] !== de || r[37] !== ue || r[38] !== d || r[39] !== C || r[40] !== l || r[41] !== a || r[42] !== O || r[43] !== w ? (ge = (e) => {
				let { userSelectionRect: t } = O.getState(), { transform: n } = w.getState(), { resetSelectedElements: r } = C.getState();
				if (!R.current || !t) return;
				let { x: i, y: o } = getEventPosition(e.nativeEvent, R.current);
				G.current = {
					x: i,
					y: o
				};
				let s = rendererPointToPoint({
					x: t.startX,
					y: t.startY
				}, n);
				if (!U.current) {
					let t = a ? 0 : l;
					if (Math.hypot(i - s.x, o - s.y) <= t) return;
					r(), d?.(e);
				}
				U.current = !0, K.current || (de(), K.current = !0), ue(i, o);
			}, r[36] = de, r[37] = ue, r[38] = d, r[39] = C, r[40] = l, r[41] = a, r[42] = O, r[43] = w, r[44] = ge) : ge = r[44];
			let _e = ge, ve;
			r[45] !== T || r[46] !== I || r[47] !== J || r[48] !== f || r[49] !== C || r[50] !== O || r[51] !== k ? (ve = (e) => {
				if (!I) e.target === L.current && T.getState().connection.inProgress && (H.current = !0);
				else if (e.button === 0) {
					if (e.target?.releasePointerCapture?.(e.pointerId), !k && e.target === L.current && O.getState().userSelectionRect && J?.(e), C.setState({ userSelectionActive: !1 }), O.setState({ userSelectionRect: null }), U.current) {
						f?.(e);
						let t = z.current.size > 0;
						C.getState().nodesSelectionActive !== t && C.setState({ nodesSelectionActive: t });
					}
					pe();
				}
			}, r[45] = T, r[46] = I, r[47] = J, r[48] = f, r[49] = C, r[50] = O, r[51] = k, r[52] = ve) : ve = r[52];
			let be = ve, xe;
			r[53] === Symbol.for(`react.memo_cache_sentinel`) ? (xe = (e) => {
				e.target?.releasePointerCapture?.(e.pointerId), pe();
			}, r[53] = xe) : xe = r[53];
			let Ce = xe, we;
			if (r[54] !== F || r[55] !== i || r[56] !== s) we = cc([`react-flow__pane`, {
				draggable: s === !0 || Array.isArray(s) && s.includes(0),
				dragging: F,
				selection: i
			}]), r[54] = F, r[55] = i, r[56] = s, r[57] = we;
			else we = r[57];
			let Te;
			r[58] !== I || r[59] !== J ? (Te = I ? void 0 : (e) => $n(e, J, L), r[58] = I, r[59] = J, r[60] = Te) : Te = r[60];
			let Ee;
			r[61] === te ? Ee = r[62] : (Ee = (e) => $n(e, te, L), r[61] = te, r[62] = Ee);
			let De;
			r[63] === re ? De = r[64] : (De = (e) => $n(e, re, L), r[63] = re, r[64] = De);
			let Oe = I ? void 0 : g, ke = I ? _e : _, Ae = I ? Ce : void 0, je = I ? se : void 0, Me = I ? ae : void 0, Ne;
			r[65] === Symbol.for(`react.memo_cache_sentinel`) ? (Ne = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Xn, {}), r[65] = Ne) : Ne = r[65];
			let Pe;
			return r[66] !== b || r[67] !== v || r[68] !== be || r[69] !== we || r[70] !== Te || r[71] !== Ee || r[72] !== De || r[73] !== Oe || r[74] !== ke || r[75] !== Ae || r[76] !== je || r[77] !== Me ? (Pe = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(`div`, {
				className: we,
				onClick: Te,
				onContextMenu: Ee,
				onWheel: De,
				onPointerEnter: Oe,
				onPointerMove: ke,
				onPointerUp: be,
				onPointerCancel: Ae,
				onPointerDownCapture: je,
				onClickCapture: Me,
				onPointerLeave: v,
				ref: L,
				style: Kn,
				children: [b, Ne]
			}), r[66] = b, r[67] = v, r[68] = be, r[69] = we, r[70] = Te, r[71] = Ee, r[72] = De, r[73] = Oe, r[74] = ke, r[75] = Ae, r[76] = je, r[77] = Me, r[78] = Pe) : Pe = r[78], Pe;
		}
		function tr(e) {
			return e.userSelectionActive && !e.nodesSelectionActive ? e : {
				userSelectionActive: !0,
				nodesSelectionActive: !1
			};
		}
		function nr(e) {
			return e.id;
		}
		function rr(e) {
			return e.paneDragging;
		}
		function ir(e) {
			return e.autoPanSpeed;
		}
		function ar(e) {
			return e.panBy;
		}
		function or(e) {
			return e.elementsSelectable;
		}
		function sr(e) {
			return e.userSelectionActive;
		}
		function cr({ id: e, optionsStore: t, nodesStore: n, unselect: r = !1, nodeRef: i }) {
			let { addSelectedNodes: a, unselectNodesAndEdges: o, multiSelectionActive: s, onError: c, nodesSelectionActive: l } = t.getState(), { nodeLookup: u } = n.getState(), d = u.get(e);
			d ? (l && t.setState({ nodesSelectionActive: !1 }), d.selected ? (r || d.selected && s) && (o({
				nodes: [d],
				edges: []
			}), requestAnimationFrame(() => i?.current?.blur())) : a([e])) : c?.(`012`, errorMessages.error012(e));
		}
		function lr(t) {
			let n = (0, import_dist.c)(16), { nodeRef: r, disabled: i, noDragClassName: a, handleSelector: o, nodeId: s, isSelectable: c } = t, l = i !== void 0 && i, { optionsStore: u, viewportStore: d, nodesStore: f, edgesStore: p } = $(), [m, h] = (0, react.useState)(!1), g = (0, react.useRef)(), _, v;
			n[0] !== l || n[1] !== p || n[2] !== r || n[3] !== f || n[4] !== u || n[5] !== d ? (_ = () => {
				if (!l) return g.current = XYDrag({
					getStoreItems: () => {
						let { nodes: e, nodeLookup: t } = f.getState(), { edges: n } = p.getState(), { transform: r } = d.getState();
						return {
							...u.getState(),
							nodes: e,
							nodeLookup: t,
							edges: n,
							transform: r
						};
					},
					onNodeMouseDown: (e) => {
						cr({
							id: e,
							optionsStore: u,
							nodesStore: f,
							nodeRef: r
						});
					},
					onDragStart: () => {
						h(!0);
					},
					onDragStop: () => {
						h(!1);
					}
				}), () => {
					g.current?.destroy(), g.current = void 0;
				};
			}, v = [
				l,
				u,
				d,
				f,
				p,
				r
			], n[0] = l, n[1] = p, n[2] = r, n[3] = f, n[4] = u, n[5] = d, n[6] = _, n[7] = v) : (_ = n[6], v = n[7]), (0, react.useEffect)(_, v);
			let y, x;
			return n[8] !== l || n[9] !== o || n[10] !== c || n[11] !== a || n[12] !== s || n[13] !== r ? (y = () => {
				!l && r.current && g.current && g.current.update({
					noDragClassName: a,
					handleSelector: o,
					domNode: r.current,
					isSelectable: c,
					nodeId: s
				});
			}, x = [
				a,
				o,
				l,
				c,
				r,
				s
			], n[8] = l, n[9] = o, n[10] = c, n[11] = a, n[12] = s, n[13] = r, n[14] = y, n[15] = x) : (y = n[14], x = n[15]), (0, react.useEffect)(y, x), m;
		}
		const ur = (e) => (t) => t.selected && (t.draggable || e && t.draggable === void 0);
		function dr() {
			let t = (0, import_dist.c)(3), { optionsStore: n, nodesStore: r } = $(), i;
			return t[0] !== r || t[1] !== n ? (i = (e) => {
				let { nodeExtent: t, snapToGrid: i, snapGrid: a, nodesDraggable: o, onError: s, updateNodePositions: c, nodeOrigin: l } = n.getState(), { nodeLookup: u } = r.getState(), d = /* @__PURE__ */ new Map(), f = ur(o), p = i ? a[0] : 5, m = i ? a[1] : 5, h = e.direction.x * p * e.factor, g = e.direction.y * m * e.factor;
				for (let [, e] of u) {
					if (!f(e)) continue;
					let n = {
						x: e.internals.positionAbsolute.x + h,
						y: e.internals.positionAbsolute.y + g
					};
					i && (n = snapPosition(n, a));
					let { position: r, positionAbsolute: o } = calculateNodePosition({
						nodeId: e.id,
						nextPosition: n,
						nodeLookup: u,
						nodeExtent: t,
						nodeOrigin: l,
						onError: s
					});
					e.position = r, e.internals.positionAbsolute = o, d.set(e.id, e);
				}
				c(d);
			}, t[0] = r, t[1] = n, t[2] = i) : i = t[2], i;
		}
		const fr = (0, react.createContext)(null);
		const pr = fr.Provider;
		fr.Consumer;
		const mr = () => (0, react.useContext)(fr);
		const hr = (0, react.createContext)(null);
		function gr(t) {
			let n = (0, import_dist.c)(3), { children: r } = t, i = Q(Mt(_r)), a;
			return n[0] !== r || n[1] !== i ? (a = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(hr.Provider, {
				value: i,
				children: r
			}), n[0] = r, n[1] = i, n[2] = a) : a = n[2], a;
		}
		function _r(e) {
			return {
				connectOnClick: e.connectOnClick,
				noPanClassName: e.noPanClassName,
				rfId: e.rfId,
				connectionMode: e.connectionMode
			};
		}
		function vr() {
			let e = (0, react.useContext)(hr);
			if (!e) throw Error(`useHandleConfig must be used within a HandleConfigProvider`);
			return e;
		}
		function yr(t) {
			let n = (0, import_dist.c)(2), r;
			return n[0] === t ? r = n[1] : (r = (e) => {
				let { connection: n } = e;
				return t ? t(n) : n;
			}, n[0] = t, n[1] = r), It(Mt(r));
		}
		function br(t) {
			let n = (0, import_dist.c)(5), { optionsStore: r, connectionStore: i } = $(), a;
			n[0] !== t || n[1] !== r ? (a = (e) => r.getState().pubSub.subscribeToConnectionForHandle(t, e), n[0] = t, n[1] = r, n[2] = a) : a = n[2];
			let o = a, s;
			n[3] === i ? s = n[4] : (s = () => i.getState(), n[3] = i, n[4] = s);
			let c = s;
			return (0, react.useSyncExternalStore)(o, c, c);
		}
		const xr = {
			connectingFrom: !1,
			connectingTo: !1,
			clickConnecting: !1,
			isPossibleEndHandle: !0,
			connectionInProgress: !1,
			clickConnectionInProgress: !1,
			valid: !1
		};
		const Sr = (e, t, n, r, i) => {
			let { connectionClickStartHandle: o, connection: s } = e, { fromHandle: c, toHandle: l, isValid: u } = s;
			if (!c && !o) return xr;
			let d = l?.nodeId === t && l?.id === n && l?.type === r;
			return {
				connectingFrom: c?.nodeId === t && c?.id === n && c?.type === r,
				connectingTo: d,
				clickConnecting: o?.nodeId === t && o?.id === n && o?.type === r,
				isPossibleEndHandle: i === ConnectionMode.Strict ? c?.type !== r : t !== c?.nodeId || n !== c?.id,
				connectionInProgress: s.inProgress,
				clickConnectionInProgress: !!o,
				valid: d && u
			};
		};
		function Cr(n, r) {
			let i = (0, import_dist.c)(85), a, o, s, c, l, u, d, f, p, m, g, _, v;
			i[0] === n ? (a = i[1], o = i[2], s = i[3], c = i[4], l = i[5], u = i[6], d = i[7], f = i[8], p = i[9], m = i[10], g = i[11], _ = i[12], v = i[13]) : ({type: p, position: m, isValidConnection: c, isConnectable: g, isConnectableStart: _, isConnectableEnd: v, id: s, onConnect: l, children: a, className: o, onMouseDown: u, onTouchStart: d, ...f} = n, i[0] = n, i[1] = a, i[2] = o, i[3] = s, i[4] = c, i[5] = l, i[6] = u, i[7] = d, i[8] = f, i[9] = p, i[10] = m, i[11] = g, i[12] = _, i[13] = v);
			let y = p === void 0 ? `source` : p, b = m === void 0 ? Position.Top : m, S = g === void 0 || g, C = _ === void 0 || _, w = v === void 0 || v, T = s || null, E = y === `target`, { optionsStore: D, viewportStore: O, connectionStore: k, nodesStore: A, edgesStore: j } = $(), { connectOnClick: M, noPanClassName: N, rfId: P, connectionMode: F } = vr(), I = mr();
			I || D.getState().onError?.(`010`, errorMessages.error010());
			let L = I || ``, R;
			i[14] !== T || i[15] !== L || i[16] !== y ? (R = {
				nodeId: L,
				type: y,
				id: T
			}, i[14] = T, i[15] = L, i[16] = y, i[17] = R) : R = i[17];
			let ee = br(R), B, V, H, U, W, G, K;
			if (i[18] !== o || i[19] !== ee || i[20] !== F || i[21] !== k || i[22] !== j || i[23] !== T || i[24] !== S || i[25] !== w || i[26] !== C || i[27] !== E || i[28] !== c || i[29] !== N || i[30] !== I || i[31] !== A || i[32] !== l || i[33] !== u || i[34] !== d || i[35] !== D || i[36] !== b || i[37] !== P || i[38] !== y || i[39] !== O) {
				let e = Sr(ee, I, T, y, F), n;
				i[47] !== j || i[48] !== l || i[49] !== D ? (n = (e) => {
					let { defaultEdgeOptions: t, onConnect: n, hasDefaultEdges: r } = D.getState(), i = {
						...t,
						...e
					};
					if (r) {
						let { edges: e } = j.getState(), { setEdges: t, onError: n } = D.getState();
						t(xn(i, e, { onError: n }));
					}
					n?.(i), l?.(i);
				}, i[47] = j, i[48] = l, i[49] = D, i[50] = n) : n = i[50];
				let r = n, a;
				i[51] !== k || i[52] !== T || i[53] !== C || i[54] !== E || i[55] !== c || i[56] !== I || i[57] !== A || i[58] !== r || i[59] !== u || i[60] !== d || i[61] !== D || i[62] !== O ? (a = (e) => {
					if (!I) return;
					let t = isMouseEvent(e.nativeEvent);
					if (C && (t && e.button === 0 || !t)) {
						let t = D.getState();
						XYHandle.onPointerDown(e.nativeEvent, {
							handleDomNode: e.currentTarget,
							autoPanOnConnect: t.autoPanOnConnect,
							connectionMode: t.connectionMode,
							connectionRadius: t.connectionRadius,
							domNode: t.domNode,
							nodeLookup: A.getState().nodeLookup,
							lib: `react`,
							isTarget: E,
							handleId: T,
							nodeId: I,
							flowId: t.rfId,
							panBy: t.panBy,
							cancelConnection: t.cancelConnection,
							onConnectStart: t.onConnectStart,
							onConnectEnd: (...e) => {
								let t = e;
								return D.getState().onConnectEnd?.(...t);
							},
							updateConnection: t.updateConnection,
							onConnect: r,
							isValidConnection: c || ((...e) => {
								let t = e;
								return D.getState().isValidConnection?.(...t) ?? !0;
							}),
							getTransform: () => O.getState().transform,
							getFromHandle: () => k.getState().connection.fromHandle,
							autoPanSpeed: t.autoPanSpeed,
							dragThreshold: t.connectionDragThreshold
						});
					}
					t ? u?.(e) : d?.(e);
				}, i[51] = k, i[52] = T, i[53] = C, i[54] = E, i[55] = c, i[56] = I, i[57] = A, i[58] = r, i[59] = u, i[60] = d, i[61] = D, i[62] = O, i[63] = a) : a = i[63], V = a;
				let s;
				i[64] !== k || i[65] !== T || i[66] !== C || i[67] !== c || i[68] !== I || i[69] !== A || i[70] !== r || i[71] !== D || i[72] !== y ? (s = (e) => {
					let { onClickConnectStart: t, onClickConnectEnd: n, updateConnectionClickStart: i, connectionMode: a, isValidConnection: o, rfId: s } = D.getState(), { connectionClickStartHandle: l, connection: u } = k.getState(), { nodeLookup: d } = A.getState();
					if (XYHandle.isClickAfterConnectionDrag(e.currentTarget) || !I || !l && !C) return;
					if (!l) {
						t?.(e.nativeEvent, {
							nodeId: I,
							handleId: T,
							handleType: y
						}), i({
							nodeId: I,
							type: y,
							id: T
						});
						return;
					}
					let f = getHostForElement(e.target), p = c || o, { connection: m, isValid: h } = XYHandle.isValid(e.nativeEvent, {
						handle: {
							nodeId: I,
							id: T,
							type: y
						},
						connectionMode: a,
						fromNodeId: l.nodeId,
						fromHandleId: l.id || null,
						fromType: l.type,
						isValidConnection: p,
						flowId: s,
						doc: f,
						lib: `react`,
						nodeLookup: d
					});
					h && m && r(m);
					let g = structuredClone(u);
					delete g.inProgress, g.toPosition = g.toHandle ? g.toHandle.position : null, n?.(e, g), i(null);
				}, i[64] = k, i[65] = T, i[66] = C, i[67] = c, i[68] = I, i[69] = A, i[70] = r, i[71] = D, i[72] = y, i[73] = s) : s = i[73], B = s, G = T, K = I, H = b, U = `${P}-${I}-${T}-${y}`, W = cc([
					`react-flow__handle`,
					`react-flow__handle-${b}`,
					`nodrag`,
					N,
					o,
					{
						source: !E,
						target: E,
						connectable: S,
						connectablestart: C,
						connectableend: w,
						clickconnecting: e.clickConnecting,
						connectingfrom: e.connectingFrom,
						connectingto: e.connectingTo,
						valid: e.valid,
						connectionindicator: S && (!e.connectionInProgress || e.isPossibleEndHandle) && (e.connectionInProgress || e.clickConnectionInProgress ? w || e.clickConnecting : C)
					}
				]), i[18] = o, i[19] = ee, i[20] = F, i[21] = k, i[22] = j, i[23] = T, i[24] = S, i[25] = w, i[26] = C, i[27] = E, i[28] = c, i[29] = N, i[30] = I, i[31] = A, i[32] = l, i[33] = u, i[34] = d, i[35] = D, i[36] = b, i[37] = P, i[38] = y, i[39] = O, i[40] = B, i[41] = V, i[42] = H, i[43] = U, i[44] = W, i[45] = G, i[46] = K;
			} else B = i[40], V = i[41], H = i[42], U = i[43], W = i[44], G = i[45], K = i[46];
			let q = M ? B : void 0, J;
			return i[74] !== a || i[75] !== V || i[76] !== r || i[77] !== f || i[78] !== H || i[79] !== U || i[80] !== W || i[81] !== q || i[82] !== G || i[83] !== K ? (J = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				"data-handleid": G,
				"data-nodeid": K,
				"data-handlepos": H,
				"data-id": U,
				className: W,
				onMouseDown: V,
				onTouchStart: V,
				onClick: q,
				ref: r,
				...f,
				children: a
			}), i[74] = a, i[75] = V, i[76] = r, i[77] = f, i[78] = H, i[79] = U, i[80] = W, i[81] = q, i[82] = G, i[83] = K, i[84] = J) : J = i[84], J;
		}
		const wr = (0, react.memo)(Tn(Cr));
		function Tr(t) {
			let n = (0, import_dist.c)(6), { data: r, isConnectable: i, sourcePosition: a } = t, o = a === void 0 ? Position.Bottom : a, s = r?.label, c;
			n[0] !== i || n[1] !== o ? (c = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(wr, {
				type: `source`,
				position: o,
				isConnectable: i
			}), n[0] = i, n[1] = o, n[2] = c) : c = n[2];
			let l;
			return n[3] !== s || n[4] !== c ? (l = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [s, c] }), n[3] = s, n[4] = c, n[5] = l) : l = n[5], l;
		}
		function Er(t) {
			let n = (0, import_dist.c)(10), { data: r, isConnectable: i, targetPosition: a, sourcePosition: o } = t, s = a === void 0 ? Position.Top : a, c = o === void 0 ? Position.Bottom : o, l;
			n[0] !== i || n[1] !== s ? (l = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(wr, {
				type: `target`,
				position: s,
				isConnectable: i
			}), n[0] = i, n[1] = s, n[2] = l) : l = n[2];
			let u = r?.label, d;
			n[3] !== i || n[4] !== c ? (d = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(wr, {
				type: `source`,
				position: c,
				isConnectable: i
			}), n[3] = i, n[4] = c, n[5] = d) : d = n[5];
			let f;
			return n[6] !== l || n[7] !== u || n[8] !== d ? (f = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				l,
				u,
				d
			] }), n[6] = l, n[7] = u, n[8] = d, n[9] = f) : f = n[9], f;
		}
		function Dr() {
			return null;
		}
		function Or(t) {
			let n = (0, import_dist.c)(6), { data: r, isConnectable: i, targetPosition: a } = t, o = a === void 0 ? Position.Top : a, s;
			n[0] !== i || n[1] !== o ? (s = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(wr, {
				type: `target`,
				position: o,
				isConnectable: i
			}), n[0] = i, n[1] = o, n[2] = s) : s = n[2];
			let c = r?.label, l;
			return n[3] !== s || n[4] !== c ? (l = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [s, c] }), n[3] = s, n[4] = c, n[5] = l) : l = n[5], l;
		}
		const kr = {
			ArrowUp: {
				x: 0,
				y: -1
			},
			ArrowDown: {
				x: 0,
				y: 1
			},
			ArrowLeft: {
				x: -1,
				y: 0
			},
			ArrowRight: {
				x: 1,
				y: 0
			}
		};
		const Ar = {
			input: Tr,
			default: Er,
			output: Or,
			group: Dr
		};
		function jr(e) {
			return e.internals.handleBounds === void 0 ? {
				width: e.width ?? e.initialWidth ?? e.style?.width,
				height: e.height ?? e.initialHeight ?? e.style?.height
			} : {
				width: e.width ?? e.style?.width,
				height: e.height ?? e.style?.height
			};
		}
		const Mr = (e) => {
			let { width: t, height: n, x: r, y: i } = getInternalNodesBounds(e.nodeLookup, { filter: (e) => !!e.selected });
			return {
				width: isNumeric(t) ? t : null,
				height: isNumeric(n) ? n : null,
				x: r,
				y: i
			};
		};
		function Nr(n) {
			let r = (0, import_dist.c)(26), { onSelectionContextMenu: i, noPanClassName: a, disableKeyboardA11y: o } = n, { nodesStore: s } = $(), { width: c, height: l, x: u, y: d } = Lt(Mt(Mr)), f = Q(Fr), { transform: p } = Ft(), m = `translate(${p[0]}px,${p[1]}px) scale(${p[2]}) translate(${u}px,${d}px)`, h = dr(), g = (0, react.useRef)(null), _, v;
			r[0] === o ? (_ = r[1], v = r[2]) : (_ = () => {
				o || g.current?.focus({ preventScroll: !0 });
			}, v = [o], r[0] = o, r[1] = _, r[2] = v), (0, react.useEffect)(_, v);
			let y = !f && c !== null && l !== null, b = !y, x;
			if (r[3] === b ? x = r[4] : (x = {
				nodeRef: g,
				disabled: b
			}, r[3] = b, r[4] = x), lr(x), !y) return null;
			let S;
			r[5] !== s || r[6] !== i ? (S = i ? (e) => {
				let t = s.getState().nodes.filter(Pr);
				i(e, t);
			} : void 0, r[5] = s, r[6] = i, r[7] = S) : S = r[7];
			let C = S, w;
			r[8] === h ? w = r[9] : (w = (e) => {
				Object.prototype.hasOwnProperty.call(kr, e.key) && (e.preventDefault(), h({
					direction: kr[e.key],
					factor: e.shiftKey ? 4 : 1
				}));
			}, r[8] = h, r[9] = w);
			let T = w, E;
			r[10] === a ? E = r[11] : (E = cc([
				`react-flow__nodesselection`,
				`react-flow__container`,
				a
			]), r[10] = a, r[11] = E);
			let D;
			r[12] === m ? D = r[13] : (D = { transform: m }, r[12] = m, r[13] = D);
			let O = o ? void 0 : -1, k = o ? void 0 : T, A;
			r[14] !== l || r[15] !== c ? (A = {
				width: c,
				height: l
			}, r[14] = l, r[15] = c, r[16] = A) : A = r[16];
			let j;
			r[17] !== C || r[18] !== k || r[19] !== A || r[20] !== O ? (j = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				ref: g,
				className: `react-flow__nodesselection-rect`,
				onContextMenu: C,
				tabIndex: O,
				onKeyDown: k,
				style: A
			}), r[17] = C, r[18] = k, r[19] = A, r[20] = O, r[21] = j) : j = r[21];
			let M;
			return r[22] !== j || r[23] !== E || r[24] !== D ? (M = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				className: E,
				style: D,
				children: j
			}), r[22] = j, r[23] = E, r[24] = D, r[25] = M) : M = r[25], M;
		}
		function Pr(e) {
			return e.selected;
		}
		function Fr(e) {
			return e.userSelectionActive;
		}
		const Ir = typeof window < `u` ? window : void 0;
		function Lr(t) {
			let n = (0, import_dist.c)(54), { children: r, onPaneClick: i, onPaneMouseEnter: a, onPaneMouseMove: o, onPaneMouseLeave: s, onPaneContextMenu: c, onPaneScroll: l, paneDragThreshold: u, deleteKeyCode: d, selectionKeyCode: f, selectionOnDrag: p, selectionMode: m, onSelectionStart: h, onSelectionEnd: g, multiSelectionKeyCode: _, panActivationKeyCode: v, zoomActivationKeyCode: y, elementsSelectable: b, zoomOnScroll: x, zoomOnPinch: S, panOnScroll: C, panOnScrollSpeed: w, panOnScrollMode: T, zoomOnDoubleClick: E, panOnDrag: D, autoPanOnSelection: O, defaultViewport: k, translateExtent: A, minZoom: j, maxZoom: M, preventScrolling: N, onSelectionContextMenu: P, noWheelClassName: F, noPanClassName: I, disableKeyboardA11y: L, onViewportChange: R, isControlledViewport: ee } = t, z = Q(zr), B = Q(Rr), V;
			n[0] === Symbol.for(`react.memo_cache_sentinel`) ? (V = { target: Ir }, n[0] = V) : V = n[0];
			let H = mn(f, V), U;
			n[1] === Symbol.for(`react.memo_cache_sentinel`) ? (U = { target: Ir }, n[1] = U) : U = n[1];
			let W = mn(v, U), G = W || D, K = W || C, q;
			n[2] !== G || n[3] !== p ? (q = p && !isLeftClickPan(G ?? !0), n[2] = G, n[3] = p, n[4] = q) : q = n[4];
			let J = q, Y = H || B || J, te;
			n[5] !== d || n[6] !== _ ? (te = {
				deleteKeyCode: d,
				multiSelectionKeyCode: _
			}, n[5] = d, n[6] = _, n[7] = te) : te = n[7], Wn(te);
			let ne = !H && G, re = !!Y, ie;
			n[8] !== L || n[9] !== I || n[10] !== z || n[11] !== P ? (ie = z && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Nr, {
				onSelectionContextMenu: P,
				noPanClassName: I,
				disableKeyboardA11y: L
			}), n[8] = L, n[9] = I, n[10] = z, n[11] = P, n[12] = ie) : ie = n[12];
			let ae;
			n[13] !== J || n[14] !== O || n[15] !== r || n[16] !== i || n[17] !== c || n[18] !== a || n[19] !== s || n[20] !== o || n[21] !== l || n[22] !== g || n[23] !== h || n[24] !== G || n[25] !== u || n[26] !== H || n[27] !== m || n[28] !== re || n[29] !== ie ? (ae = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(er, {
				onSelectionStart: h,
				onSelectionEnd: g,
				onPaneClick: i,
				onPaneMouseEnter: a,
				onPaneMouseMove: o,
				onPaneMouseLeave: s,
				onPaneContextMenu: c,
				onPaneScroll: l,
				panOnDrag: G,
				autoPanOnSelection: O,
				isSelecting: re,
				selectionMode: m,
				selectionKeyPressed: H,
				paneDragThreshold: u,
				selectionOnDrag: J,
				children: [r, ie]
			}), n[13] = J, n[14] = O, n[15] = r, n[16] = i, n[17] = c, n[18] = a, n[19] = s, n[20] = o, n[21] = l, n[22] = g, n[23] = h, n[24] = G, n[25] = u, n[26] = H, n[27] = m, n[28] = re, n[29] = ie, n[30] = ae) : ae = n[30];
			let oe;
			return n[31] !== k || n[32] !== b || n[33] !== ee || n[34] !== M || n[35] !== j || n[36] !== I || n[37] !== F || n[38] !== c || n[39] !== R || n[40] !== W || n[41] !== K || n[42] !== T || n[43] !== w || n[44] !== u || n[45] !== N || n[46] !== ne || n[47] !== ae || n[48] !== A || n[49] !== y || n[50] !== E || n[51] !== S || n[52] !== x ? (oe = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(qn, {
				onPaneContextMenu: c,
				elementsSelectable: b,
				zoomOnScroll: x,
				zoomOnPinch: S,
				panOnScroll: K,
				panActivationKeyPressed: W,
				panOnScrollSpeed: w,
				panOnScrollMode: T,
				zoomOnDoubleClick: E,
				panOnDrag: ne,
				defaultViewport: k,
				translateExtent: A,
				minZoom: j,
				maxZoom: M,
				zoomActivationKeyCode: y,
				preventScrolling: N,
				noWheelClassName: F,
				noPanClassName: I,
				onViewportChange: R,
				isControlledViewport: ee,
				paneDragThreshold: u,
				children: ae
			}), n[31] = k, n[32] = b, n[33] = ee, n[34] = M, n[35] = j, n[36] = I, n[37] = F, n[38] = c, n[39] = R, n[40] = W, n[41] = K, n[42] = T, n[43] = w, n[44] = u, n[45] = N, n[46] = ne, n[47] = ae, n[48] = A, n[49] = y, n[50] = E, n[51] = S, n[52] = x, n[53] = oe) : oe = n[53], oe;
		}
		function Rr(e) {
			return e.userSelectionActive;
		}
		function zr(e) {
			return e.nodesSelectionActive;
		}
		Lr.displayName = `FlowRenderer`;
		const Br = Lr;
		const Vr = (e, t) => (n) => e ? getNodesInside(n.nodeLookup, {
			x: 0,
			y: 0,
			width: t.width,
			height: t.height
		}, t.transform, !0).map((e) => e.id) : Array.from(n.nodeLookup.keys());
		function Hr(t) {
			let n = (0, import_dist.c)(5), r;
			n[0] === t ? r = n[1] : (r = (e) => t ? e : void 0, n[0] = t, n[1] = r);
			let i = Ft(r), a;
			return n[2] !== t || n[3] !== i ? (a = Vr(t, i), n[2] = t, n[3] = i, n[4] = a) : a = n[4], Lt(Mt(a));
		}
		function Ur() {
			let t = (0, import_dist.c)(5), { optionsStore: n } = $(), r;
			t[0] === n ? r = t[1] : (r = () => typeof ResizeObserver > `u` ? null : new ResizeObserver((e) => {
				let t = /* @__PURE__ */ new Map();
				e.forEach((e) => {
					let n = e.target.getAttribute(`data-id`);
					t.set(n, {
						id: n,
						nodeElement: e.target,
						force: !0
					});
				}), n.getState().updateNodeInternals(t);
			}), t[0] = n, t[1] = r);
			let [i] = (0, react.useState)(r), a, o;
			return t[2] === i ? (a = t[3], o = t[4]) : (a = () => () => {
				i?.disconnect();
			}, o = [i], t[2] = i, t[3] = a, t[4] = o), (0, react.useEffect)(a, o), i;
		}
		function Kr(t) {
			let n = (0, import_dist.c)(6), { optionsStore: r, nodesStore: i } = $(), a;
			n[0] !== t || n[1] !== r ? (a = (e) => r.getState().pubSub.subscribeToNode(t, e), n[0] = t, n[1] = r, n[2] = a) : a = n[2];
			let o = a, s;
			n[3] !== t || n[4] !== i ? (s = () => i.getState().nodeLookup.get(t), n[3] = t, n[4] = i, n[5] = s) : s = n[5];
			let c = s;
			return (0, react.useSyncExternalStore)(o, c, c);
		}
		function Yr(t) {
			let n = (0, import_dist.c)(23), { node: r, nodeType: i, hasDimensions: a, resizeObserver: o } = t, { optionsStore: s } = $(), c = (0, react.useRef)(null), l = (0, react.useRef)(null), u = (0, react.useRef)(r.sourcePosition), d = (0, react.useRef)(r.targetPosition), f = (0, react.useRef)(i), p = a && !!r.internals.handleBounds, m;
			n[0] !== p || n[1] !== r.hidden || n[2] !== o ? (m = () => {
				!c.current || r.hidden || p && l.current === c.current || (l.current && o?.unobserve(l.current), o?.observe(c.current), l.current = c.current);
			}, n[0] = p, n[1] = r.hidden, n[2] = o, n[3] = m) : m = n[3];
			let h;
			n[4] !== p || n[5] !== r.hidden || n[6] !== r.measured.height || n[7] !== r.measured.width ? (h = [
				p,
				r.hidden,
				r.measured.width,
				r.measured.height
			], n[4] = p, n[5] = r.hidden, n[6] = r.measured.height, n[7] = r.measured.width, n[8] = h) : h = n[8], (0, react.useEffect)(m, h);
			let g;
			n[9] === o ? g = n[10] : (g = () => () => {
				l.current && (o?.unobserve(l.current), l.current = null);
			}, n[9] = o, n[10] = g);
			let _;
			n[11] === Symbol.for(`react.memo_cache_sentinel`) ? (_ = [], n[11] = _) : _ = n[11], (0, react.useEffect)(g, _);
			let v;
			n[12] !== r.id || n[13] !== r.sourcePosition || n[14] !== r.targetPosition || n[15] !== i || n[16] !== s ? (v = () => {
				if (c.current) {
					let e = f.current !== i, t = u.current !== r.sourcePosition, n = d.current !== r.targetPosition;
					(e || t || n) && (f.current = i, u.current = r.sourcePosition, d.current = r.targetPosition, s.getState().updateNodeInternals(/* @__PURE__ */ new Map([[r.id, {
						id: r.id,
						nodeElement: c.current,
						force: !0
					}]])));
				}
			}, n[12] = r.id, n[13] = r.sourcePosition, n[14] = r.targetPosition, n[15] = i, n[16] = s, n[17] = v) : v = n[17];
			let y;
			return n[18] !== r.id || n[19] !== r.sourcePosition || n[20] !== r.targetPosition || n[21] !== i ? (y = [
				r.id,
				i,
				r.sourcePosition,
				r.targetPosition
			], n[18] = r.id, n[19] = r.sourcePosition, n[20] = r.targetPosition, n[21] = i, n[22] = y) : y = n[22], (0, react.useEffect)(v, y), c;
		}
		function Xr(n) {
			let r = (0, import_dist.c)(119), { id: i, onClick: a, onMouseEnter: o, onMouseMove: s, onMouseLeave: c, onContextMenu: l, onDoubleClick: u, nodesDraggable: d, elementsSelectable: f, nodesConnectable: p, nodesFocusable: m, resizeObserver: h, noDragClassName: g, noPanClassName: _, disableKeyboardA11y: v, rfId: y, nodeTypes: b, onError: x } = n, S = Kr(i), { internals: C } = S, w = S.type || `default`, T = b?.[w] || Ar[w];
			T === void 0 && (x?.(`003`, errorMessages.error003(w)), w = `default`, T = b?.default || Ar.default);
			let E = !!(S.draggable || d && S.draggable === void 0), D = !!(S.selectable || f && S.selectable === void 0), O = !!(S.connectable || p && S.connectable === void 0), k = !!(S.focusable || m && S.focusable === void 0), { optionsStore: A, viewportStore: j, nodesStore: M } = $(), N;
			r[0] === S ? N = r[1] : (N = nodeHasDimensions(S), r[0] = S, r[1] = N);
			let P = N, F;
			r[2] !== P || r[3] !== S || r[4] !== w || r[5] !== h ? (F = {
				node: S,
				nodeType: w,
				hasDimensions: P,
				resizeObserver: h
			}, r[2] = P, r[3] = S, r[4] = w, r[5] = h, r[6] = F) : F = r[6];
			let I = Yr(F), L = S.hidden || !E, R;
			r[7] !== i || r[8] !== D || r[9] !== g || r[10] !== S.dragHandle || r[11] !== I || r[12] !== L ? (R = {
				nodeRef: I,
				disabled: L,
				noDragClassName: g,
				handleSelector: S.dragHandle,
				nodeId: i,
				isSelectable: D
			}, r[7] = i, r[8] = D, r[9] = g, r[10] = S.dragHandle, r[11] = I, r[12] = L, r[13] = R) : R = r[13];
			let B = lr(R), V = dr();
			if (S.hidden) return null;
			let H;
			r[14] === S ? H = r[15] : (H = getNodeDimensions(S), r[14] = S, r[15] = H);
			let U = H, W;
			r[16] === S ? W = r[17] : (W = jr(S), r[16] = S, r[17] = W);
			let G = W, K = D || E || a || o || s || c, q;
			r[18] !== C.userNode || r[19] !== o ? (q = o ? (e) => o(e, { ...C.userNode }) : void 0, r[18] = C.userNode, r[19] = o, r[20] = q) : q = r[20];
			let J = q, Y;
			r[21] !== C.userNode || r[22] !== s ? (Y = s ? (e) => s(e, { ...C.userNode }) : void 0, r[21] = C.userNode, r[22] = s, r[23] = Y) : Y = r[23];
			let te = Y, ne;
			r[24] !== C.userNode || r[25] !== c ? (ne = c ? (e) => c(e, { ...C.userNode }) : void 0, r[24] = C.userNode, r[25] = c, r[26] = ne) : ne = r[26];
			let re = ne, ie;
			r[27] !== C.userNode || r[28] !== l ? (ie = l ? (e) => l(e, { ...C.userNode }) : void 0, r[27] = C.userNode, r[28] = l, r[29] = ie) : ie = r[29];
			let ae = ie, oe;
			r[30] !== C.userNode || r[31] !== u ? (oe = u ? (e) => u(e, { ...C.userNode }) : void 0, r[30] = C.userNode, r[31] = u, r[32] = oe) : oe = r[32];
			let se = oe, ce;
			r[33] !== i || r[34] !== C.userNode || r[35] !== E || r[36] !== D || r[37] !== I || r[38] !== M || r[39] !== a || r[40] !== A ? (ce = (e) => {
				let { selectNodesOnDrag: t, nodeDragThreshold: n } = A.getState();
				D && (!t || !E || n > 0) && cr({
					id: i,
					optionsStore: A,
					nodesStore: M,
					nodeRef: I
				}), a && a(e, { ...C.userNode });
			}, r[33] = i, r[34] = C.userNode, r[35] = E, r[36] = D, r[37] = I, r[38] = M, r[39] = a, r[40] = A, r[41] = ce) : ce = r[41];
			let le = ce, ue;
			r[42] !== v || r[43] !== i || r[44] !== C.positionAbsolute || r[45] !== E || r[46] !== D || r[47] !== V || r[48] !== S.selected || r[49] !== I || r[50] !== M || r[51] !== A ? (ue = (e) => {
				if (!(isInputDOMNode(e.nativeEvent) || v)) {
					if (elementSelectionKeys.includes(e.key) && D) {
						let t = e.key === `Escape`;
						cr({
							id: i,
							optionsStore: A,
							nodesStore: M,
							unselect: t,
							nodeRef: I
						});
					} else if (E && S.selected && Object.prototype.hasOwnProperty.call(kr, e.key)) {
						e.preventDefault(), V({
							direction: kr[e.key],
							factor: e.shiftKey ? 4 : 1
						});
						let { ariaLabelConfig: t } = A.getState(), { nodeLookup: n } = M.getState(), r = n.get(i)?.internals.positionAbsolute ?? C.positionAbsolute;
						A.setState({ ariaLiveMessage: t[`node.a11yDescription.ariaLiveMessage`]({
							direction: e.key.replace(`Arrow`, ``).toLowerCase(),
							x: ~~r.x,
							y: ~~r.y
						}) });
					}
				}
			}, r[42] = v, r[43] = i, r[44] = C.positionAbsolute, r[45] = E, r[46] = D, r[47] = V, r[48] = S.selected, r[49] = I, r[50] = M, r[51] = A, r[52] = ue) : ue = r[52];
			let de = ue, fe;
			r[53] !== v || r[54] !== i || r[55] !== S || r[56] !== U || r[57] !== I || r[58] !== A || r[59] !== j ? (fe = () => {
				if (v || !I.current?.matches(`:focus-visible`)) return;
				let { transform: e, width: t, height: n } = j.getState(), { autoPanOnNodeFocus: r, setCenter: a } = A.getState();
				r && (getNodesInside(/* @__PURE__ */ new Map([[i, S]]), {
					x: 0,
					y: 0,
					width: t,
					height: n
				}, e, !0).length > 0 || a(S.position.x + U.width / 2, S.position.y + U.height / 2, { zoom: e[2] }));
			}, r[53] = v, r[54] = i, r[55] = S, r[56] = U, r[57] = I, r[58] = A, r[59] = j, r[60] = fe) : fe = r[60];
			let pe = fe, me = `react-flow__node-${w}`, ge;
			r[61] !== B || r[62] !== C.isParent || r[63] !== E || r[64] !== D || r[65] !== _ || r[66] !== S.className || r[67] !== S.selected || r[68] !== me ? (ge = cc([
				`react-flow__node`,
				me,
				{ [_]: E },
				S.className,
				{
					selected: S.selected,
					selectable: D,
					parent: C.isParent,
					draggable: E,
					dragging: B
				}
			]), r[61] = B, r[62] = C.isParent, r[63] = E, r[64] = D, r[65] = _, r[66] = S.className, r[67] = S.selected, r[68] = me, r[69] = ge) : ge = r[69];
			let _e = `translate(${C.positionAbsolute.x}px,${C.positionAbsolute.y}px)`, ve = K ? `all` : `none`, be = P ? `visible` : `hidden`, xe;
			r[70] !== G || r[71] !== C.z || r[72] !== S.style || r[73] !== _e || r[74] !== ve || r[75] !== be ? (xe = {
				zIndex: C.z,
				transform: _e,
				pointerEvents: ve,
				visibility: be,
				...S.style,
				...G
			}, r[70] = G, r[71] = C.z, r[72] = S.style, r[73] = _e, r[74] = ve, r[75] = be, r[76] = xe) : xe = r[76];
			let Se = `rf__node-${i}`, Ce = k ? de : void 0, we = k ? 0 : void 0, Te = k ? pe : void 0, Ee = S.ariaRole ?? (k ? `group` : void 0), De = v ? void 0 : `${Ut}-${y}`, Oe = S.selected ?? !1, ke = S.deletable ?? !0, Ae;
			r[77] !== T || r[78] !== B || r[79] !== i || r[80] !== C.positionAbsolute.x || r[81] !== C.positionAbsolute.y || r[82] !== C.z || r[83] !== O || r[84] !== E || r[85] !== D || r[86] !== S.data || r[87] !== S.dragHandle || r[88] !== S.parentId || r[89] !== S.sourcePosition || r[90] !== S.targetPosition || r[91] !== U || r[92] !== w || r[93] !== Oe || r[94] !== ke ? (Ae = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(T, {
				id: i,
				data: S.data,
				type: w,
				positionAbsoluteX: C.positionAbsolute.x,
				positionAbsoluteY: C.positionAbsolute.y,
				selected: Oe,
				selectable: D,
				draggable: E,
				deletable: ke,
				isConnectable: O,
				sourcePosition: S.sourcePosition,
				targetPosition: S.targetPosition,
				dragging: B,
				dragHandle: S.dragHandle,
				zIndex: C.z,
				parentId: S.parentId,
				...U
			}), r[77] = T, r[78] = B, r[79] = i, r[80] = C.positionAbsolute.x, r[81] = C.positionAbsolute.y, r[82] = C.z, r[83] = O, r[84] = E, r[85] = D, r[86] = S.data, r[87] = S.dragHandle, r[88] = S.parentId, r[89] = S.sourcePosition, r[90] = S.targetPosition, r[91] = U, r[92] = w, r[93] = Oe, r[94] = ke, r[95] = Ae) : Ae = r[95];
			let je;
			r[96] !== i || r[97] !== Ae ? (je = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(pr, {
				value: i,
				children: Ae
			}), r[96] = i, r[97] = Ae, r[98] = je) : je = r[98];
			let Me;
			return r[99] !== i || r[100] !== S.ariaLabel || r[101] !== S.domAttributes || r[102] !== I || r[103] !== ae || r[104] !== se || r[105] !== J || r[106] !== re || r[107] !== te || r[108] !== le || r[109] !== ge || r[110] !== xe || r[111] !== Se || r[112] !== Ce || r[113] !== we || r[114] !== Te || r[115] !== Ee || r[116] !== De || r[117] !== je ? (Me = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				className: ge,
				ref: I,
				style: xe,
				"data-id": i,
				"data-testid": Se,
				onMouseEnter: J,
				onMouseMove: te,
				onMouseLeave: re,
				onContextMenu: ae,
				onClick: le,
				onDoubleClick: se,
				onKeyDown: Ce,
				tabIndex: we,
				onFocus: Te,
				role: Ee,
				"aria-roledescription": `node`,
				"aria-describedby": De,
				"aria-label": S.ariaLabel,
				...S.domAttributes,
				children: je
			}), r[99] = i, r[100] = S.ariaLabel, r[101] = S.domAttributes, r[102] = I, r[103] = ae, r[104] = se, r[105] = J, r[106] = re, r[107] = te, r[108] = le, r[109] = ge, r[110] = xe, r[111] = Se, r[112] = Ce, r[113] = we, r[114] = Te, r[115] = Ee, r[116] = De, r[117] = je, r[118] = Me) : Me = r[118], Me;
		}
		var Zr = (0, react.memo)(Xr);
		function Qr(t) {
			let n = (0, import_dist.c)(41), r = Q(ni), i = Q(ti), a = Q(ei), o = Q($r), s = Hr(t.onlyRenderVisibleElements), c = Ur(), l;
			if (n[0] !== a || n[1] !== s || n[2] !== r || n[3] !== i || n[4] !== o || n[5] !== t.disableKeyboardA11y || n[6] !== t.noDragClassName || n[7] !== t.noPanClassName || n[8] !== t.nodeExtent || n[9] !== t.nodeTypes || n[10] !== t.nodesDraggable || n[11] !== t.onNodeClick || n[12] !== t.onNodeContextMenu || n[13] !== t.onNodeDoubleClick || n[14] !== t.onNodeMouseEnter || n[15] !== t.onNodeMouseLeave || n[16] !== t.onNodeMouseMove || n[17] !== t.rfId || n[18] !== c) {
				let e;
				n[20] !== a || n[21] !== r || n[22] !== i || n[23] !== o || n[24] !== t.disableKeyboardA11y || n[25] !== t.noDragClassName || n[26] !== t.noPanClassName || n[27] !== t.nodeExtent || n[28] !== t.nodeTypes || n[29] !== t.nodesDraggable || n[30] !== t.onNodeClick || n[31] !== t.onNodeContextMenu || n[32] !== t.onNodeDoubleClick || n[33] !== t.onNodeMouseEnter || n[34] !== t.onNodeMouseLeave || n[35] !== t.onNodeMouseMove || n[36] !== t.rfId || n[37] !== c ? (e = (e) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Zr, {
					id: e,
					nodeTypes: t.nodeTypes,
					nodeExtent: t.nodeExtent,
					onClick: t.onNodeClick,
					onMouseEnter: t.onNodeMouseEnter,
					onMouseMove: t.onNodeMouseMove,
					onMouseLeave: t.onNodeMouseLeave,
					onContextMenu: t.onNodeContextMenu,
					onDoubleClick: t.onNodeDoubleClick,
					noDragClassName: t.noDragClassName,
					noPanClassName: t.noPanClassName,
					rfId: t.rfId,
					disableKeyboardA11y: t.disableKeyboardA11y,
					resizeObserver: c,
					nodesDraggable: t.nodesDraggable ?? !0,
					nodesConnectable: r,
					nodesFocusable: i,
					elementsSelectable: a,
					onError: o
				}, e), n[20] = a, n[21] = r, n[22] = i, n[23] = o, n[24] = t.disableKeyboardA11y, n[25] = t.noDragClassName, n[26] = t.noPanClassName, n[27] = t.nodeExtent, n[28] = t.nodeTypes, n[29] = t.nodesDraggable, n[30] = t.onNodeClick, n[31] = t.onNodeContextMenu, n[32] = t.onNodeDoubleClick, n[33] = t.onNodeMouseEnter, n[34] = t.onNodeMouseLeave, n[35] = t.onNodeMouseMove, n[36] = t.rfId, n[37] = c, n[38] = e) : e = n[38], l = s.map(e), n[0] = a, n[1] = s, n[2] = r, n[3] = i, n[4] = o, n[5] = t.disableKeyboardA11y, n[6] = t.noDragClassName, n[7] = t.noPanClassName, n[8] = t.nodeExtent, n[9] = t.nodeTypes, n[10] = t.nodesDraggable, n[11] = t.onNodeClick, n[12] = t.onNodeContextMenu, n[13] = t.onNodeDoubleClick, n[14] = t.onNodeMouseEnter, n[15] = t.onNodeMouseLeave, n[16] = t.onNodeMouseMove, n[17] = t.rfId, n[18] = c, n[19] = l;
			} else l = n[19];
			let u;
			return n[39] === l ? u = n[40] : (u = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				className: `react-flow__nodes`,
				style: Kn,
				children: l
			}), n[39] = l, n[40] = u), u;
		}
		function $r(e) {
			return e.onError;
		}
		function ei(e) {
			return e.elementsSelectable;
		}
		function ti(e) {
			return e.nodesFocusable;
		}
		function ni(e) {
			return e.nodesConnectable;
		}
		Qr.displayName = `NodeRenderer`;
		const ri = (0, react.memo)(Qr);
		function ii(t) {
			let n = (0, import_dist.c)(8), r;
			n[0] === t ? r = n[1] : (r = (e) => t ? e : void 0, n[0] = t, n[1] = r);
			let i = Ft(r), a;
			n[2] === t ? a = n[3] : (a = (e) => t ? e : void 0, n[2] = t, n[3] = a);
			let o = Lt(a), s;
			return n[4] !== o || n[5] !== t || n[6] !== i ? (s = (e) => {
				if (!t) return e.edges.map(ai);
				let n = [];
				if (i.width && i.height) for (let t of e.edges) {
					let e = o.nodeLookup.get(t.source), r = o.nodeLookup.get(t.target);
					e && r && isEdgeVisible({
						sourceNode: e,
						targetNode: r,
						width: i.width,
						height: i.height,
						transform: i.transform
					}) && n.push(t.id);
				}
				return n;
			}, n[4] = o, n[5] = t, n[6] = i, n[7] = s) : s = n[7], Rt(Mt(s));
		}
		function ai(e) {
			return e.id;
		}
		const oi = (t) => {
			let n = (0, import_dist.c)(5), { color: r, strokeWidth: i } = t, a = r === void 0 ? `none` : r, o = i === void 0 ? 1 : i, s;
			n[0] === a ? s = n[1] : (s = a && { stroke: a }, n[0] = a, n[1] = s);
			let c;
			if (n[2] !== o || n[3] !== s) {
				let e = {
					strokeWidth: o,
					...s
				};
				c = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`polyline`, {
					className: `arrow`,
					style: e,
					strokeLinecap: `round`,
					fill: `none`,
					strokeLinejoin: `round`,
					points: `-5,-4 0,0 -5,4`
				}), n[2] = o, n[3] = s, n[4] = c;
			} else c = n[4];
			return c;
		};
		const si = (t) => {
			let n = (0, import_dist.c)(5), { color: r, strokeWidth: i } = t, a = r === void 0 ? `none` : r, o = i === void 0 ? 1 : i, s;
			n[0] === a ? s = n[1] : (s = a && {
				stroke: a,
				fill: a
			}, n[0] = a, n[1] = s);
			let c;
			if (n[2] !== o || n[3] !== s) {
				let e = {
					strokeWidth: o,
					...s
				};
				c = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`polyline`, {
					className: `arrowclosed`,
					style: e,
					strokeLinecap: `round`,
					strokeLinejoin: `round`,
					points: `-5,-4 0,0 -5,4 -5,-4`
				}), n[2] = o, n[3] = s, n[4] = c;
			} else c = n[4];
			return c;
		};
		const ci = {
			[MarkerType.Arrow]: oi,
			[MarkerType.ArrowClosed]: si
		};
		const li = (t) => {
			let n = (0, import_dist.c)(11), { id: r, type: i, color: a, width: o, height: s, markerUnits: c, strokeWidth: l, orient: u, onError: d } = t, f = o === void 0 ? 12.5 : o, p = s === void 0 ? 12.5 : s, m = c === void 0 ? `strokeWidth` : c, h = u === void 0 ? `auto-start-reverse` : u;
			if (!Object.hasOwn(ci, i)) return d?.(`009`, errorMessages.error009(i)), null;
			let g = ci[i], _ = `${f}`, v = `${p}`, y;
			n[0] !== g || n[1] !== a || n[2] !== l ? (y = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(g, {
				color: a,
				strokeWidth: l
			}), n[0] = g, n[1] = a, n[2] = l, n[3] = y) : y = n[3];
			let b;
			return n[4] !== r || n[5] !== m || n[6] !== h || n[7] !== _ || n[8] !== v || n[9] !== y ? (b = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`marker`, {
				className: `react-flow__arrowhead`,
				id: r,
				markerWidth: _,
				markerHeight: v,
				viewBox: `-10 -10 20 20`,
				markerUnits: m,
				orient: h,
				refX: `0`,
				refY: `0`,
				children: y
			}), n[4] = r, n[5] = m, n[6] = h, n[7] = _, n[8] = v, n[9] = y, n[10] = b) : b = n[10], b;
		};
		const ui = (t) => {
			let n = (0, import_dist.c)(18), { defaultColor: r, rfId: i, onError: a } = t, o = Q(fi), { edges: s } = Rt(), c, l, u, d;
			if (n[0] !== r || n[1] !== o?.markerEnd || n[2] !== o?.markerStart || n[3] !== s || n[4] !== a || n[5] !== i) {
				d = Symbol.for(`react.early_return_sentinel`);
				bb0: {
					let e = createMarkerIds(s, {
						id: i,
						defaultColor: r,
						defaultMarkerStart: o?.markerStart,
						defaultMarkerEnd: o?.markerEnd
					});
					if (!e.length) {
						d = null;
						break bb0;
					}
					l = `react-flow__marker`, u = `true`;
					let t;
					n[10] === a ? t = n[11] : (t = (e) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(li, {
						id: e.id,
						type: e.type,
						color: e.color,
						width: e.width,
						height: e.height,
						markerUnits: e.markerUnits,
						strokeWidth: e.strokeWidth,
						orient: e.orient,
						onError: a
					}, e.id), n[10] = a, n[11] = t), c = e.map(t);
				}
				n[0] = r, n[1] = o?.markerEnd, n[2] = o?.markerStart, n[3] = s, n[4] = a, n[5] = i, n[6] = c, n[7] = l, n[8] = u, n[9] = d;
			} else c = n[6], l = n[7], u = n[8], d = n[9];
			if (d !== Symbol.for(`react.early_return_sentinel`)) return d;
			let f;
			n[12] === c ? f = n[13] : (f = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`defs`, { children: c }), n[12] = c, n[13] = f);
			let p;
			return n[14] !== l || n[15] !== u || n[16] !== f ? (p = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`svg`, {
				className: l,
				"aria-hidden": u,
				children: f
			}), n[14] = l, n[15] = u, n[16] = f, n[17] = p) : p = n[17], p;
		};
		ui.displayName = `MarkerDefinitions`;
		var di = (0, react.memo)(ui);
		function fi(e) {
			return e.defaultEdgeOptions;
		}
		function mi(t) {
			let n = (0, import_dist.c)(6), { optionsStore: r, edgesStore: i } = $(), a;
			n[0] !== t || n[1] !== r ? (a = (e) => r.getState().pubSub.subscribeToEdge(t, e), n[0] = t, n[1] = r, n[2] = a) : a = n[2];
			let o = a, s;
			n[3] !== i || n[4] !== t ? (s = () => i.getState().edgeLookup.get(t), n[3] = i, n[4] = t, n[5] = s) : s = n[5];
			let c = s;
			return (0, react.useSyncExternalStore)(o, c, c);
		}
		const hi = [2, 4];
		function gi(n) {
			let r = (0, import_dist.c)(37), i, a, o, s, c, l, u, d, f, p, m;
			r[0] === n ? (i = r[1], a = r[2], o = r[3], s = r[4], c = r[5], l = r[6], u = r[7], d = r[8], f = r[9], p = r[10], m = r[11]) : ({x: p, y: m, label: o, labelStyle: c, labelShowBg: u, labelBgStyle: s, labelBgPadding: d, labelBgBorderRadius: f, children: i, className: a, ...l} = n, r[0] = n, r[1] = i, r[2] = a, r[3] = o, r[4] = s, r[5] = c, r[6] = l, r[7] = u, r[8] = d, r[9] = f, r[10] = p, r[11] = m);
			let h = u === void 0 || u, g = d === void 0 ? hi : d, _ = f === void 0 ? 2 : f, v;
			r[12] === Symbol.for(`react.memo_cache_sentinel`) ? (v = {
				x: 1,
				y: 0,
				width: 0,
				height: 0
			}, r[12] = v) : v = r[12];
			let [y, b] = (0, react.useState)(v), x;
			r[13] === a ? x = r[14] : (x = cc([`react-flow__edge-textwrapper`, a]), r[13] = a, r[14] = x);
			let S = x, C = (0, react.useRef)(null), w;
			r[15] === Symbol.for(`react.memo_cache_sentinel`) ? (w = () => {
				if (C.current) {
					let e = C.current.getBBox();
					b({
						x: e.x,
						y: e.y,
						width: e.width,
						height: e.height
					});
				}
			}, r[15] = w) : w = r[15];
			let T;
			if (r[16] === o ? T = r[17] : (T = [o], r[16] = o, r[17] = T), (0, react.useEffect)(w, T), !o) return null;
			let E = `translate(${p - y.width / 2} ${m - y.height / 2})`, D = y.width ? `visible` : `hidden`, O;
			r[18] !== y.height || r[19] !== y.width || r[20] !== _ || r[21] !== g || r[22] !== s || r[23] !== h ? (O = h && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`rect`, {
				width: y.width + 2 * g[0],
				x: -g[0],
				y: -g[1],
				height: y.height + 2 * g[1],
				className: `react-flow__edge-textbg`,
				style: s,
				rx: _,
				ry: _
			}), r[18] = y.height, r[19] = y.width, r[20] = _, r[21] = g, r[22] = s, r[23] = h, r[24] = O) : O = r[24];
			let k = y.height / 2, A;
			r[25] !== o || r[26] !== c || r[27] !== k ? (A = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`text`, {
				className: `react-flow__edge-text`,
				y: k,
				dy: `0.3em`,
				ref: C,
				style: c,
				children: o
			}), r[25] = o, r[26] = c, r[27] = k, r[28] = A) : A = r[28];
			let j;
			return r[29] !== i || r[30] !== S || r[31] !== l || r[32] !== O || r[33] !== A || r[34] !== E || r[35] !== D ? (j = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(`g`, {
				transform: E,
				className: S,
				visibility: D,
				...l,
				children: [
					O,
					A,
					i
				]
			}), r[29] = i, r[30] = S, r[31] = l, r[32] = O, r[33] = A, r[34] = E, r[35] = D, r[36] = j) : j = r[36], j;
		}
		gi.displayName = `EdgeText`;
		const _i = (0, react.memo)(gi);
		function vi(n) {
			let r = (0, import_dist.c)(36), i, a, o, s, c, l, u, d, f, p, m, h, g, _;
			if (r[0] !== n) {
				let { path: e, labelX: v, labelY: y, label: b, labelStyle: x, labelShowBg: S, labelBgStyle: C, labelBgPadding: w, labelBgBorderRadius: T, interactionWidth: E, ...D } = n;
				p = e, d = v, f = y, a = b, u = x, l = S, c = C, s = w, o = T, i = E === void 0 ? 20 : E, m = D, h = p, g = `none`, _ = cc([`react-flow__edge-path`, D.className]), r[0] = n, r[1] = i, r[2] = a, r[3] = o, r[4] = s, r[5] = c, r[6] = l, r[7] = u, r[8] = d, r[9] = f, r[10] = p, r[11] = m, r[12] = h, r[13] = g, r[14] = _;
			} else i = r[1], a = r[2], o = r[3], s = r[4], c = r[5], l = r[6], u = r[7], d = r[8], f = r[9], p = r[10], m = r[11], h = r[12], g = r[13], _ = r[14];
			let v;
			r[15] !== m || r[16] !== h || r[17] !== g || r[18] !== _ ? (v = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, {
				...m,
				d: h,
				fill: g,
				className: _
			}), r[15] = m, r[16] = h, r[17] = g, r[18] = _, r[19] = v) : v = r[19];
			let y;
			r[20] !== i || r[21] !== p ? (y = i ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, {
				d: p,
				fill: `none`,
				strokeOpacity: 0,
				strokeWidth: i,
				className: `react-flow__edge-interaction`
			}) : null, r[20] = i, r[21] = p, r[22] = y) : y = r[22];
			let b;
			r[23] !== a || r[24] !== o || r[25] !== s || r[26] !== c || r[27] !== l || r[28] !== u || r[29] !== d || r[30] !== f ? (b = a && isNumeric(d) && isNumeric(f) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(_i, {
				x: d,
				y: f,
				label: a,
				labelStyle: u,
				labelShowBg: l,
				labelBgStyle: c,
				labelBgPadding: s,
				labelBgBorderRadius: o
			}) : null, r[23] = a, r[24] = o, r[25] = s, r[26] = c, r[27] = l, r[28] = u, r[29] = d, r[30] = f, r[31] = b) : b = r[31];
			let x;
			return r[32] !== v || r[33] !== y || r[34] !== b ? (x = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				v,
				y,
				b
			] }), r[32] = v, r[33] = y, r[34] = b, r[35] = x) : x = r[35], x;
		}
		function yi({ pos: e, x1: t, y1: n, x2: r, y2: i }) {
			return e === Position.Left || e === Position.Right ? [.5 * (t + r), n] : [t, .5 * (n + i)];
		}
		function bi({ sourceX: e, sourceY: t, sourcePosition: n = Position.Bottom, targetX: r, targetY: i, targetPosition: a = Position.Top }) {
			let [o, s] = yi({
				pos: n,
				x1: e,
				y1: t,
				x2: r,
				y2: i
			}), [c, l] = yi({
				pos: a,
				x1: r,
				y1: i,
				x2: e,
				y2: t
			}), [u, d, f, p] = getBezierEdgeCenter({
				sourceX: e,
				sourceY: t,
				targetX: r,
				targetY: i,
				sourceControlX: o,
				sourceControlY: s,
				targetControlX: c,
				targetControlY: l
			});
			return [
				`M${e},${t} C${o},${s} ${c},${l} ${r},${i}`,
				u,
				d,
				f,
				p
			];
		}
		function xi(t) {
			function n(n) {
				let r = (0, import_dist.c)(22), { id: i, sourceX: a, sourceY: o, targetX: s, targetY: c, sourcePosition: l, targetPosition: u, label: d, labelStyle: f, labelShowBg: p, labelBgStyle: m, labelBgPadding: h, labelBgBorderRadius: g, style: _, markerEnd: v, markerStart: y, interactionWidth: b } = n, x;
				r[0] !== l || r[1] !== a || r[2] !== o || r[3] !== u || r[4] !== s || r[5] !== c ? (x = bi({
					sourceX: a,
					sourceY: o,
					sourcePosition: l,
					targetX: s,
					targetY: c,
					targetPosition: u
				}), r[0] = l, r[1] = a, r[2] = o, r[3] = u, r[4] = s, r[5] = c, r[6] = x) : x = r[6];
				let [S, C, w] = x, T = t.isInternal ? void 0 : i, E;
				return r[7] !== T || r[8] !== b || r[9] !== d || r[10] !== g || r[11] !== h || r[12] !== m || r[13] !== p || r[14] !== f || r[15] !== C || r[16] !== w || r[17] !== v || r[18] !== y || r[19] !== S || r[20] !== _ ? (E = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(vi, {
					id: T,
					path: S,
					labelX: C,
					labelY: w,
					label: d,
					labelStyle: f,
					labelShowBg: p,
					labelBgStyle: m,
					labelBgPadding: h,
					labelBgBorderRadius: g,
					style: _,
					markerEnd: v,
					markerStart: y,
					interactionWidth: b
				}), r[7] = T, r[8] = b, r[9] = d, r[10] = g, r[11] = h, r[12] = m, r[13] = p, r[14] = f, r[15] = C, r[16] = w, r[17] = v, r[18] = y, r[19] = S, r[20] = _, r[21] = E) : E = r[21], E;
			}
			return n.displayName = t.isInternal ? `SimpleBezierEdgeInternal` : `SimpleBezierEdge`, (0, react.memo)(n);
		}
		xi({ isInternal: !1 });
		const Ci = xi({ isInternal: !0 });
		function wi(t) {
			function n(n) {
				let r = (0, import_dist.c)(25), { id: i, sourceX: a, sourceY: o, targetX: s, targetY: c, label: l, labelStyle: u, labelShowBg: d, labelBgStyle: f, labelBgPadding: p, labelBgBorderRadius: m, style: g, sourcePosition: _, targetPosition: v, markerEnd: y, markerStart: b, pathOptions: x, interactionWidth: S } = n, C = _ === void 0 ? Position.Bottom : _, w = v === void 0 ? Position.Top : v, T = x?.borderRadius, E = x?.offset, D = x?.stepPosition, O;
				r[0] !== C || r[1] !== a || r[2] !== o || r[3] !== T || r[4] !== E || r[5] !== D || r[6] !== w || r[7] !== s || r[8] !== c ? (O = getSmoothStepPath({
					sourceX: a,
					sourceY: o,
					sourcePosition: C,
					targetX: s,
					targetY: c,
					targetPosition: w,
					borderRadius: T,
					offset: E,
					stepPosition: D
				}), r[0] = C, r[1] = a, r[2] = o, r[3] = T, r[4] = E, r[5] = D, r[6] = w, r[7] = s, r[8] = c, r[9] = O) : O = r[9];
				let [k, A, j] = O, M = t.isInternal ? void 0 : i, N;
				return r[10] !== M || r[11] !== S || r[12] !== l || r[13] !== m || r[14] !== p || r[15] !== f || r[16] !== d || r[17] !== u || r[18] !== A || r[19] !== j || r[20] !== y || r[21] !== b || r[22] !== k || r[23] !== g ? (N = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(vi, {
					id: M,
					path: k,
					labelX: A,
					labelY: j,
					label: l,
					labelStyle: u,
					labelShowBg: d,
					labelBgStyle: f,
					labelBgPadding: p,
					labelBgBorderRadius: m,
					style: g,
					markerEnd: y,
					markerStart: b,
					interactionWidth: S
				}), r[10] = M, r[11] = S, r[12] = l, r[13] = m, r[14] = p, r[15] = f, r[16] = d, r[17] = u, r[18] = A, r[19] = j, r[20] = y, r[21] = b, r[22] = k, r[23] = g, r[24] = N) : N = r[24], N;
			}
			return n.displayName = t.isInternal ? `SmoothStepEdgeInternal` : `SmoothStepEdge`, (0, react.memo)(n);
		}
		const Ti = wi({ isInternal: !1 });
		const Ei = wi({ isInternal: !0 });
		function Di(t) {
			function n(n) {
				let r = (0, import_dist.c)(9), i, a;
				r[0] === n ? (i = r[1], a = r[2]) : ({id: i, ...a} = n, r[0] = n, r[1] = i, r[2] = a);
				let o = t.isInternal ? void 0 : i, s = a.pathOptions?.offset, c;
				r[3] === s ? c = r[4] : (c = {
					borderRadius: 0,
					offset: s
				}, r[3] = s, r[4] = c);
				let l;
				return r[5] !== o || r[6] !== a || r[7] !== c ? (l = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Ti, {
					...a,
					id: o,
					pathOptions: c
				}), r[5] = o, r[6] = a, r[7] = c, r[8] = l) : l = r[8], l;
			}
			return n.displayName = t.isInternal ? `StepEdgeInternal` : `StepEdge`, (0, react.memo)(n);
		}
		Di({ isInternal: !1 });
		const ki = Di({ isInternal: !0 });
		function Ai(t) {
			function n(n) {
				let r = (0, import_dist.c)(20), { id: i, sourceX: a, sourceY: o, targetX: s, targetY: c, label: l, labelStyle: u, labelShowBg: d, labelBgStyle: f, labelBgPadding: p, labelBgBorderRadius: m, style: h, markerEnd: g, markerStart: _, interactionWidth: v } = n, y;
				r[0] !== a || r[1] !== o || r[2] !== s || r[3] !== c ? (y = getStraightPath({
					sourceX: a,
					sourceY: o,
					targetX: s,
					targetY: c
				}), r[0] = a, r[1] = o, r[2] = s, r[3] = c, r[4] = y) : y = r[4];
				let [b, x, S] = y, C = t.isInternal ? void 0 : i, w;
				return r[5] !== C || r[6] !== v || r[7] !== l || r[8] !== m || r[9] !== p || r[10] !== f || r[11] !== d || r[12] !== u || r[13] !== x || r[14] !== S || r[15] !== g || r[16] !== _ || r[17] !== b || r[18] !== h ? (w = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(vi, {
					id: C,
					path: b,
					labelX: x,
					labelY: S,
					label: l,
					labelStyle: u,
					labelShowBg: d,
					labelBgStyle: f,
					labelBgPadding: p,
					labelBgBorderRadius: m,
					style: h,
					markerEnd: g,
					markerStart: _,
					interactionWidth: v
				}), r[5] = C, r[6] = v, r[7] = l, r[8] = m, r[9] = p, r[10] = f, r[11] = d, r[12] = u, r[13] = x, r[14] = S, r[15] = g, r[16] = _, r[17] = b, r[18] = h, r[19] = w) : w = r[19], w;
			}
			return n.displayName = t.isInternal ? `StraightEdgeInternal` : `StraightEdge`, (0, react.memo)(n);
		}
		Ai({ isInternal: !1 });
		const Mi = Ai({ isInternal: !0 });
		function Ni(t) {
			function n(n) {
				let r = (0, import_dist.c)(23), { id: i, sourceX: a, sourceY: o, targetX: s, targetY: c, sourcePosition: l, targetPosition: u, label: d, labelStyle: f, labelShowBg: p, labelBgStyle: m, labelBgPadding: g, labelBgBorderRadius: _, style: v, markerEnd: y, markerStart: b, pathOptions: x, interactionWidth: S } = n, C = l === void 0 ? Position.Bottom : l, w = u === void 0 ? Position.Top : u, T = x?.curvature, E;
				r[0] !== C || r[1] !== a || r[2] !== o || r[3] !== T || r[4] !== w || r[5] !== s || r[6] !== c ? (E = getBezierPath({
					sourceX: a,
					sourceY: o,
					sourcePosition: C,
					targetX: s,
					targetY: c,
					targetPosition: w,
					curvature: T
				}), r[0] = C, r[1] = a, r[2] = o, r[3] = T, r[4] = w, r[5] = s, r[6] = c, r[7] = E) : E = r[7];
				let [D, O, k] = E, A = t.isInternal ? void 0 : i, j;
				return r[8] !== A || r[9] !== S || r[10] !== d || r[11] !== _ || r[12] !== g || r[13] !== m || r[14] !== p || r[15] !== f || r[16] !== O || r[17] !== k || r[18] !== y || r[19] !== b || r[20] !== D || r[21] !== v ? (j = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(vi, {
					id: A,
					path: D,
					labelX: O,
					labelY: k,
					label: d,
					labelStyle: f,
					labelShowBg: p,
					labelBgStyle: m,
					labelBgPadding: g,
					labelBgBorderRadius: _,
					style: v,
					markerEnd: y,
					markerStart: b,
					interactionWidth: S
				}), r[8] = A, r[9] = S, r[10] = d, r[11] = _, r[12] = g, r[13] = m, r[14] = p, r[15] = f, r[16] = O, r[17] = k, r[18] = y, r[19] = b, r[20] = D, r[21] = v, r[22] = j) : j = r[22], j;
			}
			return n.displayName = t.isInternal ? `BezierEdgeInternal` : `BezierEdge`, (0, react.memo)(n);
		}
		Ni({ isInternal: !1 });
		const Fi = {
			default: Ni({ isInternal: !0 }),
			straight: Mi,
			step: ki,
			smoothstep: Ei,
			simplebezier: Ci
		};
		const Ii = {
			sourceX: null,
			sourceY: null,
			targetX: null,
			targetY: null,
			sourcePosition: null,
			targetPosition: null,
			zIndex: void 0
		};
		const Li = (e, t, n) => n === Position.Left ? e - t : n === Position.Right ? e + t : e;
		const Ri = (e, t, n) => n === Position.Top ? e - t : n === Position.Bottom ? e + t : e;
		const zi = `react-flow__edgeupdater`;
		function Bi(n) {
			let r = (0, import_dist.c)(18), { position: i, centerX: a, centerY: o, radius: s, onMouseDown: c, onMouseEnter: l, onMouseOut: u, type: d } = n, f = s === void 0 ? 10 : s, p = `${zi}-${d}`, m;
			r[0] === p ? m = r[1] : (m = cc([zi, p]), r[0] = p, r[1] = m);
			let h;
			r[2] !== a || r[3] !== i || r[4] !== f ? (h = Li(a, f, i), r[2] = a, r[3] = i, r[4] = f, r[5] = h) : h = r[5];
			let g;
			r[6] !== o || r[7] !== i || r[8] !== f ? (g = Ri(o, f, i), r[6] = o, r[7] = i, r[8] = f, r[9] = g) : g = r[9];
			let _;
			return r[10] !== c || r[11] !== l || r[12] !== u || r[13] !== f || r[14] !== m || r[15] !== h || r[16] !== g ? (_ = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`circle`, {
				onMouseDown: c,
				onMouseEnter: l,
				onMouseOut: u,
				className: m,
				cx: h,
				cy: g,
				r: f,
				stroke: `transparent`,
				fill: `transparent`
			}), r[10] = c, r[11] = l, r[12] = u, r[13] = f, r[14] = m, r[15] = h, r[16] = g, r[17] = _) : _ = r[17], _;
		}
		function Vi(t) {
			let n = (0, import_dist.c)(43), { isReconnectable: r, reconnectRadius: i, edge: a, sourceX: o, sourceY: s, targetX: c, targetY: l, sourcePosition: u, targetPosition: d, onReconnect: f, onReconnectStart: p, onReconnectEnd: m, setReconnecting: h, setUpdateHover: g } = t, { optionsStore: _, viewportStore: v, connectionStore: y, nodesStore: b } = $(), S;
			n[0] !== y || n[1] !== a || n[2] !== b || n[3] !== f || n[4] !== m || n[5] !== p || n[6] !== _ || n[7] !== h || n[8] !== v ? (S = (e, t) => {
				if (e.button !== 0) return;
				let { autoPanOnConnect: n, domNode: r, connectionMode: i, connectionRadius: o, onConnectStart: s, cancelConnection: c, rfId: l, panBy: u, updateConnection: d } = _.getState(), { nodeLookup: g } = b.getState(), S = t.type === `target`;
				XYHandle.onPointerDown(e.nativeEvent, {
					autoPanOnConnect: n,
					connectionMode: i,
					connectionRadius: o,
					domNode: r,
					handleId: t.id,
					nodeId: t.nodeId,
					nodeLookup: g,
					isTarget: S,
					edgeUpdaterType: t.type,
					lib: `react`,
					flowId: l,
					cancelConnection: c,
					panBy: u,
					isValidConnection: (...e) => {
						let t = e;
						return _.getState().isValidConnection?.(...t) ?? !0;
					},
					onConnect: (e) => f?.(a, e),
					onConnectStart: (n, r) => {
						h(!0), p?.(e, a, t.type), s?.(n, r);
					},
					onConnectEnd: (...e) => {
						let t = e;
						return _.getState().onConnectEnd?.(...t);
					},
					onReconnectEnd: (e, n) => {
						h(!1), m?.(e, a, t.type, n);
					},
					updateConnection: d,
					getTransform: () => v.getState().transform,
					getFromHandle: () => y.getState().connection.fromHandle,
					dragThreshold: _.getState().connectionDragThreshold,
					handleDomNode: e.currentTarget
				});
			}, n[0] = y, n[1] = a, n[2] = b, n[3] = f, n[4] = m, n[5] = p, n[6] = _, n[7] = h, n[8] = v, n[9] = S) : S = n[9];
			let C = S, w;
			n[10] !== a.target || n[11] !== a.targetHandle || n[12] !== C ? (w = (e) => C(e, {
				nodeId: a.target,
				id: a.targetHandle ?? null,
				type: `target`
			}), n[10] = a.target, n[11] = a.targetHandle, n[12] = C, n[13] = w) : w = n[13];
			let T = w, E;
			n[14] !== a.source || n[15] !== a.sourceHandle || n[16] !== C ? (E = (e) => C(e, {
				nodeId: a.source,
				id: a.sourceHandle ?? null,
				type: `source`
			}), n[14] = a.source, n[15] = a.sourceHandle, n[16] = C, n[17] = E) : E = n[17];
			let D = E, O;
			n[18] === g ? O = n[19] : (O = () => g(!0), n[18] = g, n[19] = O);
			let k = O, A;
			n[20] === g ? A = n[21] : (A = () => g(!1), n[20] = g, n[21] = A);
			let j = A, M;
			n[22] !== r || n[23] !== k || n[24] !== j || n[25] !== T || n[26] !== i || n[27] !== u || n[28] !== o || n[29] !== s ? (M = (r === !0 || r === `source`) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Bi, {
				position: u,
				centerX: o,
				centerY: s,
				radius: i,
				onMouseDown: T,
				onMouseEnter: k,
				onMouseOut: j,
				type: `source`
			}), n[22] = r, n[23] = k, n[24] = j, n[25] = T, n[26] = i, n[27] = u, n[28] = o, n[29] = s, n[30] = M) : M = n[30];
			let N;
			n[31] !== r || n[32] !== k || n[33] !== j || n[34] !== D || n[35] !== i || n[36] !== d || n[37] !== c || n[38] !== l ? (N = (r === !0 || r === `target`) && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Bi, {
				position: d,
				centerX: c,
				centerY: l,
				radius: i,
				onMouseDown: D,
				onMouseEnter: k,
				onMouseOut: j,
				type: `target`
			}), n[31] = r, n[32] = k, n[33] = j, n[34] = D, n[35] = i, n[36] = d, n[37] = c, n[38] = l, n[39] = N) : N = n[39];
			let P;
			return n[40] !== M || n[41] !== N ? (P = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [M, N] }), n[40] = M, n[41] = N, n[42] = P) : P = n[42], P;
		}
		function Hi(n) {
			let r = (0, import_dist.c)(110), { id: i, edgesFocusable: a, edgesReconnectable: o, elementsSelectable: s, onClick: c, onDoubleClick: l, onContextMenu: u, onMouseEnter: d, onMouseMove: f, onMouseLeave: p, reconnectRadius: m, onReconnect: h, onReconnectStart: g, onReconnectEnd: _, rfId: v, edgeTypes: y, noPanClassName: b, onError: x, disableKeyboardA11y: S, connectionMode: C, elevateEdgesOnSelect: w, zIndexMode: T, defaultEdgeOptions: E } = n, D = mi(i);
			D = E ? {
				...E,
				...D
			} : D;
			let O = D.type || `default`, k = y?.[O] || Fi[O];
			k === void 0 && (x?.(`011`, errorMessages.error011(O)), O = `default`, k = y?.default || Fi.default);
			let A = !!(D.focusable || a && D.focusable === void 0), j = h !== void 0 && (D.reconnectable || o && D.reconnectable === void 0), M = !!(D.selectable || s && D.selectable === void 0), N = (0, react.useRef)(null), [P, F] = (0, react.useState)(!1), [I, L] = (0, react.useState)(!1), { optionsStore: R } = $(), B = Kr(D.source), V = Kr(D.target), H = D.zIndex, U;
			bb0: {
				if (!B || !V) {
					U = Ii;
					break bb0;
				}
				let e = D.sourceHandle || null, t = D.targetHandle || null, n;
				r[0] !== C || r[1] !== i || r[2] !== x || r[3] !== B || r[4] !== e || r[5] !== t || r[6] !== V ? (n = getEdgePosition({
					id: i,
					sourceNode: B,
					targetNode: V,
					sourceHandle: e,
					targetHandle: t,
					connectionMode: C,
					onError: x
				}), r[0] = C, r[1] = i, r[2] = x, r[3] = B, r[4] = e, r[5] = t, r[6] = V, r[7] = n) : n = r[7];
				let a = n, o;
				r[8] !== D.selected || r[9] !== D.zIndex || r[10] !== w || r[11] !== B || r[12] !== V || r[13] !== T ? (o = getElevatedEdgeZIndex({
					selected: D.selected,
					zIndex: D.zIndex,
					sourceNode: B,
					targetNode: V,
					elevateOnSelect: w,
					zIndexMode: T
				}), r[8] = D.selected, r[9] = D.zIndex, r[10] = w, r[11] = B, r[12] = V, r[13] = T, r[14] = o) : o = r[14];
				let s = o, c = a || Ii, l;
				r[15] !== c || r[16] !== s ? (l = {
					...c,
					zIndex: s
				}, r[15] = c, r[16] = s, r[17] = l) : l = r[17], U = l;
			}
			let { zIndex: W, sourceX: G, sourceY: K, targetX: q, targetY: J, sourcePosition: Y, targetPosition: te } = U, ne = W === void 0 ? H : W, re;
			r[18] !== D.markerStart || r[19] !== v ? (re = D.markerStart ? `url('#${getMarkerId(D.markerStart, v)}')` : void 0, r[18] = D.markerStart, r[19] = v, r[20] = re) : re = r[20];
			let ae = re, oe;
			r[21] !== D.markerEnd || r[22] !== v ? (oe = D.markerEnd ? `url('#${getMarkerId(D.markerEnd, v)}')` : void 0, r[21] = D.markerEnd, r[22] = v, r[23] = oe) : oe = r[23];
			let se = oe;
			if (D.hidden || G === null || K === null || q === null || J === null) return null;
			let le;
			r[24] !== D || r[25] !== i || r[26] !== M || r[27] !== c || r[28] !== R ? (le = (e) => {
				let { addSelectedEdges: t, unselectNodesAndEdges: n, multiSelectionActive: r, nodesSelectionActive: a } = R.getState();
				M && (a && R.setState({ nodesSelectionActive: !1 }), D.selected && r ? (n({
					nodes: [],
					edges: [D]
				}), N.current?.blur()) : t([i])), c && c(e, D);
			}, r[24] = D, r[25] = i, r[26] = M, r[27] = c, r[28] = R, r[29] = le) : le = r[29];
			let ue = le, de;
			r[30] !== D || r[31] !== l ? (de = l ? (e) => {
				l(e, { ...D });
			} : void 0, r[30] = D, r[31] = l, r[32] = de) : de = r[32];
			let fe = de, pe;
			r[33] !== D || r[34] !== u ? (pe = u ? (e) => {
				u(e, { ...D });
			} : void 0, r[33] = D, r[34] = u, r[35] = pe) : pe = r[35];
			let he = pe, ge;
			r[36] !== D || r[37] !== d ? (ge = d ? (e) => {
				d(e, { ...D });
			} : void 0, r[36] = D, r[37] = d, r[38] = ge) : ge = r[38];
			let _e = ge, ve;
			r[39] !== D || r[40] !== f ? (ve = f ? (e) => {
				f(e, { ...D });
			} : void 0, r[39] = D, r[40] = f, r[41] = ve) : ve = r[41];
			let ye = ve, be;
			r[42] !== D || r[43] !== p ? (be = p ? (e) => {
				p(e, { ...D });
			} : void 0, r[42] = D, r[43] = p, r[44] = be) : be = r[44];
			let xe = be, Se;
			r[45] !== S || r[46] !== D || r[47] !== i || r[48] !== M || r[49] !== R ? (Se = (e) => {
				if (!S && elementSelectionKeys.includes(e.key) && M) {
					let { unselectNodesAndEdges: t, addSelectedEdges: n } = R.getState();
					e.key === `Escape` ? (N.current?.blur(), t({ edges: [D] })) : n([i]);
				}
			}, r[45] = S, r[46] = D, r[47] = i, r[48] = M, r[49] = R, r[50] = Se) : Se = r[50];
			let Ce = Se, we;
			r[51] === ne ? we = r[52] : (we = { zIndex: ne }, r[51] = ne, r[52] = we);
			let Te = `react-flow__edge-${O}`, Ee = !M && !c, De;
			r[53] !== D.animated || r[54] !== D.className || r[55] !== D.selected || r[56] !== M || r[57] !== b || r[58] !== Te || r[59] !== Ee || r[60] !== P ? (De = cc([
				`react-flow__edge`,
				Te,
				D.className,
				b,
				{
					selected: D.selected,
					animated: D.animated,
					inactive: Ee,
					updating: P,
					selectable: M
				}
			]), r[53] = D.animated, r[54] = D.className, r[55] = D.selected, r[56] = M, r[57] = b, r[58] = Te, r[59] = Ee, r[60] = P, r[61] = De) : De = r[61];
			let Oe = A ? Ce : void 0, ke = A ? 0 : void 0, Ae = D.ariaRole ?? (A ? `group` : `img`), je = `rf__edge-${i}`, Me = D.ariaLabel === null ? void 0 : D.ariaLabel || `Edge from ${D.source} to ${D.target}`, Ne = A ? `${Wt}-${v}` : void 0, Pe;
			r[62] !== k || r[63] !== D || r[64] !== i || r[65] !== M || r[66] !== se || r[67] !== ae || r[68] !== I || r[69] !== Y || r[70] !== G || r[71] !== K || r[72] !== te || r[73] !== q || r[74] !== J ? (Pe = !I && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(k, {
				id: i,
				source: D.source,
				target: D.target,
				type: D.type,
				selected: D.selected,
				animated: D.animated,
				selectable: M,
				deletable: D.deletable ?? !0,
				label: D.label,
				labelStyle: D.labelStyle,
				labelShowBg: D.labelShowBg,
				labelBgStyle: D.labelBgStyle,
				labelBgPadding: D.labelBgPadding,
				labelBgBorderRadius: D.labelBgBorderRadius,
				sourceX: G,
				sourceY: K,
				targetX: q,
				targetY: J,
				sourcePosition: Y,
				targetPosition: te,
				data: D.data,
				style: D.style,
				sourceHandleId: D.sourceHandle,
				targetHandleId: D.targetHandle,
				markerStart: ae,
				markerEnd: se,
				pathOptions: `pathOptions` in D ? D.pathOptions : void 0,
				interactionWidth: D.interactionWidth
			}), r[62] = k, r[63] = D, r[64] = i, r[65] = M, r[66] = se, r[67] = ae, r[68] = I, r[69] = Y, r[70] = G, r[71] = K, r[72] = te, r[73] = q, r[74] = J, r[75] = Pe) : Pe = r[75];
			let Fe;
			r[76] !== D || r[77] !== j || r[78] !== h || r[79] !== _ || r[80] !== g || r[81] !== m || r[82] !== Y || r[83] !== G || r[84] !== K || r[85] !== te || r[86] !== q || r[87] !== J ? (Fe = j && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Vi, {
				edge: D,
				isReconnectable: j,
				reconnectRadius: m,
				onReconnect: h,
				onReconnectStart: g,
				onReconnectEnd: _,
				sourceX: G,
				sourceY: K,
				targetX: q,
				targetY: J,
				sourcePosition: Y,
				targetPosition: te,
				setUpdateHover: F,
				setReconnecting: L
			}), r[76] = D, r[77] = j, r[78] = h, r[79] = _, r[80] = g, r[81] = m, r[82] = Y, r[83] = G, r[84] = K, r[85] = te, r[86] = q, r[87] = J, r[88] = Fe) : Fe = r[88];
			let Ie;
			r[89] !== D.domAttributes || r[90] !== i || r[91] !== ue || r[92] !== he || r[93] !== fe || r[94] !== _e || r[95] !== xe || r[96] !== ye || r[97] !== De || r[98] !== Oe || r[99] !== ke || r[100] !== Ae || r[101] !== je || r[102] !== Me || r[103] !== Ne || r[104] !== Pe || r[105] !== Fe ? (Ie = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(`g`, {
				className: De,
				onClick: ue,
				onDoubleClick: fe,
				onContextMenu: he,
				onMouseEnter: _e,
				onMouseMove: ye,
				onMouseLeave: xe,
				onKeyDown: Oe,
				tabIndex: ke,
				role: Ae,
				"aria-roledescription": `edge`,
				"data-id": i,
				"data-testid": je,
				"aria-label": Me,
				"aria-describedby": Ne,
				ref: N,
				...D.domAttributes,
				children: [Pe, Fe]
			}), r[89] = D.domAttributes, r[90] = i, r[91] = ue, r[92] = he, r[93] = fe, r[94] = _e, r[95] = xe, r[96] = ye, r[97] = De, r[98] = Oe, r[99] = ke, r[100] = Ae, r[101] = je, r[102] = Me, r[103] = Ne, r[104] = Pe, r[105] = Fe, r[106] = Ie) : Ie = r[106];
			let Le;
			return r[107] !== we || r[108] !== Ie ? (Le = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`svg`, {
				style: we,
				children: Ie
			}), r[107] = we, r[108] = Ie, r[109] = Le) : Le = r[109], Le;
		}
		var Ui = (0, react.memo)(Hi);
		function Wi(t) {
			let n = (0, import_dist.c)(54), { defaultMarkerColor: r, onlyRenderVisibleElements: i, rfId: a, edgeTypes: o, noPanClassName: s, onReconnect: c, onEdgeContextMenu: l, onEdgeMouseEnter: u, onEdgeMouseMove: d, onEdgeMouseLeave: f, onEdgeClick: p, reconnectRadius: m, onEdgeDoubleClick: h, onReconnectStart: g, onReconnectEnd: _, disableKeyboardA11y: v } = t, y = Q(Qi), b = Q(Zi), x = Q(Xi), S = Q(Yi), C = Q(Ji), w = Q(qi), T = Q(Ki), E = Q(Gi), D = ii(i), O;
			n[0] !== r || n[1] !== S || n[2] !== a ? (O = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(di, {
				defaultColor: r,
				rfId: a,
				onError: S
			}), n[0] = r, n[1] = S, n[2] = a, n[3] = O) : O = n[3];
			let k;
			if (n[4] !== C || n[5] !== E || n[6] !== v || n[7] !== D || n[8] !== o || n[9] !== y || n[10] !== b || n[11] !== x || n[12] !== w || n[13] !== s || n[14] !== p || n[15] !== l || n[16] !== h || n[17] !== u || n[18] !== f || n[19] !== d || n[20] !== S || n[21] !== c || n[22] !== _ || n[23] !== g || n[24] !== m || n[25] !== a || n[26] !== T) {
				let e;
				n[28] !== C || n[29] !== E || n[30] !== v || n[31] !== o || n[32] !== y || n[33] !== b || n[34] !== x || n[35] !== w || n[36] !== s || n[37] !== p || n[38] !== l || n[39] !== h || n[40] !== u || n[41] !== f || n[42] !== d || n[43] !== S || n[44] !== c || n[45] !== _ || n[46] !== g || n[47] !== m || n[48] !== a || n[49] !== T ? (e = (e) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Ui, {
					id: e,
					edgesFocusable: y,
					edgesReconnectable: b,
					elementsSelectable: x,
					noPanClassName: s,
					onReconnect: c,
					onContextMenu: l,
					onMouseEnter: u,
					onMouseMove: d,
					onMouseLeave: f,
					onClick: p,
					reconnectRadius: m,
					onDoubleClick: h,
					onReconnectStart: g,
					onReconnectEnd: _,
					rfId: a,
					onError: S,
					edgeTypes: o,
					disableKeyboardA11y: v,
					connectionMode: C,
					elevateEdgesOnSelect: w,
					zIndexMode: T,
					defaultEdgeOptions: E
				}, e), n[28] = C, n[29] = E, n[30] = v, n[31] = o, n[32] = y, n[33] = b, n[34] = x, n[35] = w, n[36] = s, n[37] = p, n[38] = l, n[39] = h, n[40] = u, n[41] = f, n[42] = d, n[43] = S, n[44] = c, n[45] = _, n[46] = g, n[47] = m, n[48] = a, n[49] = T, n[50] = e) : e = n[50], k = D.map(e), n[4] = C, n[5] = E, n[6] = v, n[7] = D, n[8] = o, n[9] = y, n[10] = b, n[11] = x, n[12] = w, n[13] = s, n[14] = p, n[15] = l, n[16] = h, n[17] = u, n[18] = f, n[19] = d, n[20] = S, n[21] = c, n[22] = _, n[23] = g, n[24] = m, n[25] = a, n[26] = T, n[27] = k;
			} else k = n[27];
			let A;
			return n[51] !== O || n[52] !== k ? (A = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(`div`, {
				className: `react-flow__edges`,
				children: [O, k]
			}), n[51] = O, n[52] = k, n[53] = A) : A = n[53], A;
		}
		function Gi(e) {
			return e.defaultEdgeOptions;
		}
		function Ki(e) {
			return e.zIndexMode;
		}
		function qi(e) {
			return e.elevateEdgesOnSelect;
		}
		function Ji(e) {
			return e.connectionMode;
		}
		function Yi(e) {
			return e.onError;
		}
		function Xi(e) {
			return e.elementsSelectable;
		}
		function Zi(e) {
			return e.edgesReconnectable;
		}
		function Qi(e) {
			return e.edgesFocusable;
		}
		Wi.displayName = `EdgeRenderer`;
		const $i = (0, react.memo)(Wi);
		const ea = (e) => `translate(${e[0]}px,${e[1]}px) scale(${e[2]})`;
		function ta(t) {
			let n = (0, import_dist.c)(12), { children: r } = t, { viewportStore: i } = $(), a = (0, react.useRef)(null), o;
			n[0] === i ? o = n[1] : (o = () => i.getState().transform, n[0] = i, n[1] = o);
			let [s] = (0, react.useState)(o), c, l;
			n[2] === i ? (c = n[3], l = n[4]) : (c = () => {
				let e = null, t = () => {
					let t = i.getState().transform;
					e && t[0] === e[0] && t[1] === e[1] && t[2] === e[2] || (e = t, a.current && (a.current.style.transform = ea(t)));
				};
				return t(), i.subscribe(t);
			}, l = [i], n[2] = i, n[3] = c, n[4] = l), En(c, l);
			let u;
			n[5] === s ? u = n[6] : (u = ea(s), n[5] = s, n[6] = u);
			let d;
			n[7] === u ? d = n[8] : (d = { transform: u }, n[7] = u, n[8] = d);
			let f;
			return n[9] !== r || n[10] !== d ? (f = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				ref: a,
				className: `react-flow__viewport xyflow__viewport react-flow__container`,
				style: d,
				children: r
			}), n[9] = r, n[10] = d, n[11] = f) : f = n[11], f;
		}
		function na(t) {
			let n = (0, import_dist.c)(6), r = Pn(), i = (0, react.useRef)(!1), a;
			n[0] !== t || n[1] !== r ? (a = () => {
				!i.current && r.viewportInitialized && t && (setTimeout(() => t(r), 1), i.current = !0);
			}, n[0] = t, n[1] = r, n[2] = a) : a = n[2];
			let o;
			n[3] !== t || n[4] !== r.viewportInitialized ? (o = [t, r.viewportInitialized], n[3] = t, n[4] = r.viewportInitialized, n[5] = o) : o = n[5], (0, react.useEffect)(a, o);
		}
		function ra(t) {
			let n = (0, import_dist.c)(5), r = Q(ia)?.syncViewport, { viewportStore: i } = $(), a, o;
			return n[0] !== r || n[1] !== t || n[2] !== i ? (a = () => {
				t && (r?.(t), i.setState({ transform: [
					t.x,
					t.y,
					t.zoom
				] }));
			}, o = [
				t,
				r,
				i
			], n[0] = r, n[1] = t, n[2] = i, n[3] = a, n[4] = o) : (a = n[3], o = n[4]), (0, react.useEffect)(a, o), null;
		}
		function ia(e) {
			return e.panZoom;
		}
		function aa(n) {
			let r = (0, import_dist.c)(15), { containerStyle: i, style: a, type: o, component: s } = n, c = Q(ca), l = Ft(sa), u = Ft(oa), { connection: d } = It(), { isValid: f, inProgress: p } = d;
			if (!(l && c && p)) return null;
			let m;
			r[0] === f ? m = r[1] : (m = cc([`react-flow__connection`, getConnectionStatus(f)]), r[0] = f, r[1] = m);
			let h;
			r[2] !== s || r[3] !== f || r[4] !== a || r[5] !== o ? (h = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(la, {
				style: a,
				type: o,
				CustomComponent: s,
				isValid: f
			}), r[2] = s, r[3] = f, r[4] = a, r[5] = o, r[6] = h) : h = r[6];
			let g;
			r[7] !== m || r[8] !== h ? (g = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`g`, {
				className: m,
				children: h
			}), r[7] = m, r[8] = h, r[9] = g) : g = r[9];
			let _;
			return r[10] !== i || r[11] !== u || r[12] !== g || r[13] !== l ? (_ = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`svg`, {
				style: i,
				width: l,
				height: u,
				className: `react-flow__connectionline react-flow__container`,
				children: g
			}), r[10] = i, r[11] = u, r[12] = g, r[13] = l, r[14] = _) : _ = r[14], _;
		}
		function oa(e) {
			return e.height;
		}
		function sa(e) {
			return e.width;
		}
		function ca(e) {
			return e.nodesConnectable;
		}
		const la = (t) => {
			let n = (0, import_dist.c)(29), { style: i, type: a, CustomComponent: o, isValid: s } = t, c = a === void 0 ? ConnectionLineType.Bezier : a, { inProgress: l, from: u, fromNode: d, fromHandle: f, fromPosition: p, to: m, toNode: h, toHandle: g, toPosition: _, pointer: v } = yr();
			if (!l) return;
			if (o) {
				let e = u.x, t = u.y, r = m.x, a = m.y, l;
				n[0] === s ? l = n[1] : (l = getConnectionStatus(s), n[0] = s, n[1] = l);
				let y;
				return n[2] !== o || n[3] !== u.x || n[4] !== u.y || n[5] !== f || n[6] !== d || n[7] !== p || n[8] !== v || n[9] !== i || n[10] !== l || n[11] !== m.x || n[12] !== m.y || n[13] !== g || n[14] !== h || n[15] !== _ || n[16] !== c ? (y = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(o, {
					connectionLineType: c,
					connectionLineStyle: i,
					fromNode: d,
					fromHandle: f,
					fromX: e,
					fromY: t,
					toX: r,
					toY: a,
					fromPosition: p,
					toPosition: _,
					connectionStatus: l,
					toNode: h,
					toHandle: g,
					pointer: v
				}), n[2] = o, n[3] = u.x, n[4] = u.y, n[5] = f, n[6] = d, n[7] = p, n[8] = v, n[9] = i, n[10] = l, n[11] = m.x, n[12] = m.y, n[13] = g, n[14] = h, n[15] = _, n[16] = c, n[17] = y) : y = n[17], y;
			}
			let y;
			if (n[18] !== u.x || n[19] !== u.y || n[20] !== p || n[21] !== m.x || n[22] !== m.y || n[23] !== _ || n[24] !== c) {
				let e = {
					sourceX: u.x,
					sourceY: u.y,
					sourcePosition: p,
					targetX: m.x,
					targetY: m.y,
					targetPosition: _
				};
				bb0: switch (c) {
					case ConnectionLineType.Bezier:
						[y] = getBezierPath(e);
						break bb0;
					case ConnectionLineType.SimpleBezier:
						[y] = bi(e);
						break bb0;
					case ConnectionLineType.Step:
						[y] = getSmoothStepPath({
							...e,
							borderRadius: 0
						});
						break bb0;
					case ConnectionLineType.SmoothStep:
						[y] = getSmoothStepPath(e);
						break bb0;
					default: [y] = getStraightPath(e);
				}
				n[18] = u.x, n[19] = u.y, n[20] = p, n[21] = m.x, n[22] = m.y, n[23] = _, n[24] = c, n[25] = y;
			} else y = n[25];
			let b;
			return n[26] !== y || n[27] !== i ? (b = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, {
				d: y,
				fill: `none`,
				className: `react-flow__connection-path`,
				style: i
			}), n[26] = y, n[27] = i, n[28] = b) : b = n[28], b;
		};
		la.displayName = `ConnectionLine`;
		const ua = {};
		function da(t) {
			let n = (0, import_dist.c)(5), r = t === void 0 ? ua : t;
			(0, react.useRef)(r);
			let { optionsStore: a } = $(), o;
			n[0] !== r || n[1] !== a ? (o = () => {}, n[0] = r, n[1] = a, n[2] = o) : o = n[2];
			let s;
			n[3] === r ? s = n[4] : (s = [r], n[3] = r, n[4] = s), (0, react.useEffect)(o, s);
		}
		function fa() {
			let t = (0, import_dist.c)(3), { optionsStore: n } = $();
			(0, react.useRef)(!1);
			let i;
			t[0] === n ? i = t[1] : (i = () => {}, t[0] = n, t[1] = i);
			let a;
			t[2] === Symbol.for(`react.memo_cache_sentinel`) ? (a = [], t[2] = a) : a = t[2], (0, react.useEffect)(i, a);
		}
		function pa(t) {
			let n = (0, import_dist.c)(82), { nodeTypes: r, edgeTypes: i, onInit: a, onNodeClick: o, onEdgeClick: s, onNodeDoubleClick: c, onEdgeDoubleClick: l, onNodeMouseEnter: u, onNodeMouseMove: d, onNodeMouseLeave: f, onNodeContextMenu: p, onSelectionContextMenu: m, onSelectionStart: h, onSelectionEnd: g, connectionLineType: _, connectionLineStyle: v, connectionLineComponent: y, connectionLineContainerStyle: b, selectionKeyCode: x, selectionOnDrag: S, selectionMode: C, multiSelectionKeyCode: w, panActivationKeyCode: T, zoomActivationKeyCode: E, deleteKeyCode: D, onlyRenderVisibleElements: O, elementsSelectable: k, defaultViewport: A, translateExtent: j, minZoom: M, maxZoom: N, preventScrolling: P, defaultMarkerColor: F, zoomOnScroll: I, zoomOnPinch: L, panOnScroll: R, panOnScrollSpeed: ee, panOnScrollMode: z, zoomOnDoubleClick: B, panOnDrag: V, autoPanOnSelection: H, onPaneClick: U, onPaneMouseEnter: W, onPaneMouseMove: G, onPaneMouseLeave: K, onPaneScroll: q, onPaneContextMenu: J, paneDragThreshold: Y, onEdgeContextMenu: te, onEdgeMouseEnter: ne, onEdgeMouseMove: re, onEdgeMouseLeave: ie, reconnectRadius: ae, onReconnect: oe, onReconnectStart: se, onReconnectEnd: ce, noDragClassName: le, noWheelClassName: ue, noPanClassName: de, disableKeyboardA11y: fe, nodeExtent: pe, rfId: me, viewport: he, onViewportChange: ge, nodesDraggable: _e } = t;
			da(r), da(i), fa(), na(a), ra(he);
			let ve = !!he, ye;
			n[0] !== F || n[1] !== fe || n[2] !== i || n[3] !== de || n[4] !== s || n[5] !== te || n[6] !== l || n[7] !== ne || n[8] !== ie || n[9] !== re || n[10] !== oe || n[11] !== ce || n[12] !== se || n[13] !== O || n[14] !== ae || n[15] !== me ? (ye = /* @__PURE__ */ (0, react_jsx_runtime.jsx)($i, {
				edgeTypes: i,
				onEdgeClick: s,
				onEdgeDoubleClick: l,
				onReconnect: oe,
				onReconnectStart: se,
				onReconnectEnd: ce,
				onlyRenderVisibleElements: O,
				onEdgeContextMenu: te,
				onEdgeMouseEnter: ne,
				onEdgeMouseMove: re,
				onEdgeMouseLeave: ie,
				reconnectRadius: ae,
				defaultMarkerColor: F,
				noPanClassName: de,
				disableKeyboardA11y: fe,
				rfId: me
			}), n[0] = F, n[1] = fe, n[2] = i, n[3] = de, n[4] = s, n[5] = te, n[6] = l, n[7] = ne, n[8] = ie, n[9] = re, n[10] = oe, n[11] = ce, n[12] = se, n[13] = O, n[14] = ae, n[15] = me, n[16] = ye) : ye = n[16];
			let be;
			n[17] !== y || n[18] !== b || n[19] !== v || n[20] !== _ ? (be = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(aa, {
				style: v,
				type: _,
				component: y,
				containerStyle: b
			}), n[17] = y, n[18] = b, n[19] = v, n[20] = _, n[21] = be) : be = n[21];
			let xe;
			n[22] === Symbol.for(`react.memo_cache_sentinel`) ? (xe = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, { className: `react-flow__edgelabel-renderer` }), n[22] = xe) : xe = n[22];
			let Se;
			n[23] !== fe || n[24] !== le || n[25] !== de || n[26] !== pe || n[27] !== r || n[28] !== _e || n[29] !== o || n[30] !== p || n[31] !== c || n[32] !== u || n[33] !== f || n[34] !== d || n[35] !== O || n[36] !== me ? (Se = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ri, {
				nodeTypes: r,
				onNodeClick: o,
				onNodeDoubleClick: c,
				onNodeMouseEnter: u,
				onNodeMouseMove: d,
				onNodeMouseLeave: f,
				onNodeContextMenu: p,
				onlyRenderVisibleElements: O,
				noPanClassName: de,
				noDragClassName: le,
				disableKeyboardA11y: fe,
				nodeExtent: pe,
				rfId: me,
				nodesDraggable: _e
			}), n[23] = fe, n[24] = le, n[25] = de, n[26] = pe, n[27] = r, n[28] = _e, n[29] = o, n[30] = p, n[31] = c, n[32] = u, n[33] = f, n[34] = d, n[35] = O, n[36] = me, n[37] = Se) : Se = n[37];
			let Ce;
			n[38] === Symbol.for(`react.memo_cache_sentinel`) ? (Ce = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, { className: `react-flow__viewport-portal` }), n[38] = Ce) : Ce = n[38];
			let we;
			n[39] !== ye || n[40] !== be || n[41] !== Se ? (we = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ta, { children: [
				ye,
				be,
				xe,
				Se,
				Ce
			] }), n[39] = ye, n[40] = be, n[41] = Se, n[42] = we) : we = n[42];
			let Te;
			return n[43] !== H || n[44] !== A || n[45] !== D || n[46] !== fe || n[47] !== k || n[48] !== N || n[49] !== M || n[50] !== w || n[51] !== le || n[52] !== de || n[53] !== ue || n[54] !== U || n[55] !== J || n[56] !== W || n[57] !== K || n[58] !== G || n[59] !== q || n[60] !== m || n[61] !== g || n[62] !== h || n[63] !== ge || n[64] !== T || n[65] !== V || n[66] !== R || n[67] !== z || n[68] !== ee || n[69] !== Y || n[70] !== P || n[71] !== x || n[72] !== C || n[73] !== S || n[74] !== ve || n[75] !== we || n[76] !== j || n[77] !== E || n[78] !== B || n[79] !== L || n[80] !== I ? (Te = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Br, {
				onPaneClick: U,
				onPaneMouseEnter: W,
				onPaneMouseMove: G,
				onPaneMouseLeave: K,
				onPaneContextMenu: J,
				onPaneScroll: q,
				paneDragThreshold: Y,
				deleteKeyCode: D,
				selectionKeyCode: x,
				selectionOnDrag: S,
				selectionMode: C,
				onSelectionStart: h,
				onSelectionEnd: g,
				multiSelectionKeyCode: w,
				panActivationKeyCode: T,
				zoomActivationKeyCode: E,
				elementsSelectable: k,
				zoomOnScroll: I,
				zoomOnPinch: L,
				zoomOnDoubleClick: B,
				panOnScroll: R,
				panOnScrollSpeed: ee,
				panOnScrollMode: z,
				panOnDrag: V,
				autoPanOnSelection: H,
				defaultViewport: A,
				translateExtent: j,
				minZoom: M,
				maxZoom: N,
				onSelectionContextMenu: m,
				preventScrolling: P,
				noDragClassName: le,
				noWheelClassName: ue,
				noPanClassName: de,
				disableKeyboardA11y: fe,
				onViewportChange: ge,
				isControlledViewport: ve,
				children: we
			}), n[43] = H, n[44] = A, n[45] = D, n[46] = fe, n[47] = k, n[48] = N, n[49] = M, n[50] = w, n[51] = le, n[52] = de, n[53] = ue, n[54] = U, n[55] = J, n[56] = W, n[57] = K, n[58] = G, n[59] = q, n[60] = m, n[61] = g, n[62] = h, n[63] = ge, n[64] = T, n[65] = V, n[66] = R, n[67] = z, n[68] = ee, n[69] = Y, n[70] = P, n[71] = x, n[72] = C, n[73] = S, n[74] = ve, n[75] = we, n[76] = j, n[77] = E, n[78] = B, n[79] = L, n[80] = I, n[81] = Te) : Te = n[81], Te;
		}
		pa.displayName = `GraphView`;
		const ma = (0, react.memo)(pa);
		function ha(e) {
			"@babel/helpers - typeof";
			return ha = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e) {
				return typeof e;
			} : function(e) {
				return e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype ? `symbol` : typeof e;
			}, ha(e);
		}
		function ga(e, t) {
			if (ha(e) != `object` || !e) return e;
			var n;
			if (typeof Symbol < `u` && (n = e[Symbol.toPrimitive]) !== void 0) {
				var r = n.call(e, t || `default`);
				if (ha(r) != `object`) return r;
				throw TypeError(`@@toPrimitive must return a primitive value.`);
			}
			return (t === `string` ? String : Number)(e);
		}
		function _a(e) {
			var t = ga(e, `string`);
			return ha(t) == `symbol` ? t : t + ``;
		}
		function va(e, t, n) {
			return (t = _a(t)) in e ? Object.defineProperty(e, t, {
				value: n,
				enumerable: !0,
				configurable: !0,
				writable: !0
			}) : e[t] = n, e;
		}
		function ya(e) {
			return e ? `${e.nodeId}-${e.id}-${e.type}` : ``;
		}
		function ba(e, t) {
			return e === t || e && t && e.nodeId === t.nodeId && e.id === t.id && e.type === t.type;
		}
		var xa = class {
			constructor() {
				va(this, `nodeListeners`, /* @__PURE__ */ new Map()), va(this, `edgeListeners`, /* @__PURE__ */ new Map()), va(this, `handleListeners`, /* @__PURE__ */ new Map());
			}
			subscribeToNode(e, t) {
				return this.subscribe(this.nodeListeners, e, t);
			}
			subscribeToNodes(e, t) {
				let n = Array.from(new Set(e), (e) => this.subscribeToNode(e, t));
				return () => n.forEach((e) => e());
			}
			publishNodes(e) {
				this.notify(this.nodeListeners, e);
			}
			subscribeToEdge(e, t) {
				return this.subscribe(this.edgeListeners, e, t);
			}
			subscribeToEdges(e, t) {
				let n = Array.from(new Set(e), (e) => this.subscribeToEdge(e, t));
				return () => n.forEach((e) => e());
			}
			publishEdges(e) {
				this.notify(this.edgeListeners, e);
			}
			subscribeToConnectionForHandle(e, t) {
				return this.subscribe(this.handleListeners, ya(e), t);
			}
			publishConnectionClickStart() {
				this.notifyAll(this.handleListeners);
			}
			publishConnection(e, t) {
				let n = /* @__PURE__ */ new Set();
				ba(e.fromHandle, t.fromHandle) ? (n.add(ya(e.fromHandle)), n.add(ya(e.toHandle)), n.add(ya(t.fromHandle)), n.add(ya(t.toHandle)), n.delete(ya(null)), this.notify(this.handleListeners, n)) : this.notifyAll(this.handleListeners);
			}
			reset() {
				this.notifyAll(this.nodeListeners), this.notifyAll(this.edgeListeners), this.notifyAll(this.handleListeners);
			}
			subscribe(e, t, n) {
				let r = e.get(t);
				return r || (r = /* @__PURE__ */ new Set(), e.set(t, r)), r.add(n), () => {
					r.delete(n), r.size === 0 && e.delete(t);
				};
			}
			notify(e, t) {
				for (let n of t) {
					let t = e.get(n);
					if (t) for (let e of t) e();
				}
			}
			notifyAll(e) {
				for (let t of e.values()) for (let e of t) e();
			}
		};
		const Sa = createDevWarn(`React Flow`, `https://reactflow.dev/`);
		const Ca = ({ nodes: e, edges: t, defaultNodes: n, defaultEdges: r, width: i, height: o, fitView: s, fitViewOptions: c, minZoom: l = .5, maxZoom: u = 2, nodeOrigin: d, nodeExtent: f, zIndexMode: p = `basic` } = {}) => {
			let m = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Map(), _ = /* @__PURE__ */ new Map(), v = r ?? t ?? [], y = n ?? e ?? [], b = d ?? [0, 0], x = f ?? infiniteExtent;
			updateConnectionLookup(g, _, v);
			let { nodesInitialized: S } = adoptUserNodes(y, m, h, {
				nodeOrigin: b,
				nodeExtent: x,
				zIndexMode: p
			}), C = [
				0,
				0,
				1
			];
			if (s && i && o) {
				let e = getInternalNodesBounds(m, { filter: (e) => !(!e.width && !e.initialWidth || !e.height && !e.initialHeight) }), { x: t, y: n, zoom: r } = getViewportForBounds(e, i, o, l, u, c?.padding ?? "5%");
				C = [
					t,
					n,
					r
				];
			}
			return {
				optionsStore: {
					rfId: `1`,
					onNodesChange: null,
					onEdgesChange: null,
					hasDefaultNodes: n !== void 0,
					hasDefaultEdges: r !== void 0,
					panZoom: null,
					minZoom: l,
					maxZoom: u,
					translateExtent: infiniteExtent,
					nodeExtent: x,
					nodesSelectionActive: !1,
					userSelectionActive: !1,
					connectionMode: ConnectionMode.Strict,
					domNode: null,
					noPanClassName: `nopan`,
					nodeOrigin: b,
					nodeDragThreshold: 1,
					connectionDragThreshold: 1,
					snapGrid: [15, 15],
					snapToGrid: !1,
					nodesDraggable: !0,
					nodesConnectable: !0,
					nodesFocusable: !0,
					edgesFocusable: !0,
					edgesReconnectable: !0,
					elementsSelectable: !0,
					elevateNodesOnSelect: !0,
					elevateEdgesOnSelect: !0,
					selectNodesOnDrag: !0,
					multiSelectionActive: !1,
					fitViewQueued: s ?? !1,
					fitViewOptions: c,
					fitViewResolver: null,
					connectOnClick: !0,
					ariaLiveMessage: ``,
					autoPanOnConnect: !0,
					autoPanOnNodeDrag: !0,
					autoPanOnNodeFocus: !0,
					autoPanSpeed: 15,
					connectionRadius: 20,
					onError: Sa,
					isValidConnection: void 0,
					onSelectionChangeHandlers: [],
					debug: !1,
					ariaLabelConfig: defaultAriaLabelConfig,
					zIndexMode: p,
					onNodesChangeMiddlewareMap: /* @__PURE__ */ new Map(),
					onEdgesChangeMiddlewareMap: /* @__PURE__ */ new Map(),
					pubSub: new xa(),
					defaultEdgeOptions: void 0,
					onNodesDelete: void 0,
					onEdgesDelete: void 0,
					onDelete: void 0,
					onBeforeDelete: void 0,
					onViewportChangeStart: void 0,
					onViewportChange: void 0,
					onViewportChangeEnd: void 0,
					onNodeDragStart: void 0,
					onNodeDrag: void 0,
					onNodeDragStop: void 0,
					onSelectionDragStart: void 0,
					onSelectionDrag: void 0,
					onSelectionDragStop: void 0,
					onMoveStart: void 0,
					onMove: void 0,
					onMoveEnd: void 0,
					onConnect: void 0,
					onConnectStart: void 0,
					onConnectEnd: void 0,
					onClickConnectStart: void 0,
					onClickConnectEnd: void 0
				},
				viewportStore: {
					paneDragging: !1,
					width: i ?? 0,
					height: o ?? 0,
					transform: C
				},
				connectionStore: {
					connection: { ...initialConnection },
					connectionClickStartHandle: null
				},
				nodesStore: {
					nodes: y,
					nodesInitialized: S,
					nodeLookup: m,
					parentLookup: h
				},
				edgesStore: {
					edges: v,
					edgeLookup: _,
					connectionLookup: g
				},
				selectionStore: { userSelectionRect: null }
			};
		};
		const wa = (e) => {
			let t = Ca(e), n = createStore(() => t.viewportStore), r = createStore(() => t.connectionStore), i = createStore(() => t.nodesStore), a = createStore(() => t.edgesStore), o = createStore(() => t.selectionStore), c = initialConnection;
			function l(e) {
				return c.inProgress ? {
					...c,
					to: pointToRendererPoint(c.to, e)
				} : c;
			}
			function u(e) {
				let { connection: t } = r.getState();
				c = e;
				let i = l(n.getState().transform);
				r.setState({ connection: i }), f.getState().pubSub.publishConnection(t, i);
			}
			n.subscribe(({ transform: e }, t) => {
				e !== t.transform && c.inProgress && r.setState({ connection: l(e) });
			});
			let f = createStore((e, l) => {
				let f = 0;
				async function p() {
					let { nodeLookup: t } = i.getState(), { panZoom: r, fitViewOptions: a, fitViewResolver: o, minZoom: s, maxZoom: c } = l(), { width: u, height: d } = n.getState();
					if (!r) return;
					let p = ++f, m = await fitViewport({
						nodes: t,
						width: u,
						height: d,
						panZoom: r,
						minZoom: s,
						maxZoom: c
					}, a);
					p === f && (o?.resolve(m), l().fitViewResolver === o && e({ fitViewResolver: null }));
				}
				return {
					...t.optionsStore,
					setNodes: (t) => {
						let { nodeLookup: n, parentLookup: r } = i.getState(), { nodeOrigin: a, nodeExtent: o, elevateNodesOnSelect: s, fitViewQueued: c, zIndexMode: u, nodesSelectionActive: d, pubSub: f } = l(), { nodesInitialized: m, hasSelectedNodes: h, updatedNodes: g } = adoptUserNodes(t, n, r, {
							nodeOrigin: a,
							nodeExtent: o,
							elevateNodesOnSelect: s,
							checkEquality: !0,
							zIndexMode: u
						}), _ = d && h;
						c && m ? (p(), e({
							fitViewQueued: !1,
							fitViewOptions: void 0,
							nodesSelectionActive: _
						})) : d !== _ && e({ nodesSelectionActive: _ }), i.setState({
							nodes: t,
							nodesInitialized: m
						}), f.publishNodes(g);
					},
					setEdges: (e) => {
						let { connectionLookup: t, edgeLookup: n } = a.getState(), { updatedEdges: r } = updateConnectionLookup(t, n, e);
						a.setState({ edges: e }), l().pubSub.publishEdges(r);
					},
					setDefaultNodesAndEdges: (t, n) => {
						if (t) {
							let { setNodes: n } = l();
							n(t), e({ hasDefaultNodes: !0 });
						}
						if (n) {
							let { setEdges: t } = l();
							t(n), e({ hasDefaultEdges: !0 });
						}
					},
					updateNodeInternals: (t) => {
						let { emitNodeChanges: n, domNode: r, nodeOrigin: a, nodeExtent: o, fitViewQueued: s, zIndexMode: c, pubSub: u } = l(), { nodeLookup: d, parentLookup: f } = i.getState(), { changes: m, updatedInternals: h, updatedNodes: g } = updateNodeInternals(t, d, f, r, a, o, c);
						h && (s && (p(), e({
							fitViewQueued: !1,
							fitViewOptions: void 0
						})), i.setState({}), u.publishNodes(g), n(m));
					},
					updateNodePositions: (e, t = !1) => {
						let n = [], r = [], { nodeLookup: a } = i.getState(), { emitNodeChanges: o, onNodesChangeMiddlewareMap: s } = l();
						for (let [i, o] of e) {
							let e = a.get(i), s = !!(e?.expandParent && e?.parentId && o?.position), l = {
								id: i,
								type: `position`,
								position: s ? {
									x: Math.max(0, o.position.x),
									y: Math.max(0, o.position.y)
								} : o.position,
								dragging: t
							};
							if (e && c.inProgress && c.fromNode.id === e.id) {
								let t = getHandlePosition(e, c.fromHandle, Position.Left, !0);
								u({
									...c,
									from: t
								});
							}
							s && e.parentId && n.push({
								id: i,
								parentId: e.parentId,
								rect: {
									...o.internals.positionAbsolute,
									width: o.measured.width ?? 0,
									height: o.measured.height ?? 0
								}
							}), r.push(l);
						}
						if (n.length > 0) {
							let { parentLookup: e } = i.getState(), { nodeOrigin: t } = l(), o = handleExpandParent(n, a, e, t);
							r.push(...o);
						}
						for (let e of s.values()) r = e(r);
						o(r);
					},
					emitNodeChanges: (e) => {
						if (e.length === 0) return;
						let { debug: t, onNodesChange: n, hasDefaultNodes: r } = l(), a = new NodeChangeset(e);
						if (t && console.log(`React Flow: queue node changes`, e), r) {
							let { nodes: e } = i.getState(), { setNodes: t } = l();
							t(a.applyTo(e));
						}
						n?.(a);
					},
					emitEdgeChanges: (e) => {
						if (e.length === 0) return;
						let { debug: t, hasDefaultEdges: n, onEdgesChange: r } = l(), i = new EdgeChangeset(e);
						if (t && console.log(`React Flow: queue edge changes`, e), n) {
							let { setEdges: e } = l(), { edges: t } = a.getState();
							e(i.applyTo(t));
						}
						r?.(i);
					},
					addSelectedNodes: (e) => {
						let { multiSelectionActive: t, emitNodeChanges: n, emitEdgeChanges: r } = l(), { edgeLookup: o } = a.getState(), { nodeLookup: s } = i.getState();
						t ? n(e.map((e) => selectionChange(e, !0))) : (n(getSelectionChanges(s, /* @__PURE__ */ new Set([...e]))), r(getSelectionChanges(o)));
					},
					addSelectedEdges: (e) => {
						let { multiSelectionActive: t, emitNodeChanges: n, emitEdgeChanges: r } = l(), { edgeLookup: o } = a.getState(), { nodeLookup: s } = i.getState();
						t ? r(e.map((e) => selectionChange(e, !0))) : (r(getSelectionChanges(o, /* @__PURE__ */ new Set([...e]))), n(getSelectionChanges(s, /* @__PURE__ */ new Set())));
					},
					unselectNodesAndEdges: ({ nodes: e, edges: t } = {}) => {
						let { edges: n } = a.getState(), { nodes: r } = i.getState(), { emitNodeChanges: o, emitEdgeChanges: s } = l(), c = e || r, u = t || n, d = [];
						for (let e of c) e.selected && d.push(selectionChange(e.id, !1));
						let f = [];
						for (let e of u) e.selected && f.push(selectionChange(e.id, !1));
						o(d), s(f);
					},
					setMinZoom: (t) => {
						let { panZoom: n, maxZoom: r } = l();
						n?.setScaleExtent([t, r]), e({ minZoom: t });
					},
					setMaxZoom: (t) => {
						let { panZoom: n, minZoom: r } = l();
						n?.setScaleExtent([r, t]), e({ maxZoom: t });
					},
					setTranslateExtent: (t) => {
						l().panZoom?.setTranslateExtent(t), e({ translateExtent: t });
					},
					resetSelectedElements: () => {
						let { edges: e } = a.getState(), { nodes: t } = i.getState(), { emitNodeChanges: n, emitEdgeChanges: r, elementsSelectable: o } = l();
						if (!o) return;
						let s = t.reduce((e, t) => t.selected ? [...e, selectionChange(t.id, !1)] : e, []), c = e.reduce((e, t) => t.selected ? [...e, selectionChange(t.id, !1)] : e, []);
						n(s), r(c);
					},
					setNodeExtent: (t) => {
						let { nodes: n, nodeLookup: r, parentLookup: a } = i.getState(), { nodeOrigin: o, elevateNodesOnSelect: s, nodeExtent: c, zIndexMode: u, pubSub: d } = l();
						if (t[0][0] === c[0][0] && t[0][1] === c[0][1] && t[1][0] === c[1][0] && t[1][1] === c[1][1]) return;
						let { updatedNodes: f } = adoptUserNodes(n, r, a, {
							nodeOrigin: o,
							nodeExtent: t,
							elevateNodesOnSelect: s,
							checkEquality: !1,
							zIndexMode: u
						});
						e({ nodeExtent: t }), i.setState({}), d.publishNodes(f);
					},
					panBy: (e) => {
						let { transform: t, width: r, height: i } = n.getState(), { panZoom: a, translateExtent: o } = l();
						return panBy({
							delta: e,
							panZoom: a,
							transform: t,
							translateExtent: o,
							width: r,
							height: i
						});
					},
					setCenter: async (e, t, r) => {
						let { width: i, height: a } = n.getState(), { maxZoom: o, panZoom: s } = l();
						if (!s) return !1;
						let c = r?.zoom === void 0 ? o : r.zoom;
						return s.setViewport({
							x: i / 2 - e * c,
							y: a / 2 - t * c,
							zoom: c
						}, {
							duration: r?.duration,
							ease: r?.ease,
							interpolate: r?.interpolate
						});
					},
					cancelConnection: () => u(initialConnection),
					updateConnection: (e) => u(e),
					updateConnectionClickStart: (e) => {
						r.setState({ connectionClickStartHandle: e }), l().pubSub.publishConnectionClickStart();
					},
					reset: () => {
						let t = Ca();
						n.setState(t.viewportStore), c = initialConnection, r.setState(t.connectionStore), i.setState(t.nodesStore), a.setState(t.edgesStore), o.setState(t.selectionStore);
						let { pubSub: s } = l();
						e({
							...t.optionsStore,
							pubSub: s
						}), s.reset();
					}
				};
			});
			return {
				optionsStore: f,
				viewportStore: n,
				connectionStore: r,
				nodesStore: i,
				edgesStore: a,
				selectionStore: o
			};
		};
		function Ta(t) {
			let n = (0, import_dist.c)(19), { initialNodes: r, initialEdges: i, defaultNodes: a, defaultEdges: o, initialWidth: s, initialHeight: c, initialMinZoom: l, initialMaxZoom: u, initialFitViewOptions: d, fitView: f, nodeOrigin: p, nodeExtent: m, zIndexMode: h, children: g } = t, _;
			n[0] !== o || n[1] !== a || n[2] !== i || n[3] !== f || n[4] !== d || n[5] !== c || n[6] !== u || n[7] !== l || n[8] !== m || n[9] !== p || n[10] !== r || n[11] !== s || n[12] !== h ? (_ = () => wa({
				nodes: r,
				edges: i,
				defaultNodes: a,
				defaultEdges: o,
				width: s,
				height: c,
				fitView: f,
				minZoom: l,
				maxZoom: u,
				fitViewOptions: d,
				nodeOrigin: p,
				nodeExtent: m,
				zIndexMode: h
			}), n[0] = o, n[1] = a, n[2] = i, n[3] = f, n[4] = d, n[5] = c, n[6] = u, n[7] = l, n[8] = m, n[9] = p, n[10] = r, n[11] = s, n[12] = h, n[13] = _) : _ = n[13];
			let [v] = (0, react.useState)(_), y;
			n[14] === g ? y = n[15] : (y = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(jn, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(gr, { children: g }) }), n[14] = g, n[15] = y);
			let b;
			return n[16] !== v || n[17] !== y ? (b = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(At, {
				value: v,
				children: y
			}), n[16] = v, n[17] = y, n[18] = b) : b = n[18], b;
		}
		function Ea(t) {
			let n = (0, import_dist.c)(17), { children: r, nodes: i, edges: a, defaultNodes: o, defaultEdges: s, width: c, height: l, fitView: u, fitViewOptions: d, minZoom: f, maxZoom: p, nodeOrigin: m, nodeExtent: h, zIndexMode: g } = t;
			if ((0, react.useContext)(kt)) {
				let e;
				return n[0] === r ? e = n[1] : (e = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: r }), n[0] = r, n[1] = e), e;
			}
			let _;
			return n[2] !== r || n[3] !== s || n[4] !== o || n[5] !== a || n[6] !== u || n[7] !== d || n[8] !== l || n[9] !== p || n[10] !== f || n[11] !== h || n[12] !== m || n[13] !== i || n[14] !== c || n[15] !== g ? (_ = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Ta, {
				initialNodes: i,
				initialEdges: a,
				defaultNodes: o,
				defaultEdges: s,
				initialWidth: c,
				initialHeight: l,
				fitView: u,
				initialFitViewOptions: d,
				initialMinZoom: f,
				initialMaxZoom: p,
				nodeOrigin: m,
				nodeExtent: h,
				zIndexMode: g,
				children: r
			}), n[2] = r, n[3] = s, n[4] = o, n[5] = a, n[6] = u, n[7] = d, n[8] = l, n[9] = p, n[10] = f, n[11] = h, n[12] = m, n[13] = i, n[14] = c, n[15] = g, n[16] = _) : _ = n[16], _;
		}
		const Da = {
			width: `100%`,
			height: `100%`,
			overflow: `hidden`,
			position: `relative`,
			zIndex: 0
		};
		function Oa(n, i) {
			let a = (0, import_dist.c)(294), o, s, c, l, u, d, f, m, h, g, _, v, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, ee, z, B, V, H, U, W, G, K, q, J, Y, te, ne, re, ie, ae, oe, se, ce, le, ue, de, fe, pe, me, he, ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, je, Me, Pe, Fe, Ie, Le, Re, Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, tt, nt, rt, it, at, ot, st, ct, lt, ut, dt, ft, pt, mt, ht, gt, _t, vt, yt, X, bt, xt, St, Ct, Tt, Et, Dt, Ot, kt, At, jt, Mt;
			a[0] === n ? (o = a[1], s = a[2], c = a[3], l = a[4], u = a[5], d = a[6], f = a[7], m = a[8], h = a[9], g = a[10], _ = a[11], v = a[12], b = a[13], x = a[14], S = a[15], C = a[16], w = a[17], T = a[18], E = a[19], D = a[20], O = a[21], k = a[22], A = a[23], j = a[24], M = a[25], N = a[26], P = a[27], F = a[28], I = a[29], L = a[30], R = a[31], ee = a[32], z = a[33], B = a[34], V = a[35], H = a[36], U = a[37], W = a[38], G = a[39], K = a[40], q = a[41], J = a[42], Y = a[43], te = a[44], ne = a[45], re = a[46], ie = a[47], ae = a[48], oe = a[49], se = a[50], ce = a[51], le = a[52], ue = a[53], de = a[54], fe = a[55], pe = a[56], me = a[57], he = a[58], ge = a[59], _e = a[60], ve = a[61], ye = a[62], be = a[63], xe = a[64], Se = a[65], Ce = a[66], we = a[67], Te = a[68], Ee = a[69], De = a[70], Oe = a[71], ke = a[72], Ae = a[73], je = a[74], Me = a[75], Pe = a[76], Fe = a[77], Ie = a[78], Le = a[79], Re = a[80], Be = a[81], Ve = a[82], He = a[83], Ue = a[84], We = a[85], Ge = a[86], Ke = a[87], qe = a[88], Je = a[89], Ye = a[90], Xe = a[91], Ze = a[92], Qe = a[93], $e = a[94], et = a[95], tt = a[96], nt = a[97], rt = a[98], it = a[99], at = a[100], ot = a[101], st = a[102], ct = a[103], lt = a[104], ut = a[105], dt = a[106], ft = a[107], pt = a[108], mt = a[109], ht = a[110], gt = a[111], _t = a[112], vt = a[113], yt = a[114], X = a[115], bt = a[116], xt = a[117], St = a[118], Ct = a[119], Tt = a[120], Et = a[121], Dt = a[122], Ot = a[123], kt = a[124], At = a[125], jt = a[126], Mt = a[127]) : ({nodes: z, edges: O, defaultNodes: E, defaultEdges: T, className: m, nodeTypes: ee, edgeTypes: D, onNodeClick: me, onEdgeClick: te, onInit: ue, onMove: de, onMoveStart: pe, onMoveEnd: fe, onConnect: K, onConnectStart: J, onConnectEnd: q, onClickConnectStart: G, onClickConnectEnd: W, onNodeMouseEnter: be, onNodeMouseMove: Se, onNodeMouseLeave: xe, onNodeContextMenu: he, onNodeDoubleClick: ge, onNodeDragStart: ve, onNodeDrag: _e, onNodeDragStop: ye, onNodesDelete: we, onEdgesDelete: ce, onDelete: Y, onSelectionChange: Ie, onSelectionDragStart: Be, onSelectionDrag: Re, onSelectionDragStop: Ve, onSelectionContextMenu: Le, onSelectionStart: Ue, onSelectionEnd: He, onBeforeDelete: U, connectionMode: x, connectionLineType: Ze, connectionLineStyle: b, connectionLineComponent: _, connectionLineContainerStyle: v, deleteKeyCode: ct, selectionKeyCode: yt, selectionOnDrag: Tt, selectionMode: Et, panActivationKeyCode: Dt, multiSelectionKeyCode: Ot, zoomActivationKeyCode: kt, snapToGrid: Ye, snapGrid: Je, onlyRenderVisibleElements: At, selectNodesOnDrag: qe, nodesDraggable: V, autoPanOnNodeFocus: u, nodesConnectable: B, nodesFocusable: H, nodeOrigin: Qe, edgesFocusable: k, edgesReconnectable: A, elementsSelectable: $e, defaultViewport: et, minZoom: tt, maxZoom: nt, translateExtent: rt, preventScrolling: it, nodeExtent: R, defaultMarkerColor: at, zoomOnScroll: ot, zoomOnPinch: st, panOnScroll: lt, panOnScrollSpeed: ut, panOnScrollMode: dt, zoomOnDoubleClick: ft, panOnDrag: pt, onPaneClick: Te, onPaneMouseEnter: De, onPaneMouseMove: ke, onPaneMouseLeave: Oe, onPaneScroll: Ae, onPaneContextMenu: Ee, paneDragThreshold: mt, children: f, onReconnect: je, onReconnectStart: Pe, onReconnectEnd: Me, onEdgeContextMenu: ne, onEdgeDoubleClick: re, onEdgeMouseEnter: ie, onEdgeMouseMove: oe, onEdgeMouseLeave: ae, reconnectRadius: ht, onNodesChange: Ce, onEdgesChange: se, noDragClassName: gt, noWheelClassName: _t, noPanClassName: vt, fitView: j, fitViewOptions: M, connectOnClick: h, attributionPosition: s, proOptions: Ge, defaultEdgeOptions: w, elevateNodesOnSelect: X, elevateEdgesOnSelect: bt, disableKeyboardA11y: xt, autoPanOnConnect: c, autoPanOnNodeDrag: l, autoPanOnSelection: St, autoPanSpeed: d, connectionRadius: S, isValidConnection: I, onError: le, style: Xe, id: F, nodeDragThreshold: L, connectionDragThreshold: g, viewport: jt, onViewportChange: We, width: Mt, height: P, forceColorMode: N, debug: C, onScroll: Fe, ariaLabelConfig: o, zIndexMode: Ct, ...Ke} = n, a[0] = n, a[1] = o, a[2] = s, a[3] = c, a[4] = l, a[5] = u, a[6] = d, a[7] = f, a[8] = m, a[9] = h, a[10] = g, a[11] = _, a[12] = v, a[13] = b, a[14] = x, a[15] = S, a[16] = C, a[17] = w, a[18] = T, a[19] = E, a[20] = D, a[21] = O, a[22] = k, a[23] = A, a[24] = j, a[25] = M, a[26] = N, a[27] = P, a[28] = F, a[29] = I, a[30] = L, a[31] = R, a[32] = ee, a[33] = z, a[34] = B, a[35] = V, a[36] = H, a[37] = U, a[38] = W, a[39] = G, a[40] = K, a[41] = q, a[42] = J, a[43] = Y, a[44] = te, a[45] = ne, a[46] = re, a[47] = ie, a[48] = ae, a[49] = oe, a[50] = se, a[51] = ce, a[52] = le, a[53] = ue, a[54] = de, a[55] = fe, a[56] = pe, a[57] = me, a[58] = he, a[59] = ge, a[60] = _e, a[61] = ve, a[62] = ye, a[63] = be, a[64] = xe, a[65] = Se, a[66] = Ce, a[67] = we, a[68] = Te, a[69] = Ee, a[70] = De, a[71] = Oe, a[72] = ke, a[73] = Ae, a[74] = je, a[75] = Me, a[76] = Pe, a[77] = Fe, a[78] = Ie, a[79] = Le, a[80] = Re, a[81] = Be, a[82] = Ve, a[83] = He, a[84] = Ue, a[85] = We, a[86] = Ge, a[87] = Ke, a[88] = qe, a[89] = Je, a[90] = Ye, a[91] = Xe, a[92] = Ze, a[93] = Qe, a[94] = $e, a[95] = et, a[96] = tt, a[97] = nt, a[98] = rt, a[99] = it, a[100] = at, a[101] = ot, a[102] = st, a[103] = ct, a[104] = lt, a[105] = ut, a[106] = dt, a[107] = ft, a[108] = pt, a[109] = mt, a[110] = ht, a[111] = gt, a[112] = _t, a[113] = vt, a[114] = yt, a[115] = X, a[116] = bt, a[117] = xt, a[118] = St, a[119] = Ct, a[120] = Tt, a[121] = Et, a[122] = Dt, a[123] = Ot, a[124] = kt, a[125] = At, a[126] = jt, a[127] = Mt);
			let Nt = Ze === void 0 ? ConnectionLineType.Bezier : Ze, Pt = ct === void 0 ? `Backspace` : ct, Q = yt === void 0 ? `Shift` : yt, $ = Tt !== void 0 && Tt, Ft = Et === void 0 ? SelectionMode.Full : Et, It = Dt === void 0 ? `Space` : Dt, Lt = Ot === void 0 ? isMacOs() ? `Meta` : `Control` : Ot, Rt = kt === void 0 ? isMacOs() ? `Meta` : `Control` : kt, zt = At !== void 0 && At, Bt = Qe === void 0 ? sn : Qe, Vt = $e === void 0 || $e, Ht = et === void 0 ? cn : et, Ut = tt === void 0 ? .5 : tt, Wt = nt === void 0 ? 2 : nt, Gt = rt === void 0 ? infiniteExtent : rt, Kt = it === void 0 || it, Jt = at === void 0 ? `#b1b1b7` : at, Yt = ot === void 0 || ot, Xt = st === void 0 || st, Qt = lt !== void 0 && lt, $t = ut === void 0 ? .5 : ut, en = dt === void 0 ? PanOnScrollMode.Free : dt, tn = ft === void 0 || ft, nn = pt === void 0 || pt, rn = mt === void 0 ? 1 : mt, an = ht === void 0 ? 10 : ht, ln = gt === void 0 ? `nodrag` : gt, un = _t === void 0 ? `nowheel` : _t, fn = vt === void 0 ? `nopan` : vt, pn = X === void 0 || X, mn = bt === void 0 || bt, hn = xt !== void 0 && xt, gn = St === void 0 || St, _n = Ct === void 0 ? `basic` : Ct, vn = F || `1`, yn;
			a[128] === Fe ? yn = a[129] : (yn = (e) => {
				e.currentTarget.scrollTo({
					top: 0,
					left: 0,
					behavior: `instant`
				}), Fe?.(e);
			}, a[128] = Fe, a[129] = yn);
			let bn = yn, xn;
			a[130] === Xe ? xn = a[131] : (xn = {
				...Xe,
				...Da
			}, a[130] = Xe, a[131] = xn);
			let Sn;
			a[132] !== m || a[133] !== N ? (Sn = cc([
				`react-flow`,
				N,
				m
			]), a[132] = m, a[133] = N, a[134] = Sn) : Sn = a[134];
			let Cn;
			a[135] !== o || a[136] !== c || a[137] !== l || a[138] !== u || a[139] !== d || a[140] !== h || a[141] !== g || a[142] !== x || a[143] !== S || a[144] !== C || a[145] !== w || a[146] !== T || a[147] !== E || a[148] !== O || a[149] !== k || a[150] !== A || a[151] !== Vt || a[152] !== mn || a[153] !== pn || a[154] !== j || a[155] !== M || a[156] !== I || a[157] !== Wt || a[158] !== Ut || a[159] !== fn || a[160] !== L || a[161] !== R || a[162] !== Bt || a[163] !== z || a[164] !== B || a[165] !== V || a[166] !== H || a[167] !== U || a[168] !== W || a[169] !== G || a[170] !== K || a[171] !== q || a[172] !== J || a[173] !== Y || a[174] !== se || a[175] !== ce || a[176] !== le || a[177] !== de || a[178] !== fe || a[179] !== pe || a[180] !== _e || a[181] !== ve || a[182] !== ye || a[183] !== Ce || a[184] !== we || a[185] !== Re || a[186] !== Be || a[187] !== Ve || a[188] !== vn || a[189] !== qe || a[190] !== Je || a[191] !== Ye || a[192] !== Gt || a[193] !== _n ? (Cn = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(dn, {
				nodes: z,
				edges: O,
				defaultNodes: E,
				defaultEdges: T,
				onConnect: K,
				onConnectStart: J,
				onConnectEnd: q,
				onClickConnectStart: G,
				onClickConnectEnd: W,
				nodesDraggable: V,
				autoPanOnNodeFocus: u,
				nodesConnectable: B,
				nodesFocusable: H,
				edgesFocusable: k,
				edgesReconnectable: A,
				elementsSelectable: Vt,
				elevateNodesOnSelect: pn,
				elevateEdgesOnSelect: mn,
				minZoom: Ut,
				maxZoom: Wt,
				nodeExtent: R,
				onNodesChange: Ce,
				onEdgesChange: se,
				snapToGrid: Ye,
				snapGrid: Je,
				connectionMode: x,
				translateExtent: Gt,
				connectOnClick: h,
				defaultEdgeOptions: w,
				fitView: j,
				fitViewOptions: M,
				onNodesDelete: we,
				onEdgesDelete: ce,
				onDelete: Y,
				onNodeDragStart: ve,
				onNodeDrag: _e,
				onNodeDragStop: ye,
				onSelectionDrag: Re,
				onSelectionDragStart: Be,
				onSelectionDragStop: Ve,
				onMove: de,
				onMoveStart: pe,
				onMoveEnd: fe,
				noPanClassName: fn,
				nodeOrigin: Bt,
				rfId: vn,
				autoPanOnConnect: c,
				autoPanOnNodeDrag: l,
				autoPanSpeed: d,
				onError: le,
				connectionRadius: S,
				isValidConnection: I,
				selectNodesOnDrag: qe,
				nodeDragThreshold: L,
				connectionDragThreshold: g,
				onBeforeDelete: U,
				debug: C,
				ariaLabelConfig: o,
				zIndexMode: _n
			}), a[135] = o, a[136] = c, a[137] = l, a[138] = u, a[139] = d, a[140] = h, a[141] = g, a[142] = x, a[143] = S, a[144] = C, a[145] = w, a[146] = T, a[147] = E, a[148] = O, a[149] = k, a[150] = A, a[151] = Vt, a[152] = mn, a[153] = pn, a[154] = j, a[155] = M, a[156] = I, a[157] = Wt, a[158] = Ut, a[159] = fn, a[160] = L, a[161] = R, a[162] = Bt, a[163] = z, a[164] = B, a[165] = V, a[166] = H, a[167] = U, a[168] = W, a[169] = G, a[170] = K, a[171] = q, a[172] = J, a[173] = Y, a[174] = se, a[175] = ce, a[176] = le, a[177] = de, a[178] = fe, a[179] = pe, a[180] = _e, a[181] = ve, a[182] = ye, a[183] = Ce, a[184] = we, a[185] = Re, a[186] = Be, a[187] = Ve, a[188] = vn, a[189] = qe, a[190] = Je, a[191] = Ye, a[192] = Gt, a[193] = _n, a[194] = Cn) : Cn = a[194];
			let wn;
			a[195] !== gn || a[196] !== _ || a[197] !== v || a[198] !== b || a[199] !== Nt || a[200] !== Jt || a[201] !== Ht || a[202] !== Pt || a[203] !== hn || a[204] !== D || a[205] !== Wt || a[206] !== Ut || a[207] !== Lt || a[208] !== ln || a[209] !== fn || a[210] !== un || a[211] !== R || a[212] !== ee || a[213] !== V || a[214] !== te || a[215] !== ne || a[216] !== re || a[217] !== ie || a[218] !== ae || a[219] !== oe || a[220] !== ue || a[221] !== me || a[222] !== he || a[223] !== ge || a[224] !== be || a[225] !== xe || a[226] !== Se || a[227] !== Te || a[228] !== Ee || a[229] !== De || a[230] !== Oe || a[231] !== ke || a[232] !== Ae || a[233] !== je || a[234] !== Me || a[235] !== Pe || a[236] !== Le || a[237] !== He || a[238] !== Ue || a[239] !== We || a[240] !== zt || a[241] !== It || a[242] !== nn || a[243] !== Qt || a[244] !== en || a[245] !== $t || a[246] !== rn || a[247] !== Kt || a[248] !== an || a[249] !== vn || a[250] !== Q || a[251] !== Ft || a[252] !== $ || a[253] !== Gt || a[254] !== jt || a[255] !== Rt || a[256] !== tn || a[257] !== Xt || a[258] !== Yt ? (wn = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ma, {
				onInit: ue,
				onNodeClick: me,
				onEdgeClick: te,
				onNodeMouseEnter: be,
				onNodeMouseMove: Se,
				onNodeMouseLeave: xe,
				onNodeContextMenu: he,
				onNodeDoubleClick: ge,
				nodeTypes: ee,
				edgeTypes: D,
				connectionLineType: Nt,
				connectionLineStyle: b,
				connectionLineComponent: _,
				connectionLineContainerStyle: v,
				selectionKeyCode: Q,
				selectionOnDrag: $,
				selectionMode: Ft,
				deleteKeyCode: Pt,
				multiSelectionKeyCode: Lt,
				panActivationKeyCode: It,
				zoomActivationKeyCode: Rt,
				onlyRenderVisibleElements: zt,
				defaultViewport: Ht,
				translateExtent: Gt,
				minZoom: Ut,
				maxZoom: Wt,
				preventScrolling: Kt,
				zoomOnScroll: Yt,
				zoomOnPinch: Xt,
				zoomOnDoubleClick: tn,
				panOnScroll: Qt,
				panOnScrollSpeed: $t,
				panOnScrollMode: en,
				panOnDrag: nn,
				autoPanOnSelection: gn,
				onPaneClick: Te,
				onPaneMouseEnter: De,
				onPaneMouseMove: ke,
				onPaneMouseLeave: Oe,
				onPaneScroll: Ae,
				onPaneContextMenu: Ee,
				paneDragThreshold: rn,
				onSelectionContextMenu: Le,
				onSelectionStart: Ue,
				onSelectionEnd: He,
				onReconnect: je,
				onReconnectStart: Pe,
				onReconnectEnd: Me,
				onEdgeContextMenu: ne,
				onEdgeDoubleClick: re,
				onEdgeMouseEnter: ie,
				onEdgeMouseMove: oe,
				onEdgeMouseLeave: ae,
				reconnectRadius: an,
				defaultMarkerColor: Jt,
				noDragClassName: ln,
				noWheelClassName: un,
				noPanClassName: fn,
				rfId: vn,
				disableKeyboardA11y: hn,
				nodeExtent: R,
				viewport: jt,
				onViewportChange: We,
				nodesDraggable: V
			}), a[195] = gn, a[196] = _, a[197] = v, a[198] = b, a[199] = Nt, a[200] = Jt, a[201] = Ht, a[202] = Pt, a[203] = hn, a[204] = D, a[205] = Wt, a[206] = Ut, a[207] = Lt, a[208] = ln, a[209] = fn, a[210] = un, a[211] = R, a[212] = ee, a[213] = V, a[214] = te, a[215] = ne, a[216] = re, a[217] = ie, a[218] = ae, a[219] = oe, a[220] = ue, a[221] = me, a[222] = he, a[223] = ge, a[224] = be, a[225] = xe, a[226] = Se, a[227] = Te, a[228] = Ee, a[229] = De, a[230] = Oe, a[231] = ke, a[232] = Ae, a[233] = je, a[234] = Me, a[235] = Pe, a[236] = Le, a[237] = He, a[238] = Ue, a[239] = We, a[240] = zt, a[241] = It, a[242] = nn, a[243] = Qt, a[244] = en, a[245] = $t, a[246] = rn, a[247] = Kt, a[248] = an, a[249] = vn, a[250] = Q, a[251] = Ft, a[252] = $, a[253] = Gt, a[254] = jt, a[255] = Rt, a[256] = tn, a[257] = Xt, a[258] = Yt, a[259] = wn) : wn = a[259];
			let Tn;
			a[260] === Ie ? Tn = a[261] : (Tn = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(on, { onSelectionChange: Ie }), a[260] = Ie, a[261] = Tn);
			let En;
			a[262] !== s || a[263] !== Ge ? (En = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Zt, {
				proOptions: Ge,
				position: s
			}), a[262] = s, a[263] = Ge, a[264] = En) : En = a[264];
			let Dn;
			a[265] !== hn || a[266] !== vn ? (Dn = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(qt, {
				rfId: vn,
				disableKeyboardA11y: hn
			}), a[265] = hn, a[266] = vn, a[267] = Dn) : Dn = a[267];
			let On;
			a[268] !== f || a[269] !== O || a[270] !== j || a[271] !== M || a[272] !== P || a[273] !== Wt || a[274] !== Ut || a[275] !== R || a[276] !== Bt || a[277] !== z || a[278] !== Cn || a[279] !== wn || a[280] !== Tn || a[281] !== En || a[282] !== Dn || a[283] !== Mt || a[284] !== _n ? (On = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Ea, {
				nodes: z,
				edges: O,
				width: Mt,
				height: P,
				fitView: j,
				fitViewOptions: M,
				minZoom: Ut,
				maxZoom: Wt,
				nodeOrigin: Bt,
				nodeExtent: R,
				zIndexMode: _n,
				children: [
					Cn,
					wn,
					Tn,
					f,
					En,
					Dn
				]
			}), a[268] = f, a[269] = O, a[270] = j, a[271] = M, a[272] = P, a[273] = Wt, a[274] = Ut, a[275] = R, a[276] = Bt, a[277] = z, a[278] = Cn, a[279] = wn, a[280] = Tn, a[281] = En, a[282] = Dn, a[283] = Mt, a[284] = _n, a[285] = On) : On = a[285];
			let kn;
			return a[286] !== F || a[287] !== i || a[288] !== Ke || a[289] !== xn || a[290] !== Sn || a[291] !== On || a[292] !== bn ? (kn = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				"data-testid": `rf__wrapper`,
				...Ke,
				onScroll: bn,
				style: xn,
				ref: i,
				className: Sn,
				id: F,
				role: `application`,
				children: On
			}), a[286] = F, a[287] = i, a[288] = Ke, a[289] = xn, a[290] = Sn, a[291] = On, a[292] = bn, a[293] = kn) : kn = a[293], kn;
		}
		var ka = Tn(Oa);
		errorMessages.error014();
		function Xa(n) {
			let r = (0, import_dist.c)(7), { dimensions: i, lineWidth: a, variant: o, className: s } = n, c = `M${i[0] / 2} 0 V${i[1]} M0 ${i[1] / 2} H${i[0]}`, l;
			r[0] !== s || r[1] !== o ? (l = cc([
				`react-flow__background-pattern`,
				o,
				s
			]), r[0] = s, r[1] = o, r[2] = l) : l = r[2];
			let u;
			return r[3] !== a || r[4] !== c || r[5] !== l ? (u = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, {
				strokeWidth: a,
				d: c,
				className: l
			}), r[3] = a, r[4] = c, r[5] = l, r[6] = u) : u = r[6], u;
		}
		function Za(n) {
			let r = (0, import_dist.c)(5), { radius: i, className: a } = n, o;
			r[0] === a ? o = r[1] : (o = cc([
				`react-flow__background-pattern`,
				`dots`,
				a
			]), r[0] = a, r[1] = o);
			let s;
			return r[2] !== i || r[3] !== o ? (s = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`circle`, {
				cx: i,
				cy: i,
				r: i,
				className: o
			}), r[2] = i, r[3] = o, r[4] = s) : s = r[4], s;
		}
		let Qa = /* @__PURE__ */ function(e) {
			return e.Lines = `lines`, e.Dots = `dots`, e.Cross = `cross`, e;
		}({});
		const $a = {
			dots: 1,
			lines: 1,
			cross: 6
		};
		function eo(n) {
			let r = (0, import_dist.c)(42), { id: i, variant: a, gap: o, size: s, lineWidth: c, offset: l, color: u, bgColor: d, style: f, className: p, patternClassName: m } = n, h = a === void 0 ? `dots` : a, g = o === void 0 ? 20 : o, _ = c === void 0 ? 1 : c, v = l === void 0 ? 0 : l, y = (0, react.useRef)(null), b = `pattern-${Q(no)}`, x = Ft(to), S = s || $a[h], C = h === `dots`, w = h === `cross`, T;
			r[0] === g ? T = r[1] : (T = Array.isArray(g) ? g : [g, g], r[0] = g, r[1] = T);
			let E = T, D = E[0] * x[2] || 1, O = E[1] * x[2] || 1, k;
			r[2] !== D || r[3] !== O ? (k = [D, O], r[2] = D, r[3] = O, r[4] = k) : k = r[4];
			let A = k, j = S * x[2], M;
			r[5] === v ? M = r[6] : (M = Array.isArray(v) ? v : [v, v], r[5] = v, r[6] = M);
			let N = M, P;
			r[7] !== w || r[8] !== A || r[9] !== j ? (P = w ? [j, j] : A, r[7] = w, r[8] = A, r[9] = j, r[10] = P) : P = r[10];
			let F = P, I = N[0] * x[2] + F[0] / 2, L = N[1] * x[2] + F[1] / 2, R;
			r[11] !== I || r[12] !== L ? (R = [I, L], r[11] = I, r[12] = L, r[13] = R) : R = r[13];
			let ee = R, z = `${b}${i || ``}`, B;
			r[14] === p ? B = r[15] : (B = cc([`react-flow__background`, p]), r[14] = p, r[15] = B);
			let V;
			r[16] !== d || r[17] !== u || r[18] !== f ? (V = {
				...f,
				...Kn,
				"--xy-background-color-props": d,
				"--xy-background-pattern-color-props": u
			}, r[16] = d, r[17] = u, r[18] = f, r[19] = V) : V = r[19];
			let H = V, U = x[0] % A[0], W = x[1] % A[1], G = `translate(${-ee[0]},${-ee[1]})`, K;
			r[20] !== C || r[21] !== _ || r[22] !== m || r[23] !== F || r[24] !== j || r[25] !== h ? (K = C ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Za, {
				radius: j / 2,
				className: m
			}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Xa, {
				dimensions: F,
				lineWidth: _,
				variant: h,
				className: m
			}), r[20] = C, r[21] = _, r[22] = m, r[23] = F, r[24] = j, r[25] = h, r[26] = K) : K = r[26];
			let q;
			r[27] !== z || r[28] !== A[0] || r[29] !== A[1] || r[30] !== U || r[31] !== W || r[32] !== G || r[33] !== K ? (q = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`pattern`, {
				id: z,
				x: U,
				y: W,
				width: A[0],
				height: A[1],
				patternUnits: `userSpaceOnUse`,
				patternTransform: G,
				children: K
			}), r[27] = z, r[28] = A[0], r[29] = A[1], r[30] = U, r[31] = W, r[32] = G, r[33] = K, r[34] = q) : q = r[34];
			let J = `url(#${z})`, Y;
			r[35] === J ? Y = r[36] : (Y = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`rect`, {
				x: `0`,
				y: `0`,
				width: `100%`,
				height: `100%`,
				fill: J
			}), r[35] = J, r[36] = Y);
			let te;
			return r[37] !== B || r[38] !== H || r[39] !== q || r[40] !== Y ? (te = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(`svg`, {
				className: B,
				style: H,
				ref: y,
				"data-testid": `rf__background`,
				children: [q, Y]
			}), r[37] = B, r[38] = H, r[39] = q, r[40] = Y, r[41] = te) : te = r[41], te;
		}
		function to(e) {
			return e.transform;
		}
		function no(e) {
			return e.rfId;
		}
		eo.displayName = `Background`;
		const ro = (0, react.memo)(eo);
		function io() {
			let t = (0, import_dist.c)(1), n;
			return t[0] === Symbol.for(`react.memo_cache_sentinel`) ? (n = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`svg`, {
				xmlns: `http://www.w3.org/2000/svg`,
				viewBox: `0 0 32 32`,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, { d: `M32 18.133H18.133V32h-4.266V18.133H0v-4.266h13.867V0h4.266v13.867H32z` })
			}), t[0] = n) : n = t[0], n;
		}
		function ao() {
			let t = (0, import_dist.c)(1), n;
			return t[0] === Symbol.for(`react.memo_cache_sentinel`) ? (n = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`svg`, {
				xmlns: `http://www.w3.org/2000/svg`,
				viewBox: `0 0 32 5`,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, { d: `M0 0h32v4.2H0z` })
			}), t[0] = n) : n = t[0], n;
		}
		function oo() {
			let t = (0, import_dist.c)(1), n;
			return t[0] === Symbol.for(`react.memo_cache_sentinel`) ? (n = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`svg`, {
				xmlns: `http://www.w3.org/2000/svg`,
				viewBox: `0 0 32 30`,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, { d: `M3.692 4.63c0-.53.4-.938.939-.938h5.215V0H4.708C2.13 0 0 2.054 0 4.63v5.216h3.692V4.631zM27.354 0h-5.2v3.692h5.17c.53 0 .984.4.984.939v5.215H32V4.631A4.624 4.624 0 0027.354 0zm.954 24.83c0 .532-.4.94-.939.94h-5.215v3.768h5.215c2.577 0 4.631-2.13 4.631-4.707v-5.139h-3.692v5.139zm-23.677.94c-.531 0-.939-.4-.939-.94v-5.138H0v5.139c0 2.577 2.13 4.707 4.708 4.707h5.138V25.77H4.631z` })
			}), t[0] = n) : n = t[0], n;
		}
		function so() {
			let t = (0, import_dist.c)(1), n;
			return t[0] === Symbol.for(`react.memo_cache_sentinel`) ? (n = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`svg`, {
				xmlns: `http://www.w3.org/2000/svg`,
				viewBox: `0 0 25 32`,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, { d: `M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0 8 0 4.571 3.429 4.571 7.619v3.048H3.048A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047zm4.724-13.866H7.467V7.619c0-2.59 2.133-4.724 4.723-4.724 2.591 0 4.724 2.133 4.724 4.724v3.048z` })
			}), t[0] = n) : n = t[0], n;
		}
		function co() {
			let t = (0, import_dist.c)(1), n;
			return t[0] === Symbol.for(`react.memo_cache_sentinel`) ? (n = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`svg`, {
				xmlns: `http://www.w3.org/2000/svg`,
				viewBox: `0 0 25 32`,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, { d: `M21.333 10.667H19.81V7.619C19.81 3.429 16.38 0 12.19 0c-4.114 1.828-1.37 2.133.305 2.438 1.676.305 4.42 2.59 4.42 5.181v3.048H3.047A3.056 3.056 0 000 13.714v15.238A3.056 3.056 0 003.048 32h18.285a3.056 3.056 0 003.048-3.048V13.714a3.056 3.056 0 00-3.048-3.047zM12.19 24.533a3.056 3.056 0 01-3.047-3.047 3.056 3.056 0 013.047-3.048 3.056 3.056 0 013.048 3.048 3.056 3.056 0 01-3.048 3.047z` })
			}), t[0] = n) : n = t[0], n;
		}
		function lo(n) {
			let r = (0, import_dist.c)(10), i, a, o;
			r[0] === n ? (i = r[1], a = r[2], o = r[3]) : ({children: i, className: a, ...o} = n, r[0] = n, r[1] = i, r[2] = a, r[3] = o);
			let s;
			r[4] === a ? s = r[5] : (s = cc([`react-flow__controls-button`, a]), r[4] = a, r[5] = s);
			let c;
			return r[6] !== i || r[7] !== o || r[8] !== s ? (c = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`button`, {
				type: `button`,
				className: s,
				...o,
				children: i
			}), r[6] = i, r[7] = o, r[8] = s, r[9] = c) : c = r[9], c;
		}
		function uo(n) {
			let r = (0, import_dist.c)(46), { style: i, showZoom: a, showFitView: o, showInteractive: s, fitViewOptions: c, onZoomIn: l, onZoomOut: u, onFitView: d, onInteractiveChange: f, className: p, children: m, position: h, orientation: g, "aria-label": _ } = n, v = a === void 0 || a, y = o === void 0 || o, b = s === void 0 || s, x = h === void 0 ? `bottom-left` : h, S = g === void 0 ? `vertical` : g, { optionsStore: C } = $(), w = Q(_o), T = Q(go), E = Q(ho), D = Q(mo), O = Q(po), k = Q(fo), A = w || T || E, j;
			r[0] === D ? j = r[1] : (j = (e) => e.transform[2] <= D, r[0] = D, r[1] = j);
			let M = Ft(j), N;
			r[2] === O ? N = r[3] : (N = (e) => e.transform[2] >= O, r[2] = O, r[3] = N);
			let P = Ft(N), { zoomIn: F, zoomOut: I, fitView: L } = Pn(), R;
			r[4] !== l || r[5] !== F ? (R = () => {
				F(), l?.();
			}, r[4] = l, r[5] = F, r[6] = R) : R = r[6];
			let ee = R, z;
			r[7] !== u || r[8] !== I ? (z = () => {
				I(), u?.();
			}, r[7] = u, r[8] = I, r[9] = z) : z = r[9];
			let B = z, V;
			r[10] !== L || r[11] !== c || r[12] !== d ? (V = () => {
				L(c), d?.();
			}, r[10] = L, r[11] = c, r[12] = d, r[13] = V) : V = r[13];
			let H = V, U;
			r[14] !== A || r[15] !== f || r[16] !== C ? (U = () => {
				C.setState({
					nodesDraggable: !A,
					nodesConnectable: !A,
					elementsSelectable: !A
				}), f?.(!A);
			}, r[14] = A, r[15] = f, r[16] = C, r[17] = U) : U = r[17];
			let W = U, G = S === `horizontal` ? `horizontal` : `vertical`, K;
			r[18] !== p || r[19] !== G ? (K = cc([
				`react-flow__controls`,
				G,
				p
			]), r[18] = p, r[19] = G, r[20] = K) : K = r[20];
			let q = _ ?? k[`controls.ariaLabel`], J;
			r[21] !== k || r[22] !== P || r[23] !== M || r[24] !== ee || r[25] !== B || r[26] !== v ? (J = v && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(lo, {
				onClick: ee,
				className: `react-flow__controls-zoomin`,
				title: k[`controls.zoomIn.ariaLabel`],
				"aria-label": k[`controls.zoomIn.ariaLabel`],
				disabled: P,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(io, {})
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(lo, {
				onClick: B,
				className: `react-flow__controls-zoomout`,
				title: k[`controls.zoomOut.ariaLabel`],
				"aria-label": k[`controls.zoomOut.ariaLabel`],
				disabled: M,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ao, {})
			})] }), r[21] = k, r[22] = P, r[23] = M, r[24] = ee, r[25] = B, r[26] = v, r[27] = J) : J = r[27];
			let Y;
			r[28] !== k || r[29] !== H || r[30] !== y ? (Y = y && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(lo, {
				className: `react-flow__controls-fitview`,
				onClick: H,
				title: k[`controls.fitView.ariaLabel`],
				"aria-label": k[`controls.fitView.ariaLabel`],
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(oo, {})
			}), r[28] = k, r[29] = H, r[30] = y, r[31] = Y) : Y = r[31];
			let te;
			r[32] !== k || r[33] !== A || r[34] !== W || r[35] !== b ? (te = b && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(lo, {
				className: `react-flow__controls-interactive`,
				onClick: W,
				title: k[`controls.interactive.ariaLabel`],
				"aria-label": k[`controls.interactive.ariaLabel`],
				children: (0, react_jsx_runtime.jsx)(A ? co : so, {})
			}), r[32] = k, r[33] = A, r[34] = W, r[35] = b, r[36] = te) : te = r[36];
			let ne;
			return r[37] !== m || r[38] !== x || r[39] !== i || r[40] !== K || r[41] !== q || r[42] !== J || r[43] !== Y || r[44] !== te ? (ne = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(Yt, {
				className: K,
				position: x,
				style: i,
				"data-testid": `rf__controls`,
				"aria-label": q,
				children: [
					J,
					Y,
					te,
					m
				]
			}), r[37] = m, r[38] = x, r[39] = i, r[40] = K, r[41] = q, r[42] = J, r[43] = Y, r[44] = te, r[45] = ne) : ne = r[45], ne;
		}
		function fo(e) {
			return e.ariaLabelConfig;
		}
		function po(e) {
			return e.maxZoom;
		}
		function mo(e) {
			return e.minZoom;
		}
		function ho(e) {
			return e.elementsSelectable;
		}
		function go(e) {
			return e.nodesConnectable;
		}
		function _o(e) {
			return e.nodesDraggable;
		}
		uo.displayName = `Controls`;
		const vo = (0, react.memo)(uo);
		function yo(n) {
			let r = (0, import_dist.c)(22), { id: i, x: a, y: o, width: s, height: c, style: l, color: u, strokeColor: d, strokeWidth: f, className: p, borderRadius: m, shapeRendering: h, selected: g, onClick: _ } = n, v;
			r[0] === l ? v = r[1] : (v = l || {}, r[0] = l, r[1] = v);
			let { background: y, backgroundColor: b } = v, x = u || y || b, S;
			r[2] !== p || r[3] !== g ? (S = cc([
				`react-flow__minimap-node`,
				{ selected: g },
				p
			]), r[2] = p, r[3] = g, r[4] = S) : S = r[4];
			let C;
			r[5] !== x || r[6] !== d || r[7] !== f ? (C = {
				fill: x,
				stroke: d,
				strokeWidth: f
			}, r[5] = x, r[6] = d, r[7] = f, r[8] = C) : C = r[8];
			let w;
			r[9] !== i || r[10] !== _ ? (w = _ ? (e) => _(e, i) : void 0, r[9] = i, r[10] = _, r[11] = w) : w = r[11];
			let T;
			return r[12] !== m || r[13] !== c || r[14] !== h || r[15] !== S || r[16] !== C || r[17] !== w || r[18] !== s || r[19] !== a || r[20] !== o ? (T = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`rect`, {
				className: S,
				x: a,
				y: o,
				rx: m,
				ry: m,
				width: s,
				height: c,
				style: C,
				shapeRendering: h,
				onClick: w
			}), r[12] = m, r[13] = c, r[14] = h, r[15] = S, r[16] = C, r[17] = w, r[18] = s, r[19] = a, r[20] = o, r[21] = T) : T = r[21], T;
		}
		const bo = (0, react.memo)(yo);
		const xo = (e) => e.nodes.map((e) => e.id);
		const So = (e) => e instanceof Function ? e : () => e;
		function Co(t) {
			let n = (0, import_dist.c)(25), { nodeStrokeColor: r, nodeColor: i, nodeClassName: a, nodeBorderRadius: o, nodeStrokeWidth: s, nodeComponent: c, onClick: l } = t, u = a === void 0 ? `` : a, d = o === void 0 ? 5 : o, f = c === void 0 ? bo : c, p = Lt(Mt(xo)), m;
			n[0] === i ? m = n[1] : (m = So(i), n[0] = i, n[1] = m);
			let h = m, g;
			n[2] === r ? g = n[3] : (g = So(r), n[2] = r, n[3] = g);
			let _ = g, v;
			n[4] === u ? v = n[5] : (v = So(u), n[4] = u, n[5] = v);
			let y = v, b = typeof window > `u` || `chrome` in window && window.chrome ? `crispEdges` : `geometricPrecision`, x;
			if (n[6] !== f || n[7] !== d || n[8] !== y || n[9] !== h || n[10] !== p || n[11] !== _ || n[12] !== s || n[13] !== l) {
				let e;
				n[15] !== f || n[16] !== d || n[17] !== y || n[18] !== h || n[19] !== _ || n[20] !== s || n[21] !== l ? (e = (e) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(To, {
					id: e,
					nodeColorFunc: h,
					nodeStrokeColorFunc: _,
					nodeClassNameFunc: y,
					nodeBorderRadius: d,
					nodeStrokeWidth: s,
					NodeComponent: f,
					onClick: l,
					shapeRendering: b
				}, e), n[15] = f, n[16] = d, n[17] = y, n[18] = h, n[19] = _, n[20] = s, n[21] = l, n[22] = e) : e = n[22], x = p.map(e), n[6] = f, n[7] = d, n[8] = y, n[9] = h, n[10] = p, n[11] = _, n[12] = s, n[13] = l, n[14] = x;
			} else x = n[14];
			let S;
			return n[23] === x ? S = n[24] : (S = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(react_jsx_runtime.Fragment, { children: x }), n[23] = x, n[24] = S), S;
		}
		function wo(t) {
			let n = (0, import_dist.c)(27), { id: r, nodeColorFunc: i, nodeStrokeColorFunc: a, nodeClassNameFunc: o, nodeBorderRadius: s, nodeStrokeWidth: c, shapeRendering: l, NodeComponent: u, onClick: d } = t, f = Kr(r);
			if (!f || f.hidden) return null;
			let p;
			n[0] === f ? p = n[1] : (p = getNodeDimensions(f), n[0] = f, n[1] = p);
			let { width: m, height: h } = p;
			if (m === 0 || h === 0) return null;
			let g = f.internals.userNode, { x: _, y: v } = f.internals.positionAbsolute, y = g.style, b = !!g.selected, x;
			n[2] !== g || n[3] !== o ? (x = o(g), n[2] = g, n[3] = o, n[4] = x) : x = n[4];
			let S;
			n[5] !== g || n[6] !== i ? (S = i(g), n[5] = g, n[6] = i, n[7] = S) : S = n[7];
			let C;
			n[8] !== g || n[9] !== a ? (C = a(g), n[8] = g, n[9] = a, n[10] = C) : C = n[10];
			let w;
			return n[11] !== u || n[12] !== h || n[13] !== g.id || n[14] !== g.style || n[15] !== s || n[16] !== c || n[17] !== d || n[18] !== l || n[19] !== b || n[20] !== x || n[21] !== S || n[22] !== C || n[23] !== m || n[24] !== _ || n[25] !== v ? (w = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(u, {
				x: _,
				y: v,
				width: m,
				height: h,
				style: y,
				selected: b,
				className: x,
				color: S,
				borderRadius: s,
				strokeColor: C,
				strokeWidth: c,
				shapeRendering: l,
				onClick: d,
				id: g.id
			}), n[11] = u, n[12] = h, n[13] = g.id, n[14] = g.style, n[15] = s, n[16] = c, n[17] = d, n[18] = l, n[19] = b, n[20] = x, n[21] = S, n[22] = C, n[23] = m, n[24] = _, n[25] = v, n[26] = w) : w = n[26], w;
		}
		const To = (0, react.memo)(wo);
		var Eo = (0, react.memo)(Co);
		const Do = (e) => !e.hidden;
		const Oo = ({ transform: e, width: t, height: n }) => ({
			transform: e,
			width: t,
			height: n
		});
		const ko = (e, t) => {
			let n = {
				x: -t.transform[0] / t.transform[2],
				y: -t.transform[1] / t.transform[2],
				width: t.width / t.transform[2],
				height: t.height / t.transform[2]
			}, r = !1;
			for (let t of e.nodeLookup.values()) if (!t.hidden) {
				r = !0;
				break;
			}
			return {
				viewBB: n,
				boundingRect: r ? getBoundsOfRects(getInternalNodesBounds(e.nodeLookup, { filter: Do }), n) : n,
				flowWidth: t.width,
				flowHeight: t.height
			};
		};
		const Ao = (e, t) => e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
		const jo = (e, t) => Ao(e.viewBB, t.viewBB) && Ao(e.boundingRect, t.boundingRect) && e.flowWidth === t.flowWidth && e.flowHeight === t.flowHeight;
		function Mo(n) {
			let r = (0, import_dist.c)(70), { style: i, className: a, nodeStrokeColor: o, nodeColor: s, nodeClassName: c, nodeBorderRadius: l, nodeStrokeWidth: u, nodeComponent: d, bgColor: f, maskColor: p, maskStrokeColor: m, maskStrokeWidth: h, position: g, onClick: _, onNodeClick: v, pannable: y, zoomable: b, ariaLabel: x, inversePan: C, zoomStep: w, offsetScale: T, width: E, height: D } = n, O = c === void 0 ? `` : c, k = l === void 0 ? 5 : l, A = g === void 0 ? `bottom-right` : g, j = y !== void 0 && y, M = b !== void 0 && b, N = w === void 0 ? 1 : w, P = T === void 0 ? 5 : T, { optionsStore: F, viewportStore: I, nodesStore: L } = $(), R = (0, react.useRef)(null), ee = Q(Io), z = Q(Fo), B = Q(Po), V = Q(No), H = Ft(Mt(Oo)), U;
			r[0] === H ? U = r[1] : (U = (e) => ko(e, H), r[0] = H, r[1] = U);
			let { viewBB: W, boundingRect: G, flowWidth: K, flowHeight: q } = Lt(Bt(U, jo)), J;
			r[2] !== i?.width || r[3] !== E ? (J = E ?? parsePixelValue(i?.width, 200), r[2] = i?.width, r[3] = E, r[4] = J) : J = r[4];
			let Y = J, te;
			r[5] !== D || r[6] !== i?.height ? (te = D ?? parsePixelValue(i?.height, 150), r[5] = D, r[6] = i?.height, r[7] = te) : te = r[7];
			let ne = te, re = G.width / Y, ie = G.height / ne, ae = Math.max(re, ie), oe = ae * Y, se = ae * ne, ce = P * ae, le = G.x - (oe - G.width) / 2 - ce, ue = G.y - (se - G.height) / 2 - ce, de = oe + ce * 2, fe = se + ce * 2, pe = `react-flow__minimap-desc-${ee}`, me = (0, react.useRef)(), he = (0, react.useRef)(ae), ge, _e;
			r[8] === ae ? (ge = r[9], _e = r[10]) : (ge = () => {
				he.current = ae;
			}, _e = [ae], r[8] = ae, r[9] = ge, r[10] = _e), En(ge, _e);
			let ve;
			r[11] !== F || r[12] !== I ? (ve = () => {
				let e = F.getState().panZoom;
				if (R.current && e) return me.current = XYMinimap({
					domNode: R.current,
					panZoom: e,
					getTransform: () => I.getState().transform,
					getViewScale: () => he.current
				}), () => {
					me.current?.destroy();
				};
			}, r[11] = F, r[12] = I, r[13] = ve) : ve = r[13];
			let ye;
			r[14] !== F || r[15] !== z || r[16] !== I ? (ye = [
				z,
				F,
				I
			], r[14] = F, r[15] = z, r[16] = I, r[17] = ye) : ye = r[17], (0, react.useEffect)(ve, ye);
			let be, xe;
			r[18] !== q || r[19] !== K || r[20] !== C || r[21] !== j || r[22] !== B || r[23] !== N || r[24] !== M ? (be = () => {
				me.current?.update({
					translateExtent: B,
					width: K,
					height: q,
					inversePan: C,
					pannable: j,
					zoomStep: N,
					zoomable: M
				});
			}, xe = [
				j,
				M,
				C,
				N,
				B,
				K,
				q
			], r[18] = q, r[19] = K, r[20] = C, r[21] = j, r[22] = B, r[23] = N, r[24] = M, r[25] = be, r[26] = xe) : (be = r[25], xe = r[26]), (0, react.useEffect)(be, xe);
			let Se;
			r[27] === _ ? Se = r[28] : (Se = _ ? (e) => {
				let [t, n] = me.current?.pointer(e) || [0, 0];
				_(e, {
					x: t,
					y: n
				});
			} : void 0, r[27] = _, r[28] = Se);
			let Ce = Se, we;
			r[29] !== L || r[30] !== v ? (we = (e, t) => {
				let n = L.getState().nodeLookup.get(t);
				n && v && v(e, n.internals.userNode);
			}, r[29] = L, r[30] = v, r[31] = we) : we = r[31];
			let Te = v ? we : void 0, Ee = x ?? V[`minimap.ariaLabel`], De = typeof f == `string` ? f : void 0, Oe = typeof p == `string` ? p : void 0, ke = typeof m == `string` ? m : void 0, Ae = typeof h == `number` ? h * ae : void 0, je = typeof s == `string` ? s : void 0, Me = typeof o == `string` ? o : void 0, Ne = typeof u == `number` ? u : void 0, Pe;
			r[32] !== i || r[33] !== De || r[34] !== Oe || r[35] !== ke || r[36] !== Ae || r[37] !== je || r[38] !== Me || r[39] !== Ne ? (Pe = {
				...i,
				"--xy-minimap-background-color-props": De,
				"--xy-minimap-mask-background-color-props": Oe,
				"--xy-minimap-mask-stroke-color-props": ke,
				"--xy-minimap-mask-stroke-width-props": Ae,
				"--xy-minimap-node-background-color-props": je,
				"--xy-minimap-node-stroke-color-props": Me,
				"--xy-minimap-node-stroke-width-props": Ne
			}, r[32] = i, r[33] = De, r[34] = Oe, r[35] = ke, r[36] = Ae, r[37] = je, r[38] = Me, r[39] = Ne, r[40] = Pe) : Pe = r[40];
			let Fe = Pe, Ie;
			r[41] === a ? Ie = r[42] : (Ie = cc([`react-flow__minimap`, a]), r[41] = a, r[42] = Ie);
			let Le = `${le} ${ue} ${de} ${fe}`, Re;
			r[43] !== Ee || r[44] !== pe ? (Re = Ee && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`title`, {
				id: pe,
				children: Ee
			}), r[43] = Ee, r[44] = pe, r[45] = Re) : Re = r[45];
			let ze = v ? Te : void 0, Be;
			r[46] !== k || r[47] !== O || r[48] !== s || r[49] !== d || r[50] !== o || r[51] !== u || r[52] !== ze ? (Be = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Eo, {
				onClick: ze,
				nodeColor: s,
				nodeStrokeColor: o,
				nodeBorderRadius: k,
				nodeClassName: O,
				nodeStrokeWidth: u,
				nodeComponent: d
			}), r[46] = k, r[47] = O, r[48] = s, r[49] = d, r[50] = o, r[51] = u, r[52] = ze, r[53] = Be) : Be = r[53];
			let Ve = `M${le - ce},${ue - ce}h${de + ce * 2}v${fe + ce * 2}h${-de - ce * 2}z
        M${W.x},${W.y}h${W.width}v${W.height}h${-W.width}z`, He;
			r[54] === Ve ? He = r[55] : (He = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`path`, {
				className: `react-flow__minimap-mask`,
				d: Ve,
				fillRule: `evenodd`,
				pointerEvents: `none`
			}), r[54] = Ve, r[55] = He);
			let Ue;
			r[56] !== ne || r[57] !== Y || r[58] !== pe || r[59] !== Ce || r[60] !== Le || r[61] !== Re || r[62] !== Be || r[63] !== He ? (Ue = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(`svg`, {
				width: Y,
				height: ne,
				viewBox: Le,
				className: `react-flow__minimap-svg`,
				role: `img`,
				"aria-labelledby": pe,
				ref: R,
				onClick: Ce,
				children: [
					Re,
					Be,
					He
				]
			}), r[56] = ne, r[57] = Y, r[58] = pe, r[59] = Ce, r[60] = Le, r[61] = Re, r[62] = Be, r[63] = He, r[64] = Ue) : Ue = r[64];
			let We;
			return r[65] !== A || r[66] !== Fe || r[67] !== Ie || r[68] !== Ue ? (We = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Yt, {
				position: A,
				style: Fe,
				className: Ie,
				"data-testid": `rf__minimap`,
				children: Ue
			}), r[65] = A, r[66] = Fe, r[67] = Ie, r[68] = Ue, r[69] = We) : We = r[69], We;
		}
		function No(e) {
			return e.ariaLabelConfig;
		}
		function Po(e) {
			return e.translateExtent;
		}
		function Fo(e) {
			return e.panZoom;
		}
		function Io(e) {
			return e.rfId;
		}
		Mo.displayName = `MiniMap`;
		const Lo = (0, react.memo)(Mo);
		const Ro = {
			[ResizeControlVariant.Line]: `right`,
			[ResizeControlVariant.Handle]: `bottom-right`
		};
		function zo(n) {
			let r = (0, import_dist.c)(37), { nodeId: i, position: a, variant: o, className: s, style: c, children: l, color: u, minWidth: d, minHeight: f, maxWidth: p, maxHeight: m, keepAspectRatio: h, resizeDirection: g, autoScale: v, shouldResize: y, onResizeStart: b, onResize: x, onResizeEnd: S } = n, C = o === void 0 ? ResizeControlVariant.Handle : o, T = c === void 0 ? void 0 : c, E = d === void 0 ? 10 : d, D = f === void 0 ? 10 : f, O = p === void 0 ? Number.MAX_VALUE : p, k = m === void 0 ? Number.MAX_VALUE : m, A = h !== void 0 && h, j = v === void 0 || v, M = mr(), N = typeof i == `string` ? i : M, { optionsStore: P, viewportStore: F, nodesStore: I } = $(), L = (0, react.useRef)(null), R = C === ResizeControlVariant.Handle, ee;
			r[0] !== j || r[1] !== R ? (ee = (e) => R && j ? `${Math.max(1 / e.transform[2], 1)}` : void 0, r[0] = j, r[1] = R, r[2] = ee) : ee = r[2];
			let z = Ft(ee), V = (0, react.useRef)(null), H = a ?? Ro[C], U, W;
			r[3] !== H || r[4] !== N || r[5] !== A || r[6] !== k || r[7] !== O || r[8] !== D || r[9] !== E || r[10] !== I || r[11] !== x || r[12] !== S || r[13] !== b || r[14] !== P || r[15] !== g || r[16] !== y || r[17] !== F ? (U = () => {
				if (L.current && N) return V.current || (V.current = XYResizer({
					domNode: L.current,
					nodeId: N,
					getStoreItems: () => {
						let { nodeLookup: e } = I.getState(), { transform: t } = F.getState(), { snapGrid: n, snapToGrid: r, nodeOrigin: i, domNode: a } = P.getState();
						return {
							nodeLookup: e,
							transform: t,
							snapGrid: n,
							snapToGrid: r,
							nodeOrigin: i,
							paneDomNode: a
						};
					},
					onChange: (e, t) => {
						let { emitNodeChanges: n, nodeOrigin: r } = P.getState(), { nodeLookup: i, parentLookup: a } = I.getState(), o = [], s = {
							x: e.x,
							y: e.y
						}, c = i.get(N);
						if (c && c.expandParent && c.parentId) {
							let t = c.origin ?? r, n = e.width ?? c.measured.width ?? 0, l = e.height ?? c.measured.height ?? 0, d = handleExpandParent([{
								id: c.id,
								parentId: c.parentId,
								rect: {
									width: n,
									height: l,
									...evaluateAbsolutePosition({
										x: e.x ?? c.position.x,
										y: e.y ?? c.position.y
									}, {
										width: n,
										height: l
									}, c.parentId, i, t)
								}
							}], i, a, r);
							o.push(...d), s.x = e.x === void 0 ? void 0 : Math.max(t[0] * n, e.x), s.y = e.y === void 0 ? void 0 : Math.max(t[1] * l, e.y);
						}
						if (s.x !== void 0 && s.y !== void 0 && o.push(positionChange(N, s)), e.width !== void 0 && e.height !== void 0) {
							let t = {
								id: N,
								type: `dimensions`,
								resizing: !0,
								setAttributes: g ? g === `horizontal` ? `width` : `height` : !0,
								dimensions: {
									width: e.width,
									height: e.height
								}
							};
							o.push(t);
						}
						for (let e of t) {
							let t = {
								...e,
								type: `position`
							};
							o.push(t);
						}
						n(o);
					},
					onEnd: (e) => {
						let { width: t, height: n } = e, r = {
							id: N,
							type: `dimensions`,
							resizing: !1,
							dimensions: {
								width: t,
								height: n
							}
						};
						P.getState().emitNodeChanges([r]);
					}
				})), V.current.update({
					controlPosition: H,
					boundaries: {
						minWidth: E,
						minHeight: D,
						maxWidth: O,
						maxHeight: k
					},
					keepAspectRatio: A,
					resizeDirection: g,
					onResizeStart: b,
					onResize: x,
					onResizeEnd: S,
					shouldResize: y
				}), () => {
					V.current?.destroy();
				};
			}, W = [
				H,
				E,
				D,
				O,
				k,
				A,
				b,
				x,
				S,
				y,
				N,
				g,
				P,
				I,
				F
			], r[3] = H, r[4] = N, r[5] = A, r[6] = k, r[7] = O, r[8] = D, r[9] = E, r[10] = I, r[11] = x, r[12] = S, r[13] = b, r[14] = P, r[15] = g, r[16] = y, r[17] = F, r[18] = U, r[19] = W) : (U = r[18], W = r[19]), (0, react.useEffect)(U, W);
			let G, K;
			if (r[20] !== s || r[21] !== H || r[22] !== R || r[23] !== C) {
				let e = H.split(`-`);
				G = R ? `backgroundColor` : `borderColor`, K = cc([
					`react-flow__resize-control`,
					`nodrag`,
					...e,
					C,
					s
				]), r[20] = s, r[21] = H, r[22] = R, r[23] = C, r[24] = G, r[25] = K;
			} else G = r[24], K = r[25];
			let q;
			r[26] !== u || r[27] !== G ? (q = u && { [G]: u }, r[26] = u, r[27] = G, r[28] = q) : q = r[28];
			let J;
			r[29] !== z || r[30] !== T || r[31] !== q ? (J = {
				...T,
				scale: z,
				...q
			}, r[29] = z, r[30] = T, r[31] = q, r[32] = J) : J = r[32];
			let Y;
			return r[33] !== l || r[34] !== K || r[35] !== J ? (Y = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(`div`, {
				className: K,
				ref: L,
				style: J,
				children: l
			}), r[33] = l, r[34] = K, r[35] = J, r[36] = Y) : Y = r[36], Y;
		}
		(0, react.memo)(zo);
		//#endregion
		//#region src/core/tokens.js
		/**
		* Design token utilities: reference detection, resolution, CSS custom property
		* generation, and CSS injection sanitization.
		*
		* Pure ESM, zero dependencies, browser & Node safe.
		*/
		const TOKEN_REF_RE = /^\$[a-zA-Z][a-zA-Z0-9._-]*$/;
		const SAFE_DATA_IMAGE_URL_RE = /^url\(\s*(['"]?)data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[A-Za-z0-9+/=]+\1\s*\)$/i;
		const CSS_URL_RE = /url\s*\(/i;
		const DANGEROUS_CSS_RE = /(?:[{}<>\r\n]|<\/\s*style|<!--|-->|@import|expression\s*\(|-webkit-image-set\s*\(|image-set\s*\(|cross-fade\s*\(|\bsrc\s*\(|behavior\s*:|-moz-binding|javascript\s*:|vbscript\s*:|[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f])/i;
		/**
		* Check whether a CSS property value is safe against CSS injection.
		* Rejects `;`, `{`, `}`, `<`, `>`, line breaks (`\r`, `\n`), `</style`,
		* `@import`, `expression(`, `image-set(`, `-webkit-image-set(`, `src(`,
		* `cross-fade(`, `javascript:`, `vbscript:`, control characters, and `url(`
		* unless it is a strictly valid base64 raster data URI.
		*
		* @param {unknown} value
		* @returns {boolean}
		*/
		function isSafeCssValue(value) {
			if (typeof value === "number") return Number.isFinite(value);
			if (typeof value !== "string") return false;
			const trimmed = value.trim();
			if (!trimmed) return false;
			if (DANGEROUS_CSS_RE.test(value)) return false;
			if (CSS_URL_RE.test(trimmed)) return SAFE_DATA_IMAGE_URL_RE.test(trimmed);
			if (trimmed.includes(";") || trimmed.includes("\\")) return false;
			return true;
		}
		/**
		* Convert a token key (with or without leading `$`) into a sanitized CSS
		* custom property name (`--wf-token-<sanitized>`).
		*
		* @param {string} key
		* @returns {string}
		*/
		function tokenVarName(key) {
			return `--wf-token-${(typeof key === "string" ? key.replace(/^\$/, "") : "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "unknown"}`;
		}
		/**
		* Check whether a value is a token reference string starting with `$`.
		*
		* @param {unknown} val
		* @returns {val is string}
		*/
		function isTokenRef(val) {
			return typeof val === "string" && TOKEN_REF_RE.test(val);
		}
		/**
		* Get the active theme's token map from a project `tokens` object.
		*
		* @param {{ activeTheme?: string, themes?: Record<string, Record<string, string>> } | undefined} tokens
		* @returns {Record<string, string>}
		*/
		function getActiveTokenMap(tokens) {
			if (!tokens || typeof tokens !== "object" || !tokens.themes || typeof tokens.themes !== "object") return {};
			const active = tokens.activeTheme;
			if (typeof active === "string" && Object.prototype.hasOwnProperty.call(tokens.themes, active)) {
				const map = tokens.themes[active];
				return map && typeof map === "object" ? map : {};
			}
			return {};
		}
		/**
		* Resolve a token reference (or plain value) to its raw JS value.
		* Follows chained token references with cycle protection.
		*
		* @param {unknown} val
		* @param {Record<string, string>} [tokenMap={}]
		* @returns {unknown}
		*/
		function resolveTokenValue(val, tokenMap = {}) {
			if (!isTokenRef(val)) return val;
			const visited = /* @__PURE__ */ new Set();
			let current = val;
			while (isTokenRef(current)) {
				const key = current.slice(1);
				if (visited.has(key)) return val;
				visited.add(key);
				if (!tokenMap || !Object.prototype.hasOwnProperty.call(tokenMap, key)) return val;
				current = tokenMap[key];
			}
			return current;
		}
		/**
		* Resolve a token reference (or plain value) into a safe CSS value string.
		* Token references emit `var(--wf-token-<sanitized>, <fallback>)` when the
		* resolved fallback is present and safe.
		*
		* @param {unknown} val
		* @param {Record<string, string>} [tokenMap={}]
		* @returns {string}
		*/
		function resolveTokenCss(val, tokenMap = {}) {
			if (typeof val === "number") return Number.isFinite(val) ? String(val) : "";
			if (typeof val !== "string") return "";
			if (isTokenRef(val)) {
				const varName = tokenVarName(val.slice(1));
				const resolved = resolveTokenValue(val, tokenMap);
				if (resolved !== val && typeof resolved === "string" && isSafeCssValue(resolved)) return `var(${varName}, ${resolved.trim()})`;
				if (typeof resolved === "number" && Number.isFinite(resolved)) return `var(${varName}, ${resolved})`;
				return `var(${varName})`;
			}
			return isSafeCssValue(val) ? val.trim() : "";
		}
		/**
		* Resolve every entry in a style object against `tokenMap`.
		* When `css: true`, values are compiled to safe CSS strings (with `var(...)`
		* for tokens) and unsafe values are omitted.
		*
		* @param {Record<string, unknown> | undefined} style
		* @param {Record<string, string>} [tokenMap={}]
		* @param {{ css?: boolean }} [options={}]
		* @returns {Record<string, string | number>}
		*/
		function resolveStyleTokens(style, tokenMap = {}, options = {}) {
			const { css = false } = options;
			/** @type {Record<string, string | number>} */
			const out = {};
			if (!style || typeof style !== "object") return out;
			for (const [key, rawVal] of Object.entries(style)) {
				if (rawVal === void 0 || rawVal === null) continue;
				if (css) {
					const resolved = resolveTokenCss(rawVal, tokenMap);
					if (resolved !== "") out[key] = resolved;
				} else {
					const resolved = resolveTokenValue(rawVal, tokenMap);
					if (typeof resolved === "string" || typeof resolved === "number") out[key] = resolved;
				}
			}
			return out;
		}
		/**
		* Sanitize a CSS selector used for scoping generated token custom properties.
		*
		* @param {string} scopeSelector
		* @returns {string}
		*/
		function sanitizeScopeSelector(scopeSelector) {
			if (typeof scopeSelector !== "string") return ":root";
			const trimmed = scopeSelector.trim();
			if (!trimmed || /[{};<>]|<\/\s*style/i.test(trimmed)) return ":root";
			return trimmed;
		}
		/**
		* Generate a CSS custom property block for the active theme tokens.
		* Unsafe token values are rejected and omitted.
		*
		* @param {{ activeTheme?: string, themes?: Record<string, Record<string, string>> }} tokens
		* @param {string} [scopeSelector=':root']
		* @returns {string}
		*/
		function buildTokensCss(tokens, scopeSelector = ":root") {
			const selector = sanitizeScopeSelector(scopeSelector);
			const map = getActiveTokenMap(tokens);
			const lines = [];
			for (const [key, rawVal] of Object.entries(map)) {
				const resolved = resolveTokenValue(rawVal, map);
				const strVal = typeof resolved === "number" && Number.isFinite(resolved) ? String(resolved) : typeof resolved === "string" ? resolved.trim() : "";
				if (!strVal || !isSafeCssValue(strVal)) continue;
				lines.push(`  ${tokenVarName(key)}: ${strVal};`);
			}
			if (lines.length === 0) return `${selector} {}`;
			return `${selector} {\n${lines.join("\n")}\n}`;
		}
		//#endregion
		//#region src/core/schema.js
		const DEVICE_PRESETS = Object.freeze({
			mobile: Object.freeze({
				width: 390,
				height: 844,
				label: "Mobile"
			}),
			tablet: Object.freeze({
				width: 768,
				height: 1024,
				label: "Tablet"
			}),
			web: Object.freeze({
				width: 1280,
				height: 800,
				label: "Web"
			}),
			desktop: Object.freeze({
				width: 1440,
				height: 900,
				label: "Desktop"
			})
		});
		const NODE_TYPES = Object.freeze([
			"frame",
			"stack",
			"grid",
			"text",
			"rect",
			"image",
			"icon",
			"control",
			"table",
			"vector",
			"slot",
			"instance"
		]);
		Object.freeze([
			"input",
			"textarea",
			"select",
			"checkbox",
			"toggle"
		]);
		Object.freeze([
			"boolean",
			"number",
			"string",
			"color"
		]);
		Object.freeze([
			"click",
			"change",
			"submit",
			"hover",
			"delay"
		]);
		Object.freeze([
			"goto",
			"openOverlay",
			"closeOverlay",
			"setVar",
			"toggleVar",
			"swapVariant",
			"setTheme"
		]);
		Object.freeze([
			"instant",
			"dissolve",
			"slide",
			"smart"
		]);
		Object.freeze([
			"button",
			"link",
			"heading",
			"tab",
			"tabpanel",
			"nav",
			"header",
			"main",
			"footer",
			"dialog",
			"card",
			"badge"
		]);
		Object.freeze(["wireframe", "architecture"]);
		Object.freeze([
			"mobile",
			"tablet",
			"web",
			"desktop",
			"custom"
		]);
		Object.freeze([
			"generating",
			"ready",
			"error"
		]);
		Object.freeze([
			"fixed",
			"hug",
			"fill"
		]);
		Object.freeze(["row", "column"]);
		const ID_RE = /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/;
		const SAFE_DATA_IMAGE_RE = /^data:image\/(?:png|jpeg|jpg|gif|webp|avif);base64,[A-Za-z0-9+/=]+$/i;
		const SAFE_SVG_PATH_D_RE = /^[MmLlHhVvCcSsQqTtAaZz0-9.,+\-eE\s]+$/;
		const SAFE_VIEWBOX_RE = /^\s*-?\d+(?:\.\d+)?\s+-?\d+(?:\.\d+)?\s+\d+(?:\.\d+)?\s+\d+(?:\.\d+)?\s*$/;
		/**
		* Check whether a string is a strict valid Scene Graph ID:
		* `^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$`.
		*
		* @param {unknown} id
		* @returns {id is string}
		*/
		function isValidId(id) {
			return typeof id === "string" && ID_RE.test(id);
		}
		/**
		* Sanitize an arbitrary input string into a valid Scene Graph ID.
		*
		* @param {unknown} input
		* @param {string} [fallback='node']
		* @returns {string}
		*/
		function sanitizeId(input, fallback = "node") {
			const safeFallback = isValidId(fallback) ? fallback : "node";
			if (typeof input !== "string") return safeFallback;
			const cleaned = input.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64);
			if (!cleaned || !/^[a-z0-9]/.test(cleaned)) {
				const prefixed = `id-${cleaned}`.replace(/-+$/g, "").slice(0, 64);
				return isValidId(prefixed) ? prefixed : safeFallback;
			}
			return isValidId(cleaned) ? cleaned : safeFallback;
		}
		/**
		* Validate an `image.src` URL against dangerous schemes (`javascript:`,
		* `vbscript:`, `data:text/html`, `data:image/svg+xml`, etc.).
		* Allows `http://`, `https://`, safe relative paths, and base64 raster data URIs.
		*
		* @param {unknown} src
		* @returns {boolean}
		*/
		function isSafeImageSrc(src) {
			if (typeof src !== "string") return false;
			const normalized = src.replace(/[\u0000-\u001f\u007f]+/g, "").trim();
			if (!normalized) return false;
			const lower = normalized.toLowerCase();
			if (lower.startsWith("javascript:") || lower.startsWith("vbscript:") || lower.startsWith("blob:")) return false;
			if (lower.startsWith("data:")) return SAFE_DATA_IMAGE_RE.test(normalized);
			if (lower.startsWith("https://") || lower.startsWith("http://")) return true;
			if (normalized.startsWith("//")) return false;
			const firstSlash = normalized.indexOf("/");
			const firstColon = normalized.indexOf(":");
			if (firstColon !== -1 && (firstSlash === -1 || firstColon < firstSlash)) return false;
			return true;
		}
		/**
		* Validate an SVG path `d` attribute strictly (commands & numbers only).
		*
		* @param {unknown} d
		* @returns {boolean}
		*/
		function isSafeSvgPath(d) {
			return typeof d === "string" && d.trim().length > 0 && d.length <= 2e4 && SAFE_SVG_PATH_D_RE.test(d);
		}
		/**
		* Validate an SVG `viewBox` string (`minX minY width height`).
		*
		* @param {unknown} viewBox
		* @returns {boolean}
		*/
		function isSafeViewBox(viewBox) {
			return typeof viewBox === "string" && SAFE_VIEWBOX_RE.test(viewBox);
		}
		/**
		* Find a node by ID anywhere inside a SceneNode tree (including `slotChildren`).
		*
		* @param {object | null | undefined} root
		* @param {string} id
		* @returns {object | null}
		*/
		function findNodeById(root, id) {
			if (!root || typeof root !== "object") return null;
			if (root.id === id) return root;
			if (Array.isArray(root.children)) for (const child of root.children) {
				const found = findNodeById(child, id);
				if (found) return found;
			}
			if (root.slotChildren && typeof root.slotChildren === "object") for (const children of Object.values(root.slotChildren)) {
				if (!Array.isArray(children)) continue;
				for (const child of children) {
					const found = findNodeById(child, id);
					if (found) return found;
				}
			}
			return null;
		}
		/**
		* Immutably update a node matching `id` inside a SceneNode tree.
		* `updater` may be a function `(node) => nextNode` or a plain patch object.
		*
		* @param {object} root
		* @param {string} id
		* @param {((node: object) => object) | Record<string, any>} updater
		* @returns {object}
		*/
		function updateNodeById(root, id, updater) {
			if (!root || typeof root !== "object") return root;
			if (root.id === id) {
				if (typeof updater === "function") return updater(root);
				return {
					...root,
					...updater
				};
			}
			let changed = false;
			let nextChildren = root.children;
			if (Array.isArray(root.children)) {
				const mapped = root.children.map((child) => {
					const next = updateNodeById(child, id, updater);
					if (next !== child) changed = true;
					return next;
				});
				if (changed) nextChildren = mapped;
			}
			let nextSlotChildren = root.slotChildren;
			if (root.slotChildren && typeof root.slotChildren === "object") {
				let slotChanged = false;
				const mappedSlots = {};
				for (const [slotName, children] of Object.entries(root.slotChildren)) {
					if (!Array.isArray(children)) {
						mappedSlots[slotName] = children;
						continue;
					}
					let arrChanged = false;
					const mapped = children.map((child) => {
						const next = updateNodeById(child, id, updater);
						if (next !== child) arrChanged = true;
						return next;
					});
					if (arrChanged) {
						slotChanged = true;
						mappedSlots[slotName] = mapped;
					} else mappedSlots[slotName] = children;
				}
				if (slotChanged) {
					changed = true;
					nextSlotChildren = mappedSlots;
				}
			}
			if (!changed) return root;
			const clone = { ...root };
			if (nextChildren !== root.children) clone.children = nextChildren;
			if (nextSlotChildren !== root.slotChildren) clone.slotChildren = nextSlotChildren;
			return clone;
		}
		/**
		* Immutably append a child node to the node matching `parentId`.
		* Works for container nodes (`frame`, `stack`, `slot`).
		*
		* @param {object} root
		* @param {string} parentId
		* @param {object} child
		* @returns {object}
		*/
		function appendChildById(root, parentId, child) {
			return updateNodeById(root, parentId, (node) => {
				const existing = Array.isArray(node.children) ? node.children : [];
				return {
					...node,
					children: [...existing, child]
				};
			});
		}
		/**
		* Immutably remove the node matching `id` from a SceneNode tree.
		* Returns `null` if the root node itself matches `id`.
		*
		* @param {object} root
		* @param {string} id
		* @returns {object | null}
		*/
		function removeNodeById(root, id) {
			if (!root || typeof root !== "object") return root;
			if (root.id === id) return null;
			let changed = false;
			let nextChildren = root.children;
			if (Array.isArray(root.children)) {
				const filtered = [];
				for (const child of root.children) {
					if (child && child.id === id) {
						changed = true;
						continue;
					}
					const next = removeNodeById(child, id);
					if (next !== child) changed = true;
					if (next !== null) filtered.push(next);
				}
				if (changed) nextChildren = filtered;
			}
			let nextSlotChildren = root.slotChildren;
			if (root.slotChildren && typeof root.slotChildren === "object") {
				let slotChanged = false;
				const mappedSlots = {};
				for (const [slotName, children] of Object.entries(root.slotChildren)) {
					if (!Array.isArray(children)) {
						mappedSlots[slotName] = children;
						continue;
					}
					let arrChanged = false;
					const filtered = [];
					for (const child of children) {
						if (child && child.id === id) {
							arrChanged = true;
							continue;
						}
						const next = removeNodeById(child, id);
						if (next !== child) arrChanged = true;
						if (next !== null) filtered.push(next);
					}
					if (arrChanged) {
						slotChanged = true;
						mappedSlots[slotName] = filtered;
					} else mappedSlots[slotName] = children;
				}
				if (slotChanged) {
					changed = true;
					nextSlotChildren = mappedSlots;
				}
			}
			if (!changed) return root;
			const clone = { ...root };
			if (nextChildren !== root.children) clone.children = nextChildren;
			if (nextSlotChildren !== root.slotChildren) clone.slotChildren = nextSlotChildren;
			return clone;
		}
		//#endregion
		//#region src/core/icons.js
		/**
		* Embedded crisp Lucide-style inline SVG icons (24x24 viewBox, stroke currentColor).
		* Pure ESM, zero external CDN URLs, browser & Node safe.
		*/
		/**
		* Escape a string for safe inclusion inside an HTML/SVG attribute value.
		*
		* @param {unknown} value
		* @returns {string}
		*/
		function escapeAttr(value) {
			return String(value ?? "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
		}
		/**
		* Map of 36 crisp Lucide-style icon inner SVG paths (24x24 viewBox).
		*/
		const ICONS = Object.freeze({
			home: "<path d=\"M3 10.5 12 3l9 7.5\"/><path d=\"M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5\"/>",
			search: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-3.5-3.5\"/>",
			user: "<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M5 20a7 7 0 0 1 14 0\"/>",
			users: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M3 20a6 6 0 0 1 12 0\"/><path d=\"M16 4.8a3.5 3.5 0 0 1 0 6.4\"/><path d=\"M18 14.5a5 5 0 0 1 3 5.5\"/>",
			settings: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z\"/>",
			bell: "<path d=\"M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8\"/><path d=\"M13.73 21a2 2 0 0 1-3.46 0\"/>",
			mail: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m3 7 9 6 9-6\"/>",
			lock: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>",
			eye: "<path d=\"M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
			check: "<path d=\"m5 12.5 4.5 4.5L19 7.5\"/>",
			x: "<path d=\"M18 6 6 18\"/><path d=\"m6 6 12 12\"/>",
			plus: "<path d=\"M12 5v14\"/><path d=\"M5 12h14\"/>",
			minus: "<path d=\"M5 12h14\"/>",
			edit: "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z\"/>",
			trash: "<path d=\"M3 6h18\"/><path d=\"M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2\"/><path d=\"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6\"/><path d=\"M10 11v6\"/><path d=\"M14 11v6\"/>",
			"arrow-right": "<path d=\"M5 12h14\"/><path d=\"m13 6 6 6-6 6\"/>",
			"arrow-left": "<path d=\"M19 12H5\"/><path d=\"m11 6-6 6 6 6\"/>",
			"chevron-down": "<path d=\"m6 9 6 6 6-6\"/>",
			"chevron-right": "<path d=\"m9 6 6 6-6 6\"/>",
			menu: "<path d=\"M4 6h16\"/><path d=\"M4 12h16\"/><path d=\"M4 18h16\"/>",
			star: "<path d=\"m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9L12 3Z\"/>",
			heart: "<path d=\"M19.5 12.6 12 20l-7.5-7.4A4.9 4.9 0 0 1 11.4 5.7L12 6.3l.6-.6a4.9 4.9 0 0 1 6.9 6.9Z\"/>",
			calendar: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M16 3v4\"/><path d=\"M8 3v4\"/><path d=\"M3 10h18\"/>",
			clock: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>",
			chart: "<path d=\"M3 3v18h18\"/><path d=\"M8 17v-5\"/><path d=\"M13 17V8\"/><path d=\"M18 17v-3\"/>",
			folder: "<path d=\"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z\"/>",
			file: "<path d=\"M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z\"/><path d=\"M14 3v5h5\"/>",
			download: "<path d=\"M12 3v12\"/><path d=\"m7 10 5 5 5-5\"/><path d=\"M5 21h14\"/>",
			upload: "<path d=\"M12 15V3\"/><path d=\"m7 8 5-5 5 5\"/><path d=\"M5 21h14\"/>",
			zap: "<path d=\"M13 2 4 14h7l-1 8 9-12h-7l1-8Z\"/>",
			shield: "<path d=\"M12 3 4 6v6c0 5 3.4 8.5 8 10 4.6-1.5 8-5 8-10V6l-8-3Z\"/>",
			info: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5\"/><path d=\"M12 8h.01\"/>",
			alert: "<path d=\"M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z\"/><path d=\"M12 9v4\"/><path d=\"M12 17h.01\"/>",
			layers: "<path d=\"m12 3 9 5-9 5-9-5 9-5Z\"/><path d=\"m3 12 9 5 9-5\"/><path d=\"m3 16 9 5 9-5\"/>",
			layout: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"M9 10v10\"/>",
			grid: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>"
		});
		const ICON_NAMES = Object.freeze(Object.keys(ICONS));
		const FALLBACK_INNER = "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/>";
		/**
		* Render an inline SVG icon string with safely escaped attributes.
		* Falls back to a clean neutral icon if `name` is unknown.
		*
		* @param {string} name
		* @param {{ size?: number, color?: string, strokeWidth?: number, className?: string }} [options={}]
		* @returns {string}
		*/
		function getIconSvg(name, options = {}) {
			const { size = 20, color = "currentColor", strokeWidth = 2, className = "" } = options;
			const safeSize = typeof size === "number" && Number.isFinite(size) && size > 0 ? Math.max(8, Math.min(256, size)) : 20;
			const safeStrokeWidth = typeof strokeWidth === "number" && Number.isFinite(strokeWidth) && strokeWidth > 0 ? Math.max(.5, Math.min(6, strokeWidth)) : 2;
			const safeColor = typeof color === "string" && isSafeCssValue(color) ? color.trim() : "currentColor";
			const key = typeof name === "string" ? name.trim().toLowerCase() : "";
			const inner = Object.prototype.hasOwnProperty.call(ICONS, key) ? ICONS[key] : FALLBACK_INNER;
			const classAttr = className ? ` class="${escapeAttr(className)}"` : "";
			return `<svg xmlns="http://www.w3.org/2000/svg" width="${escapeAttr(safeSize)}" height="${escapeAttr(safeSize)}" viewBox="0 0 24 24" fill="none" stroke="${escapeAttr(safeColor)}" stroke-width="${escapeAttr(safeStrokeWidth)}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" data-wf-icon="${escapeAttr(key || "unknown")}"${classAttr}>${inner}</svg>`;
		}
		/**
		* Check whether a value is a plain object.
		*
		* @param {unknown} value
		* @returns {value is Record<string, any>}
		*/
		function isPlainObject(value) {
			return Boolean(value) && typeof value === "object" && !Array.isArray(value);
		}
		/**
		* Select the best matching variant from a `ComponentSet`.
		* Strategy:
		*  1. Exact match against `{ ...defaultVariant, ...requestedProps }`.
		*  2. Best partial match (+2 per requested prop match, +1 per default prop match).
		*  3. Fallback to `variants[0]`.
		*
		* @param {object | null | undefined} componentSet
		* @param {Record<string, string>} [requestedProps={}]
		* @returns {object | null}
		*/
		function selectVariant(componentSet, requestedProps = {}) {
			const variants = Array.isArray(componentSet?.variants) ? componentSet.variants : [];
			if (variants.length === 0) return null;
			const defaults = isPlainObject(componentSet.defaultVariant) ? componentSet.defaultVariant : {};
			const requested = isPlainObject(requestedProps) ? requestedProps : {};
			const desired = {
				...defaults,
				...requested
			};
			const desiredKeys = Object.keys(desired);
			for (const variant of variants) {
				const props = isPlainObject(variant.props) ? variant.props : {};
				if (Object.keys(props).length !== desiredKeys.length) continue;
				if (desiredKeys.every((k) => props[k] === desired[k])) return variant;
			}
			let bestVariant = variants[0];
			let bestScore = -1;
			const reqKeys = Object.keys(requested);
			const defKeys = Object.keys(defaults);
			for (const variant of variants) {
				const props = isPlainObject(variant.props) ? variant.props : {};
				let score = 0;
				for (const k of reqKeys) if (props[k] === requested[k]) score += 2;
				for (const k of defKeys) if (!(k in requested) && props[k] === defaults[k]) score += 1;
				if (score > bestScore) {
					bestScore = score;
					bestVariant = variant;
				}
			}
			return bestVariant;
		}
		/**
		* Recursively scan a node tree for `slot` nodes.
		*
		* @param {object} node
		* @param {Map<string, string>} found
		*/
		function scanSlots(node, found) {
			if (!node || typeof node !== "object") return;
			if (node.type === "slot" && typeof node.slotName === "string" && !found.has(node.slotName)) found.set(node.slotName, typeof node.name === "string" && node.name ? node.name : node.slotName);
			if (Array.isArray(node.children)) for (const child of node.children) scanSlots(child, found);
		}
		/**
		* Collect all slots declared on a `ComponentSet` or present inside its variant trees.
		*
		* @param {object | null | undefined} componentSet
		* @returns {Array<{ name: string, label: string }>}
		*/
		function collectSlots(componentSet) {
			/** @type {Map<string, string>} */
			const map = /* @__PURE__ */ new Map();
			if (Array.isArray(componentSet?.slots)) {
				for (const slot of componentSet.slots) if (slot && typeof slot.name === "string" && !map.has(slot.name)) map.set(slot.name, typeof slot.label === "string" && slot.label ? slot.label : slot.name);
			}
			if (Array.isArray(componentSet?.variants)) for (const variant of componentSet.variants) scanSlots(variant?.root, map);
			return Array.from(map.entries()).map(([name, label]) => ({
				name,
				label
			}));
		}
		/**
		* Merge two override objects with `outer` taking precedence over `inner`.
		*
		* @param {object | undefined} inner
		* @param {object | undefined} outer
		* @returns {object | undefined}
		*/
		function mergeOverride(inner, outer) {
			if (!inner && !outer) return void 0;
			if (!inner) return outer;
			if (!outer) return inner;
			return {
				...inner,
				...outer,
				...inner.style || outer.style ? { style: {
					...inner.style || {},
					...outer.style || {}
				} } : {},
				...inner.variant || outer.variant ? { variant: {
					...inner.variant || {},
					...outer.variant || {}
				} } : {},
				...inner.slotChildren || outer.slotChildren ? { slotChildren: {
					...inner.slotChildren || {},
					...outer.slotChildren || {}
				} } : {}
			};
		}
		/**
		* Extract the direct override for a node and any prefixed child overrides
		* that should be forwarded into a nested instance.
		*
		* Supports both direct ID targeting (`'btn-submit'`, `'btn-submit/label'`)
		* and relative path targeting (`'footer/btn-submit'`, `'footer/btn-submit/label'`).
		*
		* @param {Record<string, object> | undefined} overrideMap
		* @param {string} nodeId
		* @param {string} localPath
		* @returns {{ self: object | undefined, children: Record<string, object> }}
		*/
		function extractOverridesForNode(overrideMap, nodeId, localPath) {
			if (!isPlainObject(overrideMap)) return {
				self: void 0,
				children: {}
			};
			let self = void 0;
			if (localPath && localPath !== nodeId && Object.prototype.hasOwnProperty.call(overrideMap, localPath)) self = mergeOverride(self, overrideMap[localPath]);
			if (nodeId && Object.prototype.hasOwnProperty.call(overrideMap, nodeId)) self = mergeOverride(overrideMap[nodeId], self);
			/** @type {Record<string, object>} */
			const children = {};
			const idPrefix = `${nodeId}/`;
			const pathPrefix = localPath && localPath !== nodeId ? `${localPath}/` : "";
			for (const [key, val] of Object.entries(overrideMap)) {
				if (!isPlainObject(val)) continue;
				if (pathPrefix && key.startsWith(pathPrefix)) {
					const rest = key.slice(pathPrefix.length);
					if (rest) children[rest] = mergeOverride(children[rest], val);
					continue;
				}
				if (nodeId && key.startsWith(idPrefix)) {
					const rest = key.slice(idPrefix.length);
					if (rest) children[rest] = mergeOverride(val, children[rest]);
				}
			}
			return {
				self,
				children
			};
		}
		/**
		* Merge nested override maps with `outer` taking precedence over `inner`.
		*
		* @param {Record<string, object> | undefined} innerMap
		* @param {Record<string, object> | undefined} outerMap
		* @returns {Record<string, object>}
		*/
		function mergeOverrideMaps(innerMap, outerMap) {
			/** @type {Record<string, object>} */
			const out = {};
			if (isPlainObject(innerMap)) for (const [k, v] of Object.entries(innerMap)) out[k] = v;
			if (isPlainObject(outerMap)) for (const [k, v] of Object.entries(outerMap)) out[k] = mergeOverride(out[k], v);
			return out;
		}
		/**
		* Filter `slotChildren` to slots compatible with the target `ComponentSet`.
		* Used when `swapInstance` switches an instance's `componentId`.
		*
		* @param {Record<string, object[]> | undefined} slotChildren
		* @param {object} targetComponentSet
		* @returns {Record<string, object[]>}
		*/
		function filterCompatibleSlotChildren(slotChildren, targetComponentSet) {
			if (!isPlainObject(slotChildren)) return {};
			const compatible = new Set(collectSlots(targetComponentSet).map((s) => s.name));
			/** @type {Record<string, object[]>} */
			const out = {};
			for (const [slotName, nodes] of Object.entries(slotChildren)) if (compatible.has(slotName) && Array.isArray(nodes)) out[slotName] = nodes;
			return out;
		}
		/**
		* Build a safe error placeholder node for cycle, max_depth, or missing_component.
		*
		* @param {object} node
		* @param {'cycle' | 'max_depth' | 'missing_component'} errorType
		* @param {string} componentId
		* @param {string} instancePath
		* @returns {object}
		*/
		function createErrorPlaceholder(node, errorType, componentId, instancePath) {
			const labels = {
				cycle: `Circular ref: ${componentId}`,
				max_depth: `Max depth reached: ${componentId}`,
				missing_component: `Missing component: ${componentId}`
			};
			return {
				id: node.id,
				type: "rect",
				name: labels[errorType] || "Instance error",
				_error: errorType,
				instancePath,
				sourceComponentId: componentId,
				style: {
					width: node.width ?? "160px",
					height: node.height ?? "40px",
					background: "#FEF2F2",
					border: "1px dashed #EF4444",
					borderRadius: "6px",
					color: "#B91C1C",
					fontSize: "12px",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					padding: "6px 10px",
					...isPlainObject(node.style) ? node.style : {}
				}
			};
		}
		/**
		* Apply scalar/style override properties onto a resolved non-instance node.
		*
		* @param {object} node
		* @param {object | undefined} override
		* @returns {object}
		*/
		function applyNodeOverride(node, override) {
			if (!isPlainObject(override)) return node;
			const next = { ...node };
			if (override.hidden !== void 0) next.hidden = override.hidden;
			if (override.goto !== void 0) next.goto = override.goto;
			if (override.style !== void 0) next.style = {
				...isPlainObject(node.style) ? node.style : {},
				...override.style
			};
			if (node.type === "text" && override.text !== void 0) next.text = override.text;
			if (node.type === "icon" && override.icon !== void 0) next.icon = override.icon;
			if (node.type === "image") {
				if (override.src !== void 0) next.src = override.src;
				if (override.label !== void 0) next.label = override.label;
			}
			if (node.type !== "text" && node.type !== "image" && override.label !== void 0) next.name = override.label;
			return next;
		}
		/**
		* Resolve a SceneNode recursively.
		*
		* @param {object} node
		* @param {object} project
		* @param {object} ctx
		* @returns {object}
		*/
		function resolveNodeInternal(node, project, ctx) {
			if (!node || typeof node !== "object") return node;
			const { ancestors, depth, parentInstancePath, localPathPrefix, overrideMap, slotContext } = ctx;
			const localPath = localPathPrefix ? `${localPathPrefix}/${node.id}` : node.id;
			const currentInstancePath = parentInstancePath ? `${parentInstancePath}/${node.id}` : ctx.inInstance ? node.id : void 0;
			const { self: selfOverride, children: forwardedOverrides } = extractOverridesForNode(overrideMap, node.id, localPath);
			if (node.type === "instance") {
				const instancePath = parentInstancePath ? `${parentInstancePath}/${node.id}` : node.id;
				const isSwapped = Boolean(selfOverride?.componentId && selfOverride.componentId !== node.componentId);
				const effectiveComponentId = selfOverride?.componentId ?? node.componentId;
				if (depth >= 12) return createErrorPlaceholder(node, "max_depth", effectiveComponentId, instancePath);
				if (ancestors.has(effectiveComponentId)) return createErrorPlaceholder(node, "cycle", effectiveComponentId, instancePath);
				const components = isPlainObject(project?.components) ? project.components : {};
				const componentSet = Object.prototype.hasOwnProperty.call(components, effectiveComponentId) ? components[effectiveComponentId] : null;
				if (!componentSet) return createErrorPlaceholder(node, "missing_component", effectiveComponentId, instancePath);
				const variant = selectVariant(componentSet, {
					...isPlainObject(node.variant) ? node.variant : {},
					...isPlainObject(selfOverride?.variant) ? selfOverride.variant : {}
				});
				if (!variant || !variant.root) return createErrorPlaceholder(node, "missing_component", effectiveComponentId, instancePath);
				const baseSlots = isSwapped ? filterCompatibleSlotChildren(node.slotChildren, componentSet) : isPlainObject(node.slotChildren) ? node.slotChildren : {};
				const overrideSlots = isPlainObject(selfOverride?.slotChildren) ? selfOverride.slotChildren : {};
				const effectiveSlotChildren = {
					...baseSlots,
					...overrideSlots
				};
				const effectiveOverrides = mergeOverrideMaps(node.overrides, forwardedOverrides);
				const callerSlotCtx = {
					ancestors,
					depth: depth + 1,
					parentInstancePath: instancePath,
					localPathPrefix: "",
					overrideMap: {},
					slotContext,
					inInstance: true
				};
				const nextAncestors = new Set(ancestors);
				nextAncestors.add(effectiveComponentId);
				const innerRoot = variant.root;
				const resolvedRoot = resolveTemplateNode(innerRoot, project, {
					ancestors: nextAncestors,
					depth: depth + 1,
					parentInstancePath: instancePath,
					localPathPrefix: "",
					overrideMap: effectiveOverrides,
					slotContext: {
						slotChildren: effectiveSlotChildren,
						callerCtx: callerSlotCtx
					},
					inInstance: true
				}, true);
				const mergedStyle = {
					...isPlainObject(resolvedRoot.style) ? resolvedRoot.style : {},
					...isPlainObject(node.style) ? node.style : {},
					...isPlainObject(selfOverride?.style) ? selfOverride.style : {}
				};
				if (node.width !== void 0 && mergedStyle.width === void 0) mergedStyle.width = node.width;
				if (node.height !== void 0 && mergedStyle.height === void 0) mergedStyle.height = node.height;
				const result = {
					...resolvedRoot,
					id: node.id,
					name: node.name ?? resolvedRoot.name ?? componentSet.name,
					instancePath,
					sourceComponentId: effectiveComponentId,
					sourceVariantId: variant.id,
					sourceVariantProps: isPlainObject(variant.props) ? { ...variant.props } : {},
					style: mergedStyle
				};
				if (node.hidden !== void 0) result.hidden = node.hidden;
				if (selfOverride?.hidden !== void 0) result.hidden = selfOverride.hidden;
				if (node.goto !== void 0) result.goto = node.goto;
				if (selfOverride?.goto !== void 0) result.goto = selfOverride.goto;
				if (node.width !== void 0) result.width = node.width;
				if (node.height !== void 0) result.height = node.height;
				if (resolvedRoot.type === "text" && selfOverride?.text !== void 0) result.text = selfOverride.text;
				return result;
			}
			if (node.type === "slot") {
				const slotName = node.slotName;
				const provided = slotContext?.slotChildren && Object.prototype.hasOwnProperty.call(slotContext.slotChildren, slotName) ? slotContext.slotChildren[slotName] : void 0;
				let resolvedChildren;
				if (Array.isArray(provided)) {
					const callerCtx = slotContext?.callerCtx || ctx;
					resolvedChildren = provided.map((child) => resolveNodeInternal(child, project, callerCtx));
				} else if (Array.isArray(node.children)) {
					const childCtx = {
						...ctx,
						localPathPrefix: localPath
					};
					resolvedChildren = node.children.map((child) => resolveNodeInternal(child, project, childCtx));
				} else resolvedChildren = [];
				return applyNodeOverride({
					...node,
					slotName,
					children: resolvedChildren,
					...currentInstancePath ? { instancePath: currentInstancePath } : {}
				}, selfOverride);
			}
			let resolved = {
				...node,
				...currentInstancePath ? { instancePath: currentInstancePath } : {}
			};
			if (Array.isArray(node.children)) {
				const childCtx = {
					...ctx,
					localPathPrefix: localPath
				};
				resolved.children = node.children.map((child) => resolveNodeInternal(child, project, childCtx));
			}
			resolved = applyNodeOverride(resolved, selfOverride);
			return resolved;
		}
		/**
		* Resolve a variant's root node inside an instance without treating the root's
		* own ID as an extra path prefix for its direct children.
		*
		* @param {object} rootNode
		* @param {object} project
		* @param {object} ctx
		* @param {boolean} isVariantRoot
		* @returns {object}
		*/
		function resolveTemplateNode(rootNode, project, ctx, isVariantRoot) {
			if (!isVariantRoot || !rootNode || typeof rootNode !== "object") return resolveNodeInternal(rootNode, project, ctx);
			if (rootNode.type === "instance" || rootNode.type === "slot") return resolveNodeInternal(rootNode, project, ctx);
			const resolved = { ...rootNode };
			if (Array.isArray(rootNode.children)) resolved.children = rootNode.children.map((child) => resolveNodeInternal(child, project, ctx));
			return resolved;
		}
		/**
		* Expand all `instance` and `slot` nodes in a SceneNode tree against `project`.
		*
		* @param {object} root
		* @param {object} project
		* @param {{ ancestors?: Set<string>, depth?: number, instancePath?: string }} [options={}]
		* @returns {object}
		*/
		function resolveTree(root, project, options = {}) {
			const { ancestors = /* @__PURE__ */ new Set(), depth = 0, instancePath = "" } = options;
			return resolveNodeInternal(root, project, {
				ancestors: new Set(ancestors),
				depth,
				parentInstancePath: instancePath,
				localPathPrefix: "",
				overrideMap: {},
				slotContext: null,
				inInstance: Boolean(instancePath)
			});
		}
		//#endregion
		//#region src/core/compiler.js
		/**
		* Scene Graph v2 HTML/CSS compiler.
		* Compiles resolved SceneNode trees into clean, self-contained semantic HTML
		* with scoped CSS custom properties, zero external CDN URLs, XSS escaping,
		* previewBridge postMessage support, and offline multi-screen switcher export.
		*
		* Pure ESM, zero dependencies, browser & Node safe.
		*/
		const STYLE_PROP_RE = /^(?:--[a-zA-Z0-9-]+|[a-z][a-z0-9-]*)$/;
		const UNITLESS_PROPS = /* @__PURE__ */ new Set([
			"opacity",
			"z-index",
			"font-weight",
			"line-height",
			"flex",
			"flex-grow",
			"flex-shrink",
			"order"
		]);
		/**
		* Escape text content or attribute values for safe HTML output.
		*
		* @param {unknown} value
		* @returns {string}
		*/
		function escapeHtml(value) {
			return String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
		}
		/**
		* Escape closing `<\/script` tags inside user/AI-provided JavaScript so it
		* cannot prematurely terminate an inline `<script>` block.
		*
		* @param {unknown} script
		* @returns {string}
		*/
		function escapeScriptContent(script) {
			return String(script ?? "").replace(/<\/(script)/gi, "<\\/$1");
		}
		/**
		* Serialize a value as JSON safe for embedding inside an inline `<script>`.
		*
		* @param {unknown} value
		* @returns {string}
		*/
		function safeJsonForScript(value) {
			return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
		}
		/**
		* Convert a camelCase CSS property name to kebab-case.
		*
		* @param {string} prop
		* @returns {string}
		*/
		function toKebabCase(prop) {
			if (prop.startsWith("--")) return prop;
			return prop.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
		}
		/**
		* Format a numeric or string dimension value into a safe CSS length string.
		*
		* @param {unknown} val
		* @param {Record<string, string>} tokenMap
		* @returns {string}
		*/
		function formatCssLength(val, tokenMap) {
			if (typeof val === "number" && Number.isFinite(val)) return `${val}px`;
			if (typeof val === "string") return resolveTokenCss(val, tokenMap);
			return "";
		}
		/**
		* Serialize a resolved style map into a safe inline CSS declaration string.
		*
		* @param {Record<string, string | number>} styleMap
		* @param {Record<string, string>} tokenMap
		* @returns {string}
		*/
		function serializeStyle(styleMap, tokenMap) {
			const resolved = resolveStyleTokens(styleMap, tokenMap, { css: true });
			const parts = [];
			for (const [rawKey, rawVal] of Object.entries(resolved)) {
				const key = toKebabCase(rawKey);
				if (!STYLE_PROP_RE.test(key)) continue;
				let valStr;
				if (typeof rawVal === "number") {
					if (!Number.isFinite(rawVal)) continue;
					valStr = UNITLESS_PROPS.has(key) ? String(rawVal) : `${rawVal}px`;
				} else if (typeof rawVal === "string") {
					if (!isSafeCssValue(rawVal)) continue;
					valStr = rawVal.trim();
				} else continue;
				parts.push(`${key}: ${valStr}`);
			}
			return parts.join("; ");
		}
		/**
		* Build common `data-wf-*` and interaction attributes for a node element.
		*
		* @param {object} node
		* @returns {string}
		*/
		function buildCommonAttrs(node) {
			const attrs = [];
			if (typeof node.id === "string" && node.id) attrs.push(`data-wf-node-id="${escapeHtml(node.id)}"`);
			if (typeof node.type === "string" && node.type) attrs.push(`data-wf-type="${escapeHtml(node.type)}"`);
			if (typeof node.instancePath === "string" && node.instancePath) attrs.push(`data-wf-instance-path="${escapeHtml(node.instancePath)}"`);
			if (typeof node.sourceComponentId === "string" && node.sourceComponentId) attrs.push(`data-wf-component-id="${escapeHtml(node.sourceComponentId)}"`);
			if (typeof node.sourceVariantId === "string" && node.sourceVariantId) attrs.push(`data-wf-variant-id="${escapeHtml(node.sourceVariantId)}"`);
			if (typeof node.goto === "string" && node.goto) {
				attrs.push(`data-wf-goto="${escapeHtml(node.goto)}"`);
				if (node.role !== "button" && node.type !== "control") {
					attrs.push("role=\"button\"");
					attrs.push("tabindex=\"0\"");
				}
			}
			if (typeof node.role === "string" && node.role) attrs.push(`data-wf-role="${escapeHtml(node.role)}"`);
			if (node.disabled) attrs.push("data-wf-disabled=\"true\"");
			if (node.bind && typeof node.bind === "object") attrs.push(`data-wf-bind="${escapeHtml(JSON.stringify(node.bind))}"`);
			if (Array.isArray(node.interactions) && node.interactions.length > 0) attrs.push(`data-wf-interactions="${escapeHtml(JSON.stringify(node.interactions))}"`);
			if (node.transition && typeof node.transition === "object") attrs.push(`data-wf-transition="${escapeHtml(JSON.stringify(node.transition))}"`);
			if (node._error) attrs.push(`data-wf-error="${escapeHtml(node._error)}"`);
			return attrs.join(" ");
		}
		/**
		* Choose an accessible semantic HTML tag for container/text nodes.
		*/
		function pickSemanticTag(node, fallback = "div") {
			if (node.role === "button") return "button";
			if (node.role === "heading") return "h2";
			if (node.role === "nav") return "nav";
			if (node.role === "header") return "header";
			if (node.role === "main") return "main";
			if (node.role === "footer") return "footer";
			if (node.role === "dialog") return "section";
			return fallback;
		}
		/**
		* Compile a single resolved SceneNode (and its descendants) into semantic HTML.
		*
		* @param {object | null | undefined} resolvedNode
		* @param {Record<string, string>} [tokenMap={}]
		* @param {{ includeHidden?: boolean }} [opts={}]
		* @returns {string}
		*/
		function compileNodeHtml(resolvedNode, tokenMap = {}, opts = {}) {
			if (!resolvedNode || typeof resolvedNode !== "object") return "";
			if (resolvedNode.hidden && !opts.includeHidden) return "";
			/** @type {Record<string, any>} */
			const baseStyle = { boxSizing: "border-box" };
			if (resolvedNode.hidden && opts.includeHidden) baseStyle.display = "none";
			if (resolvedNode.goto || Array.isArray(resolvedNode.interactions) && resolvedNode.interactions.some((i) => i?.trigger === "click")) baseStyle.cursor = "pointer";
			const nodeStyle = resolvedNode.style && typeof resolvedNode.style === "object" ? resolvedNode.style : {};
			switch (resolvedNode.type) {
				case "frame": {
					const style = {
						...baseStyle,
						position: "relative",
						...nodeStyle
					};
					if (resolvedNode.width !== void 0 && style.width === void 0) style.width = formatCssLength(resolvedNode.width, tokenMap);
					if (resolvedNode.height !== void 0 && style.height === void 0) style.height = formatCssLength(resolvedNode.height, tokenMap);
					const childrenHtml = Array.isArray(resolvedNode.children) ? resolvedNode.children.map((c) => compileNodeHtml(c, tokenMap, opts)).join("") : "";
					const styleAttr = serializeStyle(style, tokenMap);
					const tag = pickSemanticTag(resolvedNode, "div");
					const extra = tag === "button" ? " type=\"button\" class=\"wf-el-btn\"" : resolvedNode.role === "dialog" ? " role=\"dialog\" aria-modal=\"true\" class=\"wf-el-dialog\"" : "";
					return `<${tag} ${buildCommonAttrs(resolvedNode)}${extra} style="${escapeHtml(styleAttr)}">${childrenHtml}</${tag}>`;
				}
				case "stack": {
					const style = {
						...baseStyle,
						display: "flex",
						flexDirection: resolvedNode.direction === "row" ? "row" : "column"
					};
					if (resolvedNode.gap !== void 0) style.gap = formatCssLength(resolvedNode.gap, tokenMap);
					if (resolvedNode.padding !== void 0) style.padding = formatCssLength(resolvedNode.padding, tokenMap);
					if (resolvedNode.align !== void 0) style.alignItems = resolvedNode.align;
					if (resolvedNode.justify !== void 0) style.justifyContent = resolvedNode.justify;
					if (resolvedNode.wrap !== void 0) style.flexWrap = resolvedNode.wrap === true ? "wrap" : resolvedNode.wrap === false ? "nowrap" : resolvedNode.wrap;
					if (resolvedNode.sizing && typeof resolvedNode.sizing === "object") {
						if (resolvedNode.sizing.w === "fill") {
							style.width = "100%";
							if (style.flex === void 0) style.flex = "1 1 auto";
						} else if (resolvedNode.sizing.w === "hug") style.width = "fit-content";
						if (resolvedNode.sizing.h === "fill") {
							style.height = "100%";
							if (style.flex === void 0) style.flex = "1 1 auto";
						} else if (resolvedNode.sizing.h === "hug") style.height = "fit-content";
					}
					Object.assign(style, nodeStyle);
					if (resolvedNode.width !== void 0 && nodeStyle.width === void 0) style.width = formatCssLength(resolvedNode.width, tokenMap);
					if (resolvedNode.height !== void 0 && nodeStyle.height === void 0) style.height = formatCssLength(resolvedNode.height, tokenMap);
					const childrenHtml = Array.isArray(resolvedNode.children) ? resolvedNode.children.map((c) => compileNodeHtml(c, tokenMap, opts)).join("") : "";
					const styleAttr = serializeStyle(style, tokenMap);
					const tag = pickSemanticTag(resolvedNode, "div");
					let className = "";
					if (tag === "button") className = "wf-el-btn";
					else if (resolvedNode.role === "card") className = "wf-el-card";
					else if (resolvedNode.role === "dialog") className = "wf-el-dialog";
					else if (resolvedNode.role === "badge") className = "wf-el-badge";
					else if (resolvedNode.role === "link") className = "wf-el-link";
					const extra = `${tag === "button" ? ` type="button"${resolvedNode.disabled ? " disabled" : ""}` : ""}${resolvedNode.role === "dialog" ? " role=\"dialog\" aria-modal=\"true\"" : ""}${className ? ` class="${className}"` : ""}`;
					return `<${tag} ${buildCommonAttrs(resolvedNode)}${extra} style="${escapeHtml(styleAttr)}">${childrenHtml}</${tag}>`;
				}
				case "grid": {
					const style = {
						...baseStyle,
						display: "grid"
					};
					if (typeof resolvedNode.columns === "number" && Number.isFinite(resolvedNode.columns)) style.gridTemplateColumns = `repeat(${resolvedNode.columns}, minmax(0, 1fr))`;
					else if (typeof resolvedNode.columns === "string") style.gridTemplateColumns = resolvedNode.columns;
					else style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
					if (typeof resolvedNode.rows === "number" && Number.isFinite(resolvedNode.rows)) style.gridTemplateRows = `repeat(${resolvedNode.rows}, auto)`;
					else if (typeof resolvedNode.rows === "string") style.gridTemplateRows = resolvedNode.rows;
					if (resolvedNode.gap !== void 0) style.gap = formatCssLength(resolvedNode.gap, tokenMap);
					if (resolvedNode.padding !== void 0) style.padding = formatCssLength(resolvedNode.padding, tokenMap);
					if (resolvedNode.align !== void 0) style.alignItems = resolvedNode.align;
					if (resolvedNode.justify !== void 0) style.justifyItems = resolvedNode.justify;
					Object.assign(style, nodeStyle);
					if (resolvedNode.width !== void 0 && nodeStyle.width === void 0) style.width = formatCssLength(resolvedNode.width, tokenMap);
					if (resolvedNode.height !== void 0 && nodeStyle.height === void 0) style.height = formatCssLength(resolvedNode.height, tokenMap);
					const childrenHtml = Array.isArray(resolvedNode.children) ? resolvedNode.children.map((c) => compileNodeHtml(c, tokenMap, opts)).join("") : "";
					const styleAttr = serializeStyle(style, tokenMap);
					return `<div ${buildCommonAttrs(resolvedNode)} class="wf-el-grid" style="${escapeHtml(styleAttr)}">${childrenHtml}</div>`;
				}
				case "control": {
					const kind = resolvedNode.controlKind || "input";
					const disabledAttr = resolvedNode.disabled ? " disabled" : "";
					const bindVarAttr = resolvedNode.bindVar ? ` data-wf-bind-var="${escapeHtml(resolvedNode.bindVar)}"` : "";
					const style = {
						...baseStyle,
						...nodeStyle
					};
					if (resolvedNode.width !== void 0 && style.width === void 0) style.width = formatCssLength(resolvedNode.width, tokenMap);
					if (resolvedNode.height !== void 0 && style.height === void 0) style.height = formatCssLength(resolvedNode.height, tokenMap);
					const styleAttr = serializeStyle(style, tokenMap);
					if (kind === "checkbox" || kind === "toggle") {
						const checkedAttr = resolvedNode.checked ? " checked" : "";
						const wrapClass = kind === "toggle" ? "wf-el-toggle" : "wf-el-checkbox";
						const trackHtml = kind === "toggle" ? "<span class=\"wf-el-toggle__track\" aria-hidden=\"true\"><span class=\"wf-el-toggle__thumb\"></span></span>" : "";
						const labelHtml = resolvedNode.label ? `<span class="wf-el-control-label">${escapeHtml(resolvedNode.label)}</span>` : "";
						return `<label ${buildCommonAttrs(resolvedNode)} class="${wrapClass}" style="${escapeHtml(styleAttr)}"><input type="checkbox"${checkedAttr}${disabledAttr}${bindVarAttr} />${trackHtml}${labelHtml}</label>`;
					}
					if (kind === "textarea") {
						const placeholderAttr = resolvedNode.placeholder ? ` placeholder="${escapeHtml(resolvedNode.placeholder)}"` : "";
						return `<textarea ${buildCommonAttrs(resolvedNode)} class="wf-el-control"${placeholderAttr}${disabledAttr}${bindVarAttr} style="${escapeHtml(styleAttr)}">${escapeHtml(resolvedNode.value ?? "")}</textarea>`;
					}
					if (kind === "select") {
						const optionsHtml = (Array.isArray(resolvedNode.options) ? resolvedNode.options : []).map((opt) => {
							const val = typeof opt === "string" ? opt : opt.value;
							const lbl = typeof opt === "string" ? opt : opt.label;
							const sel = resolvedNode.value !== void 0 && String(resolvedNode.value) === String(val) ? " selected" : "";
							return `<option value="${escapeHtml(val)}"${sel}>${escapeHtml(lbl)}</option>`;
						}).join("");
						return `<select ${buildCommonAttrs(resolvedNode)} class="wf-el-control"${disabledAttr}${bindVarAttr} style="${escapeHtml(styleAttr)}">${optionsHtml}</select>`;
					}
					const placeholderAttr = resolvedNode.placeholder ? ` placeholder="${escapeHtml(resolvedNode.placeholder)}"` : "";
					const valueAttr = resolvedNode.value !== void 0 ? ` value="${escapeHtml(resolvedNode.value)}"` : "";
					return `<input type="text" ${buildCommonAttrs(resolvedNode)} class="wf-el-control"${placeholderAttr}${valueAttr}${disabledAttr}${bindVarAttr} style="${escapeHtml(styleAttr)}" />`;
				}
				case "table": {
					const cols = Array.isArray(resolvedNode.columns) ? resolvedNode.columns : [];
					const rows = Array.isArray(resolvedNode.rows) ? resolvedNode.rows : [];
					const styleAttr = serializeStyle({
						...baseStyle,
						...nodeStyle
					}, tokenMap);
					const cls = ["wf-el-table"];
					if (resolvedNode.striped) cls.push("is-striped");
					if (resolvedNode.compact) cls.push("is-compact");
					const captionHtml = resolvedNode.caption ? `<caption>${escapeHtml(resolvedNode.caption)}</caption>` : "";
					const thHtml = cols.map((col) => {
						return `<th scope="col"${col.align ? ` style="text-align: ${escapeHtml(col.align)}"` : ""}>${escapeHtml(col.label)}</th>`;
					}).join("");
					const tbodyHtml = rows.map((row) => {
						return `<tr>${cols.map((col) => {
							const cell = row ? row[col.key] : "";
							const alignStyle = col.align ? ` style="text-align: ${escapeHtml(col.align)}"` : "";
							if (cell && typeof cell === "object" && typeof cell.type === "string") return `<td${alignStyle}>${compileNodeHtml(cell, tokenMap, opts)}</td>`;
							return `<td${alignStyle}>${escapeHtml(cell ?? "")}</td>`;
						}).join("")}</tr>`;
					}).join("");
					return `<div ${buildCommonAttrs(resolvedNode)} class="wf-el-table-wrap" style="${escapeHtml(styleAttr)}"><table class="${cls.join(" ")}">${captionHtml}<thead><tr>${thHtml}</tr></thead><tbody>${tbodyHtml}</tbody></table></div>`;
				}
				case "vector": {
					const vb = isSafeViewBox(resolvedNode.viewBox) ? resolvedNode.viewBox.trim() : "0 0 24 24";
					const w = resolvedNode.width !== void 0 ? formatCssLength(resolvedNode.width, tokenMap) : "";
					const h = resolvedNode.height !== void 0 ? formatCssLength(resolvedNode.height, tokenMap) : "";
					const style = {
						...baseStyle,
						display: "block",
						overflow: "visible",
						...nodeStyle
					};
					if (w && style.width === void 0) style.width = w;
					if (h && style.height === void 0) style.height = h;
					const styleAttr = serializeStyle(style, tokenMap);
					const pathsHtml = (Array.isArray(resolvedNode.paths) ? resolvedNode.paths : []).filter((p) => p && isSafeSvgPath(p.d)).map((p) => {
						const attrs = [`d="${escapeHtml(p.d.trim())}"`];
						const fill = p.fill ? resolveTokenCss(p.fill, tokenMap) : "none";
						if (fill) attrs.push(`fill="${escapeHtml(fill)}"`);
						if (p.stroke) {
							const stroke = resolveTokenCss(p.stroke, tokenMap);
							if (stroke) attrs.push(`stroke="${escapeHtml(stroke)}"`);
						}
						if (typeof p.strokeWidth === "number" && Number.isFinite(p.strokeWidth)) attrs.push(`stroke-width="${escapeHtml(p.strokeWidth)}"`);
						if (typeof p.opacity === "number" && Number.isFinite(p.opacity)) attrs.push(`opacity="${escapeHtml(p.opacity)}"`);
						if (p.fillRule === "nonzero" || p.fillRule === "evenodd") attrs.push(`fill-rule="${p.fillRule}"`);
						if (p.strokeLinecap === "butt" || p.strokeLinecap === "round" || p.strokeLinecap === "square") attrs.push(`stroke-linecap="${p.strokeLinecap}"`);
						if (p.strokeLinejoin === "miter" || p.strokeLinejoin === "round" || p.strokeLinejoin === "bevel") attrs.push(`stroke-linejoin="${p.strokeLinejoin}"`);
						return `<path ${attrs.join(" ")} />`;
					}).join("");
					return `<svg xmlns="http://www.w3.org/2000/svg" ${buildCommonAttrs(resolvedNode)} viewBox="${escapeHtml(vb)}" style="${escapeHtml(styleAttr)}">${pathsHtml}</svg>`;
				}
				case "text": {
					const styleAttr = serializeStyle({
						...baseStyle,
						margin: "0",
						whiteSpace: "pre-wrap",
						wordBreak: "break-word",
						...nodeStyle
					}, tokenMap);
					const tag = pickSemanticTag(resolvedNode, "div");
					const cls = resolvedNode.role === "tab" ? " class=\"wf-el-tab\"" : resolvedNode.role === "button" ? " type=\"button\" class=\"wf-el-btn\"" : "";
					return `<${tag} ${buildCommonAttrs(resolvedNode)}${cls} style="${escapeHtml(styleAttr)}">${escapeHtml(resolvedNode.text)}</${tag}>`;
				}
				case "rect": {
					const style = {
						...baseStyle,
						...nodeStyle
					};
					if (resolvedNode.width !== void 0 && style.width === void 0) style.width = formatCssLength(resolvedNode.width, tokenMap);
					if (resolvedNode.height !== void 0 && style.height === void 0) style.height = formatCssLength(resolvedNode.height, tokenMap);
					const styleAttr = serializeStyle(style, tokenMap);
					const inner = resolvedNode._error ? escapeHtml(resolvedNode.name || resolvedNode._error) : "";
					return `<div ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}">${inner}</div>`;
				}
				case "image": {
					const style = {
						...baseStyle,
						...nodeStyle
					};
					if (resolvedNode.width !== void 0 && style.width === void 0) style.width = formatCssLength(resolvedNode.width, tokenMap);
					if (resolvedNode.height !== void 0 && style.height === void 0) style.height = formatCssLength(resolvedNode.height, tokenMap);
					const label = resolvedNode.label || resolvedNode.name || "Image";
					if (typeof resolvedNode.src === "string" && resolvedNode.src && isSafeImageSrc(resolvedNode.src)) {
						const styleAttr = serializeStyle({
							display: "block",
							objectFit: "cover",
							...style
						}, tokenMap);
						return `<img ${buildCommonAttrs(resolvedNode)} src="${escapeHtml(resolvedNode.src.trim())}" alt="${escapeHtml(label)}" style="${escapeHtml(styleAttr)}" />`;
					}
					const styleAttr = serializeStyle({
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						justifyContent: "center",
						gap: "6px",
						background: "#F1F5F9",
						border: "1px dashed #CBD5E1",
						color: "#64748B",
						fontSize: "12px",
						overflow: "hidden",
						minHeight: style.height ? void 0 : "80px",
						minWidth: style.width ? void 0 : "80px",
						...style
					}, tokenMap);
					const iconSvg = getIconSvg("layout", {
						size: 20,
						color: "#94A3B8"
					});
					return `<div ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}" aria-label="${escapeHtml(label)}">${iconSvg}<span>${escapeHtml(label)}</span></div>`;
				}
				case "icon": {
					const resolvedColor = resolvedNode.color ? resolveTokenCss(resolvedNode.color, tokenMap) : nodeStyle.color ? resolveTokenCss(nodeStyle.color, tokenMap) : "currentColor";
					const size = typeof resolvedNode.size === "number" && Number.isFinite(resolvedNode.size) ? resolvedNode.size : 20;
					const styleAttr = serializeStyle({
						...baseStyle,
						display: "inline-flex",
						alignItems: "center",
						justifyContent: "center",
						lineHeight: 0,
						flexShrink: 0,
						...nodeStyle
					}, tokenMap);
					const svg = getIconSvg(resolvedNode.icon, {
						size,
						color: resolvedColor || "currentColor"
					});
					return `<span ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}">${svg}</span>`;
				}
				case "slot": {
					const style = Object.keys(nodeStyle).length > 0 ? {
						...baseStyle,
						...nodeStyle
					} : { display: "contents" };
					const childrenHtml = Array.isArray(resolvedNode.children) ? resolvedNode.children.map((c) => compileNodeHtml(c, tokenMap, opts)).join("") : "";
					const slotAttr = resolvedNode.slotName ? ` data-wf-slot-name="${escapeHtml(resolvedNode.slotName)}"` : "";
					const styleAttr = serializeStyle(style, tokenMap);
					return `<div ${buildCommonAttrs(resolvedNode)}${slotAttr} style="${escapeHtml(styleAttr)}">${childrenHtml}</div>`;
				}
				case "instance": {
					const styleAttr = serializeStyle({
						...baseStyle,
						display: "inline-flex",
						alignItems: "center",
						justifyContent: "center",
						padding: "6px 10px",
						background: "#FEF3C7",
						border: "1px dashed #F59E0B",
						borderRadius: "6px",
						color: "#92400E",
						fontSize: "12px",
						...nodeStyle
					}, tokenMap);
					return `<div ${buildCommonAttrs(resolvedNode)} style="${escapeHtml(styleAttr)}">${escapeHtml(resolvedNode.componentId || "instance")}</div>`;
				}
				default: return "";
			}
		}
		/**
		* Build a sanitized theme CSS-variable lookup map for live `setTheme` switching.
		*/
		function buildThemesVarMap(tokens) {
			const out = {};
			const themes = tokens?.themes && typeof tokens.themes === "object" ? tokens.themes : {};
			for (const [themeName, map] of Object.entries(themes)) {
				if (!map || typeof map !== "object") continue;
				const vars = {};
				for (const [k, raw] of Object.entries(map)) {
					const resolved = resolveTokenValue(raw, map);
					const str = typeof resolved === "number" && Number.isFinite(resolved) ? String(resolved) : typeof resolved === "string" ? resolved.trim() : "";
					if (str && isSafeCssValue(str)) vars[tokenVarName(k)] = str;
				}
				out[themeName] = vars;
			}
			return out;
		}
		/**
		* Shared base reset, semantic component styles, pseudo-states, overlays,
		* and transitions for exported documents (zero external CDN URLs).
		*
		* @returns {string}
		*/
		function buildBaseCss() {
			return `
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  padding: 0;
  min-height: 100%;
  font-family: var(--wf-token-font-sans, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
  background: var(--wf-token-color-bg, var(--wf-token-color-bg-canvas, #F1F5F9));
  color: var(--wf-token-color-text, var(--wf-token-color-text-primary, #0F172A));
  -webkit-font-smoothing: antialiased;
  line-height: 1.45;
}
h1, h2, h3, h4, p { margin: 0; }
button, input, select, textarea { font-family: inherit; }
.wf-el-btn {
  appearance: none;
  border: 1px solid transparent;
  background: transparent;
  font: inherit;
  color: inherit;
  cursor: pointer;
  transition: transform 110ms ease, filter 120ms ease, box-shadow 120ms ease, background 120ms ease, opacity 120ms ease;
}
.wf-el-btn:hover:not(:disabled) { filter: brightness(0.95); }
.wf-el-btn:active:not(:disabled) { transform: translateY(1px); }
.wf-el-btn:focus-visible { outline: 2px solid var(--wf-token-color-primary, #2563EB); outline-offset: 2px; }
.wf-el-btn:disabled { opacity: 0.55; cursor: not-allowed; }
.wf-el-card { transition: box-shadow 140ms ease, border-color 140ms ease; }
.wf-el-link { cursor: pointer; transition: background 120ms ease, color 120ms ease; }
.wf-el-link:hover { background: var(--wf-token-color-surfacemuted, rgba(15,23,42,0.05)); }
.wf-el-tab { cursor: pointer; transition: color 120ms ease, background 120ms ease, border-color 120ms ease; }
.wf-el-tab:hover { color: var(--wf-token-color-text, #0F172A); }
.wf-el-control {
  width: 100%;
  font-size: 13px;
  color: var(--wf-token-color-text, #0F172A);
  background: var(--wf-token-color-surface, #FFFFFF);
  border: 1px solid var(--wf-token-color-borderstrong, #CBD5E1);
  border-radius: var(--wf-token-radius-sm, 6px);
  padding: 9px 12px;
  transition: border-color 120ms ease, box-shadow 120ms ease;
}
.wf-el-control:hover:not(:disabled) { border-color: var(--wf-token-color-primary, #2563EB); }
.wf-el-control:focus-visible {
  outline: none;
  border-color: var(--wf-token-color-primary, #2563EB);
  box-shadow: 0 0 0 3px var(--wf-token-color-primarysoft, rgba(37,99,235,0.16));
}
.wf-el-control:disabled { opacity: 0.6; cursor: not-allowed; background: var(--wf-token-color-surfacemuted, #F1F5F9); }
.wf-el-checkbox, .wf-el-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
  font-size: 13px;
}
.wf-el-checkbox input { width: 16px; height: 16px; accent-color: var(--wf-token-color-primary, #2563EB); cursor: pointer; }
.wf-el-toggle input { position: absolute; opacity: 0; width: 0; height: 0; }
.wf-el-toggle__track {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 36px;
  height: 20px;
  border-radius: 9999px;
  background: var(--wf-token-color-borderstrong, #CBD5E1);
  transition: background 140ms ease;
}
.wf-el-toggle__thumb {
  width: 16px;
  height: 16px;
  border-radius: 9999px;
  background: #FFFFFF;
  box-shadow: 0 1px 2px rgba(0,0,0,0.2);
  transform: translateX(2px);
  transition: transform 140ms ease;
}
.wf-el-toggle input:checked + .wf-el-toggle__track { background: var(--wf-token-color-primary, #2563EB); }
.wf-el-toggle input:checked + .wf-el-toggle__track .wf-el-toggle__thumb { transform: translateX(18px); }
.wf-el-toggle input:focus-visible + .wf-el-toggle__track { outline: 2px solid var(--wf-token-color-primary, #2563EB); outline-offset: 2px; }
.wf-el-table-wrap {
  width: 100%;
  overflow-x: auto;
  border: 1px solid var(--wf-token-color-border, #E2E8F0);
  border-radius: var(--wf-token-radius-md, 10px);
  background: var(--wf-token-color-surface, #FFFFFF);
}
.wf-el-table { width: 100%; border-collapse: collapse; font-size: 13px; text-align: left; }
.wf-el-table caption { padding: 10px 14px; font-weight: 600; text-align: left; color: var(--wf-token-color-text, #0F172A); }
.wf-el-table th {
  padding: 10px 14px;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--wf-token-color-muted, #475569);
  background: var(--wf-token-color-surfacemuted, #F1F5F9);
  border-bottom: 1px solid var(--wf-token-color-border, #E2E8F0);
}
.wf-el-table td {
  padding: 12px 14px;
  border-bottom: 1px solid var(--wf-token-color-border, #E2E8F0);
  color: var(--wf-token-color-text, #0F172A);
  vertical-align: middle;
}
.wf-el-table.is-compact th, .wf-el-table.is-compact td { padding: 7px 10px; }
.wf-el-table.is-striped tbody tr:nth-child(even) { background: color-mix(in srgb, var(--wf-token-color-surfacemuted, #F1F5F9) 55%, transparent); }
.wf-el-table tbody tr:last-child td { border-bottom: none; }
.wf-el-table tbody tr:hover { background: var(--wf-token-color-primarysoft, rgba(37,99,235,0.06)); }
[data-wf-goto], [data-wf-interactions] { cursor: pointer; }
[data-wf-goto]:focus-visible, [data-wf-interactions]:focus-visible { outline: 2px solid var(--wf-token-color-primary, #2563EB); outline-offset: 2px; }
.wf-stage {
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 24px;
  min-height: 100vh;
}
.wf-stage--flush {
  padding: 0;
  min-height: auto;
  justify-content: flex-start;
}
.wf-screen-frame {
  position: relative;
  overflow: auto;
  background: var(--wf-token-color-surface, var(--wf-token-color-bg-surface, #FFFFFF));
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12);
}
.wf-screen-frame--flush {
  border-radius: 0;
  box-shadow: none;
}
.wf-switcher {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 16px;
  background: #0F172A;
  color: #F8FAFC;
  border-bottom: 1px solid #1E293B;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  font-size: 13px;
}
.wf-switcher__brand { font-weight: 600; color: #F8FAFC; margin-right: 8px; white-space: nowrap; }
.wf-switcher__tabs { display: flex; align-items: center; gap: 6px; overflow-x: auto; flex: 1 1 auto; }
.wf-switcher__tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: 1px solid #334155;
  border-radius: 6px;
  background: #1E293B;
  color: #CBD5E1;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
}
.wf-switcher__tab:hover { background: #334155; color: #FFFFFF; }
.wf-switcher__tab[aria-selected="true"] {
  background: var(--wf-token-color-primary, #2563EB);
  border-color: var(--wf-token-color-primary, #2563EB);
  color: #FFFFFF;
}
.wf-switcher__device { font-size: 10px; opacity: 0.75; text-transform: uppercase; letter-spacing: 0.04em; }
.wf-screen-panel[hidden] { display: none !important; }
.wf-screen-panel.is-enter-dissolve { animation: wfDissolve 220ms ease; }
.wf-screen-panel.is-enter-slide { animation: wfSlide 240ms cubic-bezier(0.2, 0.8, 0.2, 1); }
.wf-overlay-backdrop {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(15, 23, 42, 0.45);
  animation: wfDissolve 160ms ease;
}
.wf-overlay-backdrop[hidden] { display: none !important; }
.wf-overlay-backdrop.pos-bottom { align-items: flex-end; }
.wf-overlay-backdrop.pos-top { align-items: flex-start; }
.wf-overlay-backdrop.pos-left { justify-content: flex-start; }
.wf-overlay-backdrop.pos-right { justify-content: flex-end; }
.wf-overlay-surface {
  max-width: 100%;
  max-height: 90vh;
  overflow: auto;
  border-radius: var(--wf-token-radius-lg, 14px);
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  animation: wfPop 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
}
@keyframes wfDissolve { from { opacity: 0; } to { opacity: 1; } }
@keyframes wfSlide { from { opacity: 0; transform: translateX(22px); } to { opacity: 1; transform: translateX(0); } }
@keyframes wfPop { from { opacity: 0; transform: scale(0.96) translateY(8px); } to { opacity: 1; transform: scale(1) translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
`.trim();
		}
		/**
		* Emit the zero-eval declarative prototype runtime shared by single-screen
		* and multi-screen exports (variables, bind, interactions, overlays, theme swap,
		* and previewBridge postMessage notifications).
		*/
		function buildRuntimeScript({ bridgeConfig, themesMap, variablesMap, userScriptsBlock }) {
			return `(function () {
  var cfg = ${bridgeConfig};
  var varDefs = ${safeJsonForScript(variablesMap || {})};
  var themes = ${safeJsonForScript(themesMap || {})};
  var state = {};
  var openOverlays = [];
  Object.keys(varDefs).forEach(function (k) { state[k] = varDefs[k] ? varDefs[k].default : undefined; });

  function notify(type, payload) {
    if (cfg.previewBridge && cfg.nonce && window.parent && window.parent !== window) {
      var msg = { source: 'vt-wireframe-preview', nonce: cfg.nonce, type: type };
      if (payload) Object.keys(payload).forEach(function (k) { msg[k] = payload[k]; });
      window.parent.postMessage(msg, '*');
    }
  }

  function applyTheme(themeName) {
    var map = themes[themeName];
    if (!map) return;
    var root = document.documentElement;
    Object.keys(map).forEach(function (cssVar) { root.style.setProperty(cssVar, map[cssVar]); });
    notify('state_change', { theme: themeName, vars: state, overlays: openOverlays.slice() });
  }

  function applyBindings() {
    var bound = document.querySelectorAll('[data-wf-bind]');
    for (var i = 0; i < bound.length; i++) {
      var el = bound[i];
      var spec;
      try { spec = JSON.parse(el.getAttribute('data-wf-bind') || '{}'); } catch (err) { continue; }
      if (typeof spec.text === 'string' && spec.text.indexOf('$var.') === 0) {
        var tk = spec.text.slice(5);
        if (tk in state) el.textContent = String(state[tk]);
      } else if (typeof spec.text === 'string' && spec.text.indexOf('{{') !== -1) {
        el.textContent = spec.text.replace(/\\{\\{\\s*([a-zA-Z0-9_-]+)\\s*\\}\\}/g, function (_, k) {
          return (k in state) ? String(state[k]) : '';
        });
      }
      if (typeof spec.value === 'string' && spec.value.indexOf('$var.') === 0) {
        var vk = spec.value.slice(5);
        if (vk in state && 'value' in el) el.value = String(state[vk]);
      }
      if (typeof spec.hidden === 'string') {
        var neg = spec.hidden.charAt(0) === '!';
        var hk = spec.hidden.slice(neg ? 6 : 5);
        if (hk in state) {
          var isHidden = neg ? !state[hk] : !!state[hk];
          if (isHidden) el.setAttribute('hidden', ''); else el.removeAttribute('hidden');
        }
      }
      if (typeof spec.checked === 'string') {
        var cneg = spec.checked.charAt(0) === '!';
        var ck = spec.checked.slice(cneg ? 6 : 5);
        if (ck in state) {
          var cb = el.tagName === 'INPUT' ? el : el.querySelector('input[type="checkbox"]');
          if (cb) cb.checked = cneg ? !state[ck] : !!state[ck];
        }
      }
      if (spec.style && typeof spec.style === 'object') {
        Object.keys(spec.style).forEach(function (sk) {
          var ref = spec.style[sk];
          if (typeof ref === 'string' && ref.indexOf('$var.') === 0) {
            var svk = ref.slice(5);
            if (svk in state) el.style[sk] = String(state[svk]);
          }
        });
      }
    }
  }

  function animateTransition(panel, kind) {
    if (!panel || !kind || kind === 'instant') return;
    panel.classList.remove('is-enter-dissolve', 'is-enter-slide');
    void panel.offsetWidth;
    if (kind === 'slide') panel.classList.add('is-enter-slide');
    else panel.classList.add('is-enter-dissolve');
  }

  function switchScreen(targetId, fromUser, transition) {
    if (!targetId) return;
    var hasScreen = cfg.screenIds && cfg.screenIds.indexOf(targetId) !== -1;
    if (hasScreen) {
      var panels = document.querySelectorAll('.wf-screen-panel[data-wf-screen-id]');
      for (var i = 0; i < panels.length; i++) {
        var panel = panels[i];
        var match = panel.getAttribute('data-wf-screen-id') === targetId;
        if (match) {
          panel.removeAttribute('hidden');
          animateTransition(panel, transition && transition.kind);
        } else {
          panel.setAttribute('hidden', '');
        }
      }
      var tabs = document.querySelectorAll('[data-wf-switch]');
      for (var j = 0; j < tabs.length; j++) {
        var tab = tabs[j];
        tab.setAttribute('aria-selected', tab.getAttribute('data-wf-switch') === targetId ? 'true' : 'false');
      }
    }
    if (fromUser) notify('goto', { screenId: targetId });
  }

  function openOverlay(screenId, position) {
    var backdrop = document.querySelector('.wf-overlay-backdrop[data-wf-overlay-id="' + screenId + '"]');
    if (!backdrop) return;
    backdrop.classList.remove('pos-center', 'pos-bottom', 'pos-top', 'pos-left', 'pos-right');
    backdrop.classList.add('pos-' + (position || 'center'));
    backdrop.removeAttribute('hidden');
    if (openOverlays.indexOf(screenId) === -1) openOverlays.push(screenId);
    notify('overlay', { openOverlays: openOverlays.slice() });
  }

  function closeOverlay(screenId) {
    if (screenId) {
      var b = document.querySelector('.wf-overlay-backdrop[data-wf-overlay-id="' + screenId + '"]');
      if (b) b.setAttribute('hidden', '');
      openOverlays = openOverlays.filter(function (id) { return id !== screenId; });
    } else {
      var all = document.querySelectorAll('.wf-overlay-backdrop');
      for (var i = 0; i < all.length; i++) all[i].setAttribute('hidden', '');
      openOverlays = [];
    }
    notify('overlay', { openOverlays: openOverlays.slice() });
  }

  function runActions(el, actions) {
    if (!Array.isArray(actions)) return;
    for (var i = 0; i < actions.length; i++) {
      var act = actions[i];
      if (!act || !act.type) continue;
      if (act.type === 'goto') switchScreen(act.screenId, true, act.transition);
      else if (act.type === 'openOverlay') openOverlay(act.screenId, act.position);
      else if (act.type === 'closeOverlay') closeOverlay(act.screenId);
      else if (act.type === 'setVar') { state[act.name] = act.value; applyBindings(); notify('state_change', { vars: state, overlays: openOverlays.slice() }); }
      else if (act.type === 'toggleVar') { state[act.name] = !state[act.name]; applyBindings(); notify('state_change', { vars: state, overlays: openOverlays.slice() }); }
      else if (act.type === 'setTheme') applyTheme(act.theme);
      else if (act.type === 'swapVariant') {
        var target = act.targetNodeId ? document.querySelector('[data-wf-node-id="' + act.targetNodeId + '"]') : el;
        if (target && act.variant) target.setAttribute('data-wf-active-variant', JSON.stringify(act.variant));
      }
    }
  }

  function handleInteractions(el, trigger) {
    if (!el || !el.getAttribute) return false;
    var raw = el.getAttribute('data-wf-interactions');
    if (!raw) return false;
    var list;
    try { list = JSON.parse(raw); } catch (err) { return false; }
    var ran = false;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].trigger === trigger) {
        ran = true;
        runActions(el, list[i].actions);
      }
    }
    return ran;
  }

  document.addEventListener('click', function (e) {
    var backdrop = e.target;
    if (backdrop && backdrop.classList && backdrop.classList.contains('wf-overlay-backdrop')) {
      closeOverlay(backdrop.getAttribute('data-wf-overlay-id'));
      return;
    }
    var switchBtn = e.target && e.target.closest ? e.target.closest('[data-wf-switch]') : null;
    if (switchBtn) {
      e.preventDefault();
      switchScreen(switchBtn.getAttribute('data-wf-switch'), false);
      return;
    }
    var ixEl = e.target && e.target.closest ? e.target.closest('[data-wf-interactions]') : null;
    if (ixEl && handleInteractions(ixEl, 'click')) {
      e.preventDefault();
      return;
    }
    var gotoEl = e.target && e.target.closest ? e.target.closest('[data-wf-goto]') : null;
    if (gotoEl) {
      e.preventDefault();
      var tr = null;
      try { tr = JSON.parse(gotoEl.getAttribute('data-wf-transition') || 'null'); } catch (err) {}
      switchScreen(gotoEl.getAttribute('data-wf-goto'), true, tr);
    }
  });

  document.addEventListener('change', function (e) {
    var target = e.target;
    if (!target) return;
    var varName = target.getAttribute && target.getAttribute('data-wf-bind-var');
    if (varName) {
      state[varName] = target.type === 'checkbox' ? !!target.checked : target.value;
      applyBindings();
      notify('state_change', { vars: state, overlays: openOverlays.slice() });
    }
    var ixEl = target.closest ? target.closest('[data-wf-interactions]') : null;
    if (ixEl) handleInteractions(ixEl, 'change');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openOverlays.length > 0) {
      closeOverlay(openOverlays[openOverlays.length - 1]);
      return;
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var el = e.target && e.target.closest ? e.target.closest('[data-wf-goto]') : null;
    if (!el || el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') return;
    e.preventDefault();
    switchScreen(el.getAttribute('data-wf-goto'), true);
  });

  var delayed = document.querySelectorAll('[data-wf-interactions]');
  for (var d = 0; d < delayed.length; d++) {
    (function (node) {
      var list;
      try { list = JSON.parse(node.getAttribute('data-wf-interactions') || '[]'); } catch (err) { return; }
      list.forEach(function (ix) {
        if (ix && ix.trigger === 'delay') {
          setTimeout(function () { runActions(node, ix.actions); }, Math.max(0, Number(ix.delayMs) || 300));
        }
      });
    })(delayed[d]);
  }

  applyBindings();${userScriptsBlock || ""}
})();`;
		}
		/**
		* Compile a single screen into a complete standalone offline HTML5 document.
		*
		* @param {object} project
		* @param {string} screenId
		* @param {{ previewBridge?: boolean, nonce?: string, includeSwitcher?: boolean }} [options={}]
		* @returns {string}
		*/
		function compileScreenHtml(project, screenId, options = {}) {
			const { previewBridge = false, nonce = "", includeSwitcher = false } = options;
			const screens = Array.isArray(project?.screens) ? project.screens : [];
			const screen = screens.find((s) => s.id === screenId);
			if (!screen) throw new Error(`Screen "${screenId}" not found in project`);
			if (includeSwitcher && screens.length > 1) return compileProjectHtml(project, {
				activeScreenId: screenId,
				previewBridge,
				nonce
			});
			const tokenMap = getActiveTokenMap(project?.tokens);
			const tokensCss = buildTokensCss(project?.tokens, ":root");
			const bodyHtml = compileNodeHtml(resolveTree(screen.root, project), tokenMap);
			const safeTitle = escapeHtml(`${screen.name || screen.id} — ${project?.name || "Wireframe"}`);
			const widthPx = typeof screen.width === "number" && Number.isFinite(screen.width) ? screen.width : 1280;
			const heightPx = typeof screen.height === "number" && Number.isFinite(screen.height) ? screen.height : 800;
			const stageClass = previewBridge ? "wf-stage wf-stage--flush" : "wf-stage";
			const frameClass = previewBridge ? "wf-screen-frame wf-screen-frame--flush" : "wf-screen-frame";
			const bridgeConfig = safeJsonForScript({
				previewBridge: Boolean(previewBridge),
				nonce: typeof nonce === "string" ? nonce : "",
				activeScreenId: screen.id,
				screenIds: [screen.id]
			});
			const userScriptBlock = screen.script ? `\n  try {\n    (function () {\n${escapeScriptContent(screen.script)}\n    })();\n  } catch (err) { console.error('[vt-wireframe]', err); }` : "";
			const overlaysHtml = screens.filter((s) => s.isOverlay && s.id !== screen.id).map((ov) => {
				const ovBody = compileNodeHtml(resolveTree(ov.root, project), tokenMap);
				return `<div class="wf-overlay-backdrop pos-center" data-wf-overlay-id="${escapeHtml(ov.id)}" hidden><div class="wf-overlay-surface">${ovBody}</div></div>`;
			}).join("\n  ");
			const runtimeScript = buildRuntimeScript({
				bridgeConfig,
				themesMap: buildThemesVarMap(project?.tokens),
				variablesMap: project?.variables || {},
				userScriptsBlock: userScriptBlock
			});
			return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeTitle}</title>
  <style>
${tokensCss}
${buildBaseCss()}
  </style>
</head>
<body>
  <main class="${stageClass}">
    <section class="wf-screen-panel ${frameClass}" data-wf-screen-id="${escapeHtml(screen.id)}" style="width: ${widthPx}px; min-height: ${heightPx}px;">
      ${bodyHtml}
    </section>
  </main>
  ${overlaysHtml}
  <script>
${runtimeScript}
  <\/script>
</body>
</html>`;
		}
		/**
		* Compile all ready screens of a project into a standalone offline multi-screen
		* HTML5 document with a clean top switcher bar when more than one screen is exported.
		*
		* @param {object} project
		* @param {{ activeScreenId?: string, previewBridge?: boolean, nonce?: string }} [options={}]
		* @returns {string}
		*/
		function compileProjectHtml(project, options = {}) {
			const { activeScreenId, previewBridge = false, nonce = "" } = options;
			const allScreens = Array.isArray(project?.screens) ? project.screens : [];
			const readyScreens = allScreens.filter((s) => s.status === "ready");
			const screens = readyScreens.length > 0 ? readyScreens : allScreens;
			if (screens.length === 0) return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>${escapeHtml(project?.name || "Wireframe")}</title></head>
<body><p style="font-family: sans-serif; padding: 24px; color: #64748B;">No screens to export.</p></body>
</html>`;
			const initialScreen = screens.find((s) => s.id === activeScreenId) || screens[0];
			const tokenMap = getActiveTokenMap(project?.tokens);
			const tokensCss = buildTokensCss(project?.tokens, ":root");
			const primaryScreens = screens.filter((s) => !s.isOverlay);
			const overlayScreens = screens.filter((s) => s.isOverlay);
			const tabScreens = primaryScreens.length > 0 ? primaryScreens : screens;
			const showSwitcher = tabScreens.length > 1;
			const safeProjectName = escapeHtml(project?.name || "Wireframe");
			const tabsHtml = showSwitcher ? `<header class="wf-switcher" role="tablist" aria-label="Screens">
    <span class="wf-switcher__brand">${safeProjectName}</span>
    <nav class="wf-switcher__tabs">
      ${tabScreens.map((s) => {
				return `<button type="button" class="wf-switcher__tab" role="tab" aria-selected="${s.id === initialScreen.id ? "true" : "false"}" data-wf-switch="${escapeHtml(s.id)}">${escapeHtml(s.name || s.id)}<span class="wf-switcher__device">${escapeHtml(s.device || "")}</span></button>`;
			}).join("\n      ")}
    </nav>
  </header>` : "";
			const panelsHtml = tabScreens.map((screen) => {
				const isActive = screen.id === initialScreen.id;
				const bodyHtml = compileNodeHtml(resolveTree(screen.root, project), tokenMap);
				const widthPx = typeof screen.width === "number" && Number.isFinite(screen.width) ? screen.width : 1280;
				const heightPx = typeof screen.height === "number" && Number.isFinite(screen.height) ? screen.height : 800;
				const frameClass = previewBridge ? "wf-screen-frame wf-screen-frame--flush" : "wf-screen-frame";
				return `<section class="wf-screen-panel" data-wf-screen-id="${escapeHtml(screen.id)}"${isActive ? "" : " hidden"}>
      <div class="${frameClass}" style="width: ${widthPx}px; min-height: ${heightPx}px;">
        ${bodyHtml}
      </div>
    </section>`;
			}).join("\n    ");
			const overlaysHtml = overlayScreens.map((ov) => {
				const ovBody = compileNodeHtml(resolveTree(ov.root, project), tokenMap);
				return `<div class="wf-overlay-backdrop pos-center" data-wf-overlay-id="${escapeHtml(ov.id)}" hidden><div class="wf-overlay-surface">${ovBody}</div></div>`;
			}).join("\n  ");
			const screenScriptsBlock = screens.filter((s) => typeof s.script === "string" && s.script.trim().length > 0).map((s) => `\n  try {\n    (function () {\n${escapeScriptContent(s.script)}\n    })();\n  } catch (err) { console.error('[vt-wireframe:' + ${safeJsonForScript(String(s.id || "screen"))} + ']', err); }`).join("");
			const bridgeConfig = safeJsonForScript({
				previewBridge: Boolean(previewBridge),
				nonce: typeof nonce === "string" ? nonce : "",
				activeScreenId: initialScreen.id,
				screenIds: screens.map((s) => s.id)
			});
			const stageClass = previewBridge ? "wf-stage wf-stage--flush" : "wf-stage";
			const runtimeScript = buildRuntimeScript({
				bridgeConfig,
				themesMap: buildThemesVarMap(project?.tokens),
				variablesMap: project?.variables || {},
				userScriptsBlock: screenScriptsBlock
			});
			return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${safeProjectName}</title>
  <style>
${tokensCss}
${buildBaseCss()}
  </style>
</head>
<body>
  ${tabsHtml}
  <main class="${stageClass}">
    ${panelsHtml}
  </main>
  ${overlaysHtml}
  <script>
${runtimeScript}
  <\/script>
</body>
</html>`;
		}
		//#endregion
		//#region src/core/kit/index.js
		/**
		* Curated Starter Design System Kit for vt-wireframe v2:
		* - 3 WCAG-AA semantic themes (`clean-light`, `slate-dark`, `brand-saas`)
		* - 15 linked ComponentSets (Button, Input, Select, Toggle, Badge, Avatar, Card,
		*   StatCard, Table, Tabs, Modal, Toast, Navbar, Sidebar, ChartSvg)
		*
		* Pure ESM, zero dependencies, zero external CDN URLs, browser & Node safe.
		*/
		const STARTER_THEMES = Object.freeze({
			"clean-light": Object.freeze({
				"color.bg": "#f8fafc",
				"color.surface": "#ffffff",
				"color.surfaceMuted": "#f1f5f9",
				"color.border": "#e2e8f0",
				"color.borderStrong": "#cbd5e1",
				"color.text": "#0f172a",
				"color.muted": "#475569",
				"color.primary": "#2563eb",
				"color.primaryHover": "#1d4ed8",
				"color.primaryText": "#ffffff",
				"color.primarySoft": "#eff6ff",
				"color.success": "#047857",
				"color.successSoft": "#ecfdf5",
				"color.warning": "#b45309",
				"color.warningSoft": "#fffbeb",
				"color.danger": "#b91c1c",
				"color.dangerText": "#ffffff",
				"color.dangerSoft": "#fef2f2",
				"radius.sm": "6px",
				"radius.md": "10px",
				"radius.lg": "14px",
				"radius.full": "9999px",
				"space.xs": "4px",
				"space.sm": "8px",
				"space.md": "16px",
				"space.lg": "24px",
				"space.xl": "32px",
				"shadow.sm": "0 1px 2px rgba(15, 23, 42, 0.06)",
				"shadow.md": "0 4px 14px rgba(15, 23, 42, 0.08)",
				"shadow.lg": "0 18px 40px rgba(15, 23, 42, 0.16)",
				"font.sans": "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif",
				"font.mono": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
			}),
			"slate-dark": Object.freeze({
				"color.bg": "#0b1120",
				"color.surface": "#111827",
				"color.surfaceMuted": "#1e293b",
				"color.border": "#273449",
				"color.borderStrong": "#3b4b66",
				"color.text": "#f8fafc",
				"color.muted": "#94a3b8",
				"color.primary": "#60a5fa",
				"color.primaryHover": "#93c5fd",
				"color.primaryText": "#0b1120",
				"color.primarySoft": "#172554",
				"color.success": "#34d399",
				"color.successSoft": "#064e3b",
				"color.warning": "#fbbf24",
				"color.warningSoft": "#451a03",
				"color.danger": "#f87171",
				"color.dangerText": "#0b1120",
				"color.dangerSoft": "#450a0a",
				"radius.sm": "6px",
				"radius.md": "10px",
				"radius.lg": "14px",
				"radius.full": "9999px",
				"space.xs": "4px",
				"space.sm": "8px",
				"space.md": "16px",
				"space.lg": "24px",
				"space.xl": "32px",
				"shadow.sm": "0 1px 2px rgba(0, 0, 0, 0.35)",
				"shadow.md": "0 6px 18px rgba(0, 0, 0, 0.45)",
				"shadow.lg": "0 20px 44px rgba(0, 0, 0, 0.6)",
				"font.sans": "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif",
				"font.mono": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
			}),
			"brand-saas": Object.freeze({
				"color.bg": "#fafaf9",
				"color.surface": "#ffffff",
				"color.surfaceMuted": "#f4f4f5",
				"color.border": "#e4e4e7",
				"color.borderStrong": "#d4d4d8",
				"color.text": "#18181b",
				"color.muted": "#52525b",
				"color.primary": "#4f46e5",
				"color.primaryHover": "#4338ca",
				"color.primaryText": "#ffffff",
				"color.primarySoft": "#eef2ff",
				"color.success": "#047857",
				"color.successSoft": "#ecfdf5",
				"color.warning": "#b45309",
				"color.warningSoft": "#fef3c7",
				"color.danger": "#be123c",
				"color.dangerText": "#ffffff",
				"color.dangerSoft": "#ffe4e6",
				"radius.sm": "8px",
				"radius.md": "12px",
				"radius.lg": "16px",
				"radius.full": "9999px",
				"space.xs": "4px",
				"space.sm": "8px",
				"space.md": "16px",
				"space.lg": "24px",
				"space.xl": "32px",
				"shadow.sm": "0 1px 3px rgba(24, 24, 27, 0.06)",
				"shadow.md": "0 6px 16px rgba(24, 24, 27, 0.08)",
				"shadow.lg": "0 22px 48px rgba(24, 24, 27, 0.16)",
				"font.sans": "system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif",
				"font.mono": "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
			})
		});
		Object.freeze(Object.keys(STARTER_THEMES));
		Object.freeze([
			"kit-button",
			"kit-input",
			"kit-select",
			"kit-toggle",
			"kit-badge",
			"kit-avatar",
			"kit-card",
			"kit-stat-card",
			"kit-table",
			"kit-tabs",
			"kit-modal",
			"kit-toast",
			"kit-navbar",
			"kit-sidebar",
			"kit-chart-svg"
		]);
		//#endregion
		//#region src/core/layout.js
		/**
		* Auto-layout helper for arranging screens and component sets neatly on canvas pages.
		* Pure ESM, immutable, zero dependencies, browser & Node safe.
		*/
		const DEFAULT_GAP_X = 64;
		const DEFAULT_GAP_Y = 96;
		const DEFAULT_ORIGIN_X = 80;
		const DEFAULT_ORIGIN_Y = 80;
		const DEFAULT_MAX_ROW_WIDTH = 2800;
		const DEFAULT_COMPONENT_COLS = 3;
		/**
		* Estimate a component set's canvas footprint for grid spacing.
		*
		* @param {object} cs
		* @returns {{ width: number, height: number }}
		*/
		function estimateComponentFootprint(cs) {
			const variantCount = Array.isArray(cs?.variants) ? cs.variants.length : 1;
			const cols = Math.min(3, Math.max(1, variantCount));
			const rows = Math.max(1, Math.ceil(variantCount / cols));
			return {
				width: Math.max(360, cols * 160 + (cols - 1) * 24 + 48),
				height: Math.max(220, rows * 96 + (rows - 1) * 20 + 76)
			};
		}
		/**
		* Return a new project copy with screens arranged in rows per page
		* (`gapX = 64`, `gapY = 96`) and component sets arranged cleanly in a grid
		* on their assigned page.
		*
		* Does not mutate the input project.
		*
		* @param {object} project
		* @param {{
		*   gapX?: number,
		*   gapY?: number,
		*   originX?: number,
		*   originY?: number,
		*   maxRowWidth?: number,
		*   componentColumns?: number,
		* }} [options={}]
		* @returns {object}
		*/
		function autoArrangeProject(project, options = {}) {
			if (!project || typeof project !== "object") return project;
			const gapX = typeof options.gapX === "number" && Number.isFinite(options.gapX) ? options.gapX : DEFAULT_GAP_X;
			const gapY = typeof options.gapY === "number" && Number.isFinite(options.gapY) ? options.gapY : DEFAULT_GAP_Y;
			const originX = typeof options.originX === "number" && Number.isFinite(options.originX) ? options.originX : DEFAULT_ORIGIN_X;
			const originY = typeof options.originY === "number" && Number.isFinite(options.originY) ? options.originY : DEFAULT_ORIGIN_Y;
			const maxRowWidth = typeof options.maxRowWidth === "number" && Number.isFinite(options.maxRowWidth) ? options.maxRowWidth : DEFAULT_MAX_ROW_WIDTH;
			const componentColumns = typeof options.componentColumns === "number" && Number.isInteger(options.componentColumns) && options.componentColumns > 0 ? options.componentColumns : DEFAULT_COMPONENT_COLS;
			const pageOrder = (Array.isArray(project.pages) ? project.pages : []).map((p) => p.id);
			const defaultComponentPageId = pageOrder.find((id) => id === "components") || pageOrder[0] || "";
			const screens = Array.isArray(project.screens) ? project.screens : [];
			/** @type {Map<string, object[]>} */
			const screensByPage = /* @__PURE__ */ new Map();
			for (const screen of screens) {
				const key = screen.pageId || "";
				if (!screensByPage.has(key)) screensByPage.set(key, []);
				screensByPage.get(key).push(screen);
			}
			/** @type {Map<string, { x: number, y: number }>} */
			const screenCoords = /* @__PURE__ */ new Map();
			/** @type {Map<string, number>} */
			const pageBottomY = /* @__PURE__ */ new Map();
			for (const [pageId, pageScreens] of screensByPage.entries()) {
				let cursorX = originX;
				let cursorY = originY;
				let rowHeight = 0;
				for (let i = 0; i < pageScreens.length; i++) {
					const s = pageScreens[i];
					const w = typeof s.width === "number" && s.width > 0 ? s.width : 1280;
					const h = typeof s.height === "number" && s.height > 0 ? s.height : 800;
					if (i > 0 && cursorX + w > originX + maxRowWidth) {
						cursorX = originX;
						cursorY += rowHeight + gapY;
						rowHeight = 0;
					}
					screenCoords.set(s.id, {
						x: cursorX,
						y: cursorY
					});
					cursorX += w + gapX;
					if (h > rowHeight) rowHeight = h;
				}
				pageBottomY.set(pageId, cursorY + rowHeight + gapY);
			}
			const nextScreens = screens.map((s) => {
				const pos = screenCoords.get(s.id);
				if (!pos) return { ...s };
				return {
					...s,
					x: pos.x,
					y: pos.y
				};
			});
			const components = project.components && typeof project.components === "object" ? project.components : {};
			/** @type {Map<string, object[]>} */
			const compsByPage = /* @__PURE__ */ new Map();
			for (const cs of Object.values(components)) {
				const key = cs.pageId || defaultComponentPageId;
				if (!compsByPage.has(key)) compsByPage.set(key, []);
				compsByPage.get(key).push(cs);
			}
			/** @type {Record<string, object>} */
			const nextComponents = {};
			for (const [pageId, pageComps] of compsByPage.entries()) {
				let cursorX = originX;
				let cursorY = pageBottomY.get(pageId) ?? originY;
				let rowHeight = 0;
				let col = 0;
				for (const cs of pageComps) {
					const { width, height } = estimateComponentFootprint(cs);
					if (col > 0 && (col >= componentColumns || cursorX + width > originX + maxRowWidth)) {
						cursorX = originX;
						cursorY += rowHeight + gapY;
						rowHeight = 0;
						col = 0;
					}
					nextComponents[cs.id] = {
						...cs,
						x: cursorX,
						y: cursorY
					};
					cursorX += width + gapX;
					if (height > rowHeight) rowHeight = height;
					col += 1;
				}
			}
			return {
				...project,
				screens: nextScreens,
				components: nextComponents
			};
		}
		//#endregion
		//#region src/client/api.js
		/**
		* REST + SSE client helpers for the vt-wireframe host API.
		*/
		const BASE = "/wireframe/api";
		async function request(path, options = {}) {
			const response = await fetch(`${BASE}${path}`, {
				cache: "no-store",
				...options,
				headers: {
					...options.body ? { "content-type": "application/json" } : {},
					...options.headers || {}
				}
			});
			const text = await response.text();
			let payload = null;
			if (text) try {
				payload = JSON.parse(text);
			} catch {
				payload = { error: text };
			}
			if (!response.ok) {
				const message = payload?.error || payload?.message || `HTTP ${response.status}`;
				throw new Error(message);
			}
			return payload;
		}
		async function listProjects() {
			const data = await request("/projects");
			return Array.isArray(data?.projects) ? data.projects : [];
		}
		async function createProject({ name, id }) {
			const data = await request("/projects", {
				method: "POST",
				body: JSON.stringify(id ? {
					name,
					id
				} : { name })
			});
			return data?.project || data;
		}
		async function getProject(id) {
			const data = await request(`/projects/${encodeURIComponent(id)}`);
			return data?.project || data;
		}
		async function saveProject(project) {
			const data = await request(`/projects/${encodeURIComponent(project.id)}`, {
				method: "PUT",
				body: JSON.stringify(project)
			});
			return data?.project || data;
		}
		async function deleteProject(id) {
			return request(`/projects/${encodeURIComponent(id)}`, { method: "DELETE" });
		}
		async function autoArrangeProjectApi(id) {
			const data = await request(`/projects/${encodeURIComponent(id)}/auto-arrange`, { method: "POST" });
			return data?.project || data;
		}
		function getExportUrl(id, { screenId, download = true } = {}) {
			const params = new URLSearchParams();
			if (screenId) params.set("screen", screenId);
			if (download) params.set("download", "1");
			const qs = params.toString();
			return `${BASE}/projects/${encodeURIComponent(id)}/export${qs ? `?${qs}` : ""}`;
		}
		function getPreviewUrl(id, { screenId, nonce } = {}) {
			const params = new URLSearchParams();
			if (screenId) params.set("screen", screenId);
			if (nonce) params.set("nonce", nonce);
			const qs = params.toString();
			return `${BASE}/projects/${encodeURIComponent(id)}/preview${qs ? `?${qs}` : ""}`;
		}
		const SSE_EVENT_TYPES = [
			"project_updated",
			"project_deleted",
			"screen_generating",
			"screen_ready"
		];
		function subscribeEvents(onEvent, onStatus) {
			if (typeof EventSource === "undefined") return () => {};
			let source = null;
			let closed = false;
			const handleMessage = (event) => {
				if (!event?.data) return;
				try {
					const parsed = JSON.parse(event.data);
					if (parsed && typeof parsed === "object") onEvent(parsed);
				} catch {}
			};
			try {
				source = new EventSource(`${BASE}/events`);
				source.onopen = () => {
					onStatus?.("open");
				};
				source.onerror = () => {
					if (!closed) onStatus?.("error");
				};
				source.onmessage = handleMessage;
				for (const type of SSE_EVENT_TYPES) source.addEventListener(type, handleMessage);
			} catch {
				onStatus?.("error");
			}
			return () => {
				closed = true;
				try {
					if (source) {
						for (const type of SSE_EVENT_TYPES) source.removeEventListener(type, handleMessage);
						source.close();
					}
				} catch {}
			};
		}
		//#endregion
		//#region src/client/SceneRenderer.jsx
		/**
		* Live DOM renderer for resolved vt-wireframe v2 scene trees.
		*/
		/**
		* Extract the token map for a given theme from Scene Graph v2 tokens:
		* `{ activeTheme: 'default', themes: { default: { ... }, dark: { ... } } }`.
		*/
		function buildTokenMap(project, theme) {
			const tokens = project?.tokens;
			if (!tokens || typeof tokens !== "object") return {};
			if (tokens.themes && typeof tokens.themes === "object") {
				const chosen = theme && tokens.themes[theme] ? theme : tokens.activeTheme && tokens.themes[tokens.activeTheme] ? tokens.activeTheme : Object.keys(tokens.themes)[0];
				const map = chosen ? tokens.themes[chosen] : null;
				if (map && typeof map === "object") return map;
			}
			return getActiveTokenMap(tokens);
		}
		/**
		* Compute inline `--wf-token-<sanitized>` CSS custom properties matching
		* `src/core/tokens.js` so live token edits update every screen and component instantly.
		*/
		function buildInlineTokenVars(tokenMap) {
			const vars = {};
			for (const [key, raw] of Object.entries(tokenMap || {})) {
				const cssVar = tokenVarName(key);
				const resolved = resolveTokenValue(raw, tokenMap);
				if (resolved != null && resolved !== "") vars[cssVar] = String(resolved);
			}
			return vars;
		}
		function toPx(val) {
			if (val == null || val === "") return void 0;
			if (typeof val === "number" && Number.isFinite(val)) return `${val}px`;
			return String(val);
		}
		function mapAlign(val) {
			switch (val) {
				case "start": return "flex-start";
				case "end": return "flex-end";
				case "between": return "space-between";
				case "around": return "space-around";
				case "evenly": return "space-evenly";
				default: return val || void 0;
			}
		}
		function resolveVal(val, tokenMap) {
			if (val == null || val === "") return void 0;
			const resolved = resolveTokenValue(val, tokenMap);
			return resolved == null || resolved === "" ? void 0 : resolved;
		}
		function computeNodeStyle(node, tokenMap) {
			const rawStyle = node?.style && typeof node.style === "object" ? node.style : {};
			const resolved = resolveStyleTokens(rawStyle, tokenMap, { css: true }) || {};
			const style = {};
			const type = node?.type || "frame";
			if (node?.sizing && typeof node.sizing === "object") {
				if (node.sizing.w === "fill") {
					style.width = "100%";
					if (style.flex === void 0) style.flex = "1 1 auto";
				} else if (node.sizing.w === "hug") style.width = "fit-content";
				if (node.sizing.h === "fill") {
					style.height = "100%";
					if (style.flex === void 0) style.flex = "1 1 auto";
				} else if (node.sizing.h === "hug") style.height = "fit-content";
			}
			for (const [key, val] of Object.entries(resolved)) if (val != null && val !== "") style[key] = val;
			if (type === "grid") {
				style.display = "grid";
				if (typeof node?.columns === "number" && Number.isFinite(node.columns)) style.gridTemplateColumns = `repeat(${node.columns}, minmax(0, 1fr))`;
				else if (typeof node?.columns === "string") style.gridTemplateColumns = node.columns;
				else style.gridTemplateColumns = "repeat(2, minmax(0, 1fr))";
				if (typeof node?.rows === "number" && Number.isFinite(node.rows)) style.gridTemplateRows = `repeat(${node.rows}, auto)`;
				else if (typeof node?.rows === "string") style.gridTemplateRows = node.rows;
			} else if (type === "frame" || type === "stack" || type === "slot" || type === "instance" || Array.isArray(node?.children)) {
				if (!style.display) style.display = "flex";
				const dir = resolveVal(node?.direction, tokenMap) ?? style.flexDirection;
				if (dir === "row" || dir === "horizontal") style.flexDirection = "row";
				else if (dir === "col" || dir === "column" || dir === "vertical") style.flexDirection = "column";
				else if (!style.flexDirection) style.flexDirection = "column";
			}
			const gap = resolveVal(node?.gap, tokenMap);
			if (gap != null) style.gap = toPx(gap);
			const padding = resolveVal(node?.padding, tokenMap);
			if (padding != null) style.padding = toPx(padding);
			const align = resolveVal(node?.align, tokenMap);
			if (align != null) style.alignItems = mapAlign(align);
			const justify = resolveVal(node?.justify, tokenMap);
			if (justify != null) style.justifyContent = mapAlign(justify);
			if (node?.wrap === true || node?.wrap === "wrap") style.flexWrap = "wrap";
			const w = resolveVal(node?.width, tokenMap);
			if (w != null) style.width = w === "fill" ? "100%" : w === "hug" ? "fit-content" : toPx(w);
			const h = resolveVal(node?.height, tokenMap);
			if (h != null) style.height = h === "fill" ? "100%" : h === "hug" ? "fit-content" : toPx(h);
			const fill = resolveVal(node?.fill ?? rawStyle.fill, tokenMap);
			if (fill != null && !style.background && !style.backgroundColor) style.background = fill;
			if (style.fill) {
				if (!style.background) style.background = style.fill;
				delete style.fill;
			}
			const stroke = resolveVal(node?.stroke ?? rawStyle.stroke, tokenMap);
			if (stroke != null && stroke !== "none" && !style.border) style.border = `${toPx(resolveVal(node?.strokeWidth ?? rawStyle.strokeWidth, tokenMap) ?? 1)} solid ${stroke}`;
			delete style.stroke;
			delete style.strokeWidth;
			const radius = resolveVal(node?.radius ?? rawStyle.radius, tokenMap);
			if (radius != null && !style.borderRadius) style.borderRadius = toPx(radius);
			delete style.radius;
			for (const dimKey of [
				"gap",
				"padding",
				"fontSize",
				"borderRadius",
				"width",
				"height",
				"minWidth",
				"minHeight",
				"maxWidth",
				"maxHeight"
			]) if (typeof style[dimKey] === "number") style[dimKey] = `${style[dimKey]}px`;
			if (node?.position === "absolute" && typeof node?.x === "number" && typeof node?.y === "number") {
				style.position = "absolute";
				style.left = `${node.x}px`;
				style.top = `${node.y}px`;
			}
			if (type === "text") {
				style.whiteSpace = style.whiteSpace || "pre-wrap";
				style.wordBreak = "break-word";
			}
			if (type === "rect" && !style.minHeight && style.height == null) style.minHeight = "24px";
			if (type === "image") {
				style.overflow = "hidden";
				if (!style.background && !style.backgroundColor) style.background = "#e5e7eb";
			}
			if (type === "icon") {
				style.display = style.display || "inline-flex";
				style.alignItems = "center";
				style.justifyContent = "center";
			}
			return style;
		}
		function renderSafeIcon(name, { size = 18, color = "currentColor" } = {}) {
			try {
				const svg = getIconSvg(name || "square", {
					size,
					color
				});
				if (typeof svg === "string" && svg.trim().startsWith("<svg")) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					style: {
						display: "inline-flex",
						width: size,
						height: size,
						alignItems: "center",
						justifyContent: "center",
						flexShrink: 0
					},
					dangerouslySetInnerHTML: { __html: svg }
				});
			} catch {}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: color,
				strokeWidth: "2",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "4",
					y: "4",
					width: "16",
					height: "16",
					rx: "3"
				})
			});
		}
		const SceneNode = react.default.memo(function SceneNode({ node, tokenMap, selection, ownerKind, ownerId, variantId, onSelectNode, isRoot = false, parentInstancePath = "" }) {
			if (!node || node.hidden) return null;
			const type = node.type || "frame";
			const nodeInstancePath = typeof node.instancePath === "string" ? node.instancePath : parentInstancePath;
			const selPath = typeof selection?.instancePath === "string" ? selection.instancePath : "";
			const isSelected = Boolean(selection && selection.ownerKind === ownerKind && selection.ownerId === ownerId && (ownerKind !== "componentSet" || !variantId || selection.variantId === variantId) && selection.nodeId === node.id && selPath === nodeInstancePath);
			const style = computeNodeStyle(node, tokenMap);
			const isInstance = type === "instance" || Boolean(node.componentId) || Boolean(node.sourceComponentId);
			const isInstanceChild = Boolean(nodeInstancePath && !node.sourceComponentId);
			const handleClick = (event) => {
				event.stopPropagation();
				onSelectNode?.({
					ownerKind,
					ownerId,
					variantId: variantId || null,
					nodeId: node.id,
					instancePath: nodeInstancePath,
					isInstanceChild,
					sourceComponentId: node.sourceComponentId || null
				});
			};
			const className = [
				"wf-scene-node",
				isRoot ? "is-root" : "",
				isInstance ? "is-instance" : "",
				isSelected ? "is-selected" : ""
			].filter(Boolean).join(" ");
			const gotoTarget = node.goto || node.action?.goto || node.action?.target;
			const children = Array.isArray(node.children) ? node.children : [];
			let innerContent = null;
			if (type === "text") innerContent = node.text ?? node.content ?? node.label ?? "";
			else if (type === "icon") {
				const rawSize = resolveVal(node.size ?? node.style?.size ?? node.style?.width, tokenMap);
				const iconSize = Number.parseFloat(rawSize) || 18;
				const iconColor = style.color || "currentColor";
				innerContent = renderSafeIcon(node.icon || node.name, {
					size: iconSize,
					color: iconColor
				});
			} else if (type === "image") {
				const src = typeof node.src === "string" ? node.src.trim() : "";
				if (src && isSafeImageSrc(src)) innerContent = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
					src,
					alt: node.alt || node.name || "",
					style: {
						width: "100%",
						height: "100%",
						objectFit: node.style?.objectFit || "cover",
						display: "block",
						pointerEvents: "none"
					}
				});
				else innerContent = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						width: "100%",
						height: "100%",
						minHeight: 48,
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						color: "#6b7280",
						fontSize: 11
					},
					children: node.name || "Image"
				});
			} else if (type === "control") {
				const kind = node.controlKind || "input";
				if (kind === "checkbox" || kind === "toggle") innerContent = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: 8,
						fontSize: 13
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						style: {
							width: kind === "toggle" ? 32 : 16,
							height: kind === "toggle" ? 18 : 16,
							borderRadius: kind === "toggle" ? 9999 : 4,
							background: node.checked ? resolveVal("$color.primary", tokenMap) || "#2563eb" : resolveVal("$color.borderStrong", tokenMap) || "#cbd5e1",
							border: `1px solid ${resolveVal("$color.borderStrong", tokenMap) || "#cbd5e1"}`,
							display: "inline-flex",
							alignItems: "center",
							justifyContent: node.checked ? "flex-end" : "flex-start",
							padding: 2,
							boxSizing: "border-box"
						},
						children: kind === "toggle" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: {
							width: 12,
							height: 12,
							borderRadius: 9999,
							background: "#fff"
						} }) : null
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: node.label || "" })]
				});
				else if (kind === "select") {
					const firstOpt = (Array.isArray(node.options) ? node.options : [])[0];
					const shown = node.value ?? (typeof firstOpt === "string" ? firstOpt : firstOpt?.label) ?? "Select…";
					innerContent = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							width: "100%",
							fontSize: 13
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: String(shown) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: {
								opacity: .6,
								fontSize: 10
							},
							children: "▾"
						})]
					});
				} else innerContent = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						width: "100%",
						fontSize: 13,
						color: node.value ? style.color || "#0f172a" : resolveVal("$color.muted", tokenMap) || "#64748b"
					},
					children: node.value !== void 0 && node.value !== "" ? String(node.value) : node.placeholder || ""
				});
			} else if (type === "table") {
				const cols = Array.isArray(node.columns) ? node.columns : [];
				const rows = Array.isArray(node.rows) ? node.rows : [];
				const borderCol = resolveVal("$color.border", tokenMap) || "#e2e8f0";
				const mutedBg = resolveVal("$color.surfaceMuted", tokenMap) || "#f1f5f9";
				const surfaceBg = resolveVal("$color.surface", tokenMap) || "#ffffff";
				const textCol = resolveVal("$color.text", tokenMap) || "#0f172a";
				const mutedCol = resolveVal("$color.muted", tokenMap) || "#475569";
				innerContent = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: {
						width: "100%",
						overflowX: "auto",
						border: `1px solid ${borderCol}`,
						borderRadius: 8,
						background: surfaceBg
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("table", {
						style: {
							width: "100%",
							borderCollapse: "collapse",
							fontSize: 12
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tr", { children: cols.map((col) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
							style: {
								textAlign: col.align || "left",
								padding: node.compact ? "6px 8px" : "8px 12px",
								fontSize: 10.5,
								fontWeight: 600,
								textTransform: "uppercase",
								color: mutedCol,
								background: mutedBg,
								borderBottom: `1px solid ${borderCol}`
							},
							children: col.label
						}, col.key)) }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tbody", { children: rows.map((row, rIdx) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tr", { children: cols.map((col) => {
							const cell = row ? row[col.key] : "";
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
								style: {
									textAlign: col.align || "left",
									padding: node.compact ? "6px 8px" : "9px 12px",
									color: textCol,
									borderBottom: rIdx < rows.length - 1 ? `1px solid ${borderCol}` : "none"
								},
								children: cell && typeof cell === "object" && typeof cell.type === "string" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SceneNode, {
									node: cell,
									tokenMap,
									selection,
									ownerKind,
									ownerId,
									variantId,
									onSelectNode,
									parentInstancePath: nodeInstancePath
								}) : String(cell ?? "")
							}, col.key);
						}) }, rIdx)) })]
					})
				});
			} else if (type === "vector") {
				const vb = isSafeViewBox(node.viewBox) ? node.viewBox.trim() : "0 0 24 24";
				const paths = Array.isArray(node.paths) ? node.paths.filter((p) => p && isSafeSvgPath(p.d)) : [];
				innerContent = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
					viewBox: vb,
					style: {
						width: style.width || "100%",
						height: style.height || "auto",
						display: "block",
						overflow: "visible"
					},
					children: paths.map((p, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: p.d.trim(),
						fill: p.fill ? String(resolveVal(p.fill, tokenMap) ?? "none") : "none",
						stroke: p.stroke ? String(resolveVal(p.stroke, tokenMap) ?? "none") : void 0,
						strokeWidth: typeof p.strokeWidth === "number" ? p.strokeWidth : void 0,
						opacity: typeof p.opacity === "number" ? p.opacity : void 0,
						fillRule: p.fillRule === "evenodd" || p.fillRule === "nonzero" ? p.fillRule : void 0,
						strokeLinecap: p.strokeLinecap === "round" || p.strokeLinecap === "square" || p.strokeLinecap === "butt" ? p.strokeLinecap : void 0,
						strokeLinejoin: p.strokeLinejoin === "round" || p.strokeLinejoin === "bevel" || p.strokeLinejoin === "miter" ? p.strokeLinejoin : void 0
					}, idx))
				});
			} else if (type === "slot" && children.length === 0) innerContent = /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "wf-slot-placeholder",
				children: ["slot: ", node.slotName || node.name || node.id]
			});
			else if (children.length > 0) innerContent = children.map((child, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SceneNode, {
				node: child,
				tokenMap,
				selection,
				ownerKind,
				ownerId,
				variantId,
				onSelectNode,
				parentInstancePath: nodeInstancePath
			}, `${child?.id || idx}-${child?.instancePath || nodeInstancePath}`));
			else if (type === "rect" && node.text) innerContent = node.text;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className,
				"data-wf-node-id": node.id,
				"data-wf-node-type": type,
				"data-wf-instance-path": nodeInstancePath || void 0,
				style,
				onClick: handleClick,
				children: [innerContent, gotoTarget ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "wf-goto-dot",
					title: `Links to ${gotoTarget}`,
					children: "→"
				}) : null]
			});
		});
		const SceneRenderer = react.default.memo(function SceneRenderer({ root, project, theme = "default", selection, ownerKind, ownerId, variantId, onSelectNode, className = "", style = {} }) {
			const tokenMap = react.default.useMemo(() => buildTokenMap(project, theme), [project, theme]);
			const tokenVars = react.default.useMemo(() => buildInlineTokenVars(tokenMap), [tokenMap]);
			const resolvedRoot = react.default.useMemo(() => {
				if (!root) return null;
				try {
					return resolveTree(root, project) || root;
				} catch {
					return root;
				}
			}, [root, project]);
			if (!resolvedRoot) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className,
				style: {
					...tokenVars,
					...style,
					padding: 16,
					color: "#9ca3af",
					fontSize: 12
				},
				children: "Empty canvas"
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className,
				style: {
					...tokenVars,
					...style,
					width: "100%",
					height: "100%"
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SceneNode, {
					node: resolvedRoot,
					tokenMap,
					selection,
					ownerKind,
					ownerId,
					variantId,
					onSelectNode,
					isRoot: true
				})
			});
		});
		//#endregion
		//#region src/client/Inspector.jsx
		/**
		* Right Panel: Property Inspector for Artboards, Master Component Variants, Nodes, and Instances.
		*/
		function getComponentsMap$1(project) {
			if (!project?.components || typeof project.components !== "object" || Array.isArray(project.components)) return {};
			return project.components;
		}
		function getComponentAxes(componentSet) {
			if (!componentSet) return {};
			const explicit = componentSet.axes || componentSet.variantAxes || componentSet.properties;
			if (explicit && typeof explicit === "object" && !Array.isArray(explicit)) return explicit;
			const axes = {};
			for (const variant of componentSet.variants || []) {
				if (!variant?.props || typeof variant.props !== "object") continue;
				for (const [k, v] of Object.entries(variant.props)) {
					if (!axes[k]) axes[k] = [];
					const s = String(v);
					if (!axes[k].includes(s)) axes[k].push(s);
				}
			}
			return axes;
		}
		function getComponentSlots(componentSet) {
			return collectSlots(componentSet).map((s) => typeof s === "string" ? s : s.name);
		}
		function collectEditableChildren(root, componentsMap = {}, prefix = "", visited = /* @__PURE__ */ new Set(), depth = 0) {
			const items = [];
			if (!root || !Array.isArray(root.children) || depth > 6) return items;
			for (const child of root.children) {
				if (!child?.id) continue;
				const path = prefix ? `${prefix}/${child.id}` : child.id;
				const isInstance = child.type === "instance" || Boolean(child.componentId);
				items.push({
					key: path,
					id: child.id,
					name: child.name || child.text?.slice?.(0, 18) || child.id,
					type: child.type || "node",
					isInstance,
					componentId: isInstance ? child.componentId || null : null
				});
				if (isInstance && child.componentId && !visited.has(child.componentId)) {
					const nestedComp = componentsMap[child.componentId];
					if (nestedComp && typeof nestedComp === "object") {
						let nestedVariant = null;
						try {
							nestedVariant = selectVariant(nestedComp, child.variant || child.props || {});
						} catch {
							nestedVariant = nestedComp.variants?.[0] || null;
						}
						const nestedRoot = nestedVariant?.root || nestedComp.root;
						if (nestedRoot) {
							const nextVisited = new Set(visited);
							nextVisited.add(child.componentId);
							items.push(...collectEditableChildren(nestedRoot, componentsMap, path, nextVisited, depth + 1));
						}
					}
				} else if (Array.isArray(child.children) && child.children.length > 0 && child.type !== "slot") items.push(...collectEditableChildren(child, componentsMap, path, visited, depth + 1));
			}
			return items;
		}
		function TokenBoundInput({ label, value, onChange, tokenKeys, placeholder = "", filterPrefix }) {
			const [open, setOpen] = react.default.useState(false);
			const strVal = value == null ? "" : String(value);
			const isBound = strVal.startsWith("$");
			const matchingTokens = react.default.useMemo(() => {
				if (!filterPrefix) return tokenKeys;
				const primary = tokenKeys.filter((k) => k.toLowerCase().startsWith(filterPrefix.toLowerCase()));
				const rest = tokenKeys.filter((k) => !k.toLowerCase().startsWith(filterPrefix.toLowerCase()));
				return [...primary, ...rest];
			}, [tokenKeys, filterPrefix]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "wf-field",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "wf-field-label",
					children: label
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "wf-token-field",
					style: { position: "relative" },
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							className: "wf-input",
							value: strVal,
							placeholder,
							onChange: (e) => onChange(e.target.value)
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `wf-token-picker-btn ${isBound ? "is-bound" : ""}`,
							title: "Pick design token",
							onClick: () => setOpen((v) => !v),
							children: "$"
						}),
						open ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-dropdown-menu",
							style: {
								maxHeight: 190,
								overflowY: "auto",
								minWidth: 165
							},
							children: [matchingTokens.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									padding: "6px 8px",
									fontSize: 11,
									color: "#9ca3af"
								},
								children: "No tokens yet"
							}) : matchingTokens.map((key) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "wf-dropdown-item",
								onClick: () => {
									onChange(`$${key}`);
									setOpen(false);
								},
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									style: {
										fontFamily: "var(--wf-mono)",
										fontSize: 10.5
									},
									children: ["$", key]
								})
							}, key)), isBound ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "wf-dropdown-item",
								style: {
									color: "#dc2626",
									borderTop: "1px solid var(--wf-border)"
								},
								onClick: () => {
									onChange("");
									setOpen(false);
								},
								children: "Detach token"
							}) : null]
						}) : null
					]
				})]
			});
		}
		function makeQuickNode(type, componentSet) {
			const uid = `${type}-${Math.random().toString(36).slice(2, 7)}`;
			if (type === "stack") return {
				id: uid,
				type: "stack",
				name: "Stack",
				direction: "column",
				gap: 8,
				padding: 12,
				children: []
			};
			if (type === "text") return {
				id: uid,
				type: "text",
				name: "Text",
				text: "New text",
				style: {
					fontSize: "14px",
					color: "#181a1f"
				}
			};
			if (type === "rect") return {
				id: uid,
				type: "rect",
				name: "Box",
				width: "fill",
				height: 48,
				style: {
					background: "#f3f4f6",
					borderRadius: "8px"
				}
			};
			if (type === "image") return {
				id: uid,
				type: "image",
				name: "Image",
				width: "fill",
				height: 140,
				style: { borderRadius: "8px" }
			};
			if (type === "icon") return {
				id: uid,
				type: "icon",
				name: "Icon",
				icon: "star",
				size: 20,
				style: { color: "#2563eb" }
			};
			if (type === "instance" && componentSet) {
				const firstVariant = componentSet.variants?.[0];
				return {
					id: `inst-${Math.random().toString(36).slice(2, 7)}`,
					type: "instance",
					name: componentSet.name || componentSet.id,
					componentId: componentSet.id,
					variant: { ...firstVariant?.props || {} },
					overrides: {},
					slotChildren: {}
				};
			}
			return {
				id: uid,
				type: "frame",
				name: "Frame",
				padding: 12,
				gap: 8,
				children: []
			};
		}
		function Inspector({ project, theme, selection, onUpdateScreen, onUpdateNode, onAddChild, onDeleteNode, onDeleteScreen, onPreviewScreen }) {
			const tokenMap = react.default.useMemo(() => buildTokenMap(project, theme), [project, theme]);
			const tokenKeys = react.default.useMemo(() => Object.keys(tokenMap), [tokenMap]);
			const screens = Array.isArray(project?.screens) ? project.screens : [];
			const componentsMap = react.default.useMemo(() => getComponentsMap$1(project), [project]);
			const components = react.default.useMemo(() => Object.values(componentsMap).filter((cs) => cs && typeof cs === "object"), [componentsMap]);
			const [overrideTargetKey, setOverrideTargetKey] = react.default.useState("");
			const [slotChildType, setSlotChildType] = react.default.useState("text");
			const [slotChildCompId, setSlotChildCompId] = react.default.useState("");
			react.default.useEffect(() => {
				setOverrideTargetKey("");
			}, [selection?.ownerId, selection?.nodeId]);
			const isComponentMaster = selection?.ownerKind === "componentSet";
			const activeScreen = project && selection && !isComponentMaster ? screens.find((s) => s.id === selection.ownerId) : null;
			const activeComponentSet = project && selection && isComponentMaster ? componentsMap[selection.ownerId] || null : null;
			const activeVariant = isComponentMaster && activeComponentSet ? (activeComponentSet.variants || []).find((v) => v.id === selection?.variantId) || activeComponentSet.variants?.[0] || (activeComponentSet.root ? {
				id: "default",
				root: activeComponentSet.root
			} : null) : null;
			const rootNode = isComponentMaster ? activeVariant?.root : activeScreen?.root || activeScreen?.tree;
			const targetNodeId = selection ? selection.isInstanceChild && typeof selection.instancePath === "string" && selection.instancePath ? selection.instancePath.split("/")[0] : selection.nodeId : null;
			let selectedNode = null;
			if (rootNode && targetNodeId) {
				try {
					selectedNode = typeof findNodeById === "function" ? findNodeById(rootNode, targetNodeId) : null;
				} catch {
					selectedNode = null;
				}
				if (!selectedNode && rootNode.id === targetNodeId) selectedNode = rootNode;
			}
			const isScreenRoot = Boolean(activeScreen && (!selectedNode || selectedNode.id === rootNode?.id));
			const isInstance = Boolean(selectedNode && (selectedNode.type === "instance" || Boolean(selectedNode.componentId)));
			const instanceComp = isInstance && selectedNode.componentId ? componentsMap[selectedNode.componentId] || null : null;
			const instanceAxes = getComponentAxes(instanceComp);
			const instanceSlots = getComponentSlots(instanceComp);
			const instanceVariantProps = selectedNode?.variant || selectedNode?.props || {};
			const instanceVariant = react.default.useMemo(() => {
				if (!instanceComp) return null;
				try {
					return selectVariant(instanceComp, instanceVariantProps);
				} catch {
					return instanceComp.variants?.[0] || { root: instanceComp.root };
				}
			}, [
				instanceComp,
				selectedNode?.variant,
				selectedNode?.props
			]);
			const instanceChildrenList = react.default.useMemo(() => {
				if (!instanceVariant?.root) return [];
				const visited = /* @__PURE__ */ new Set();
				if (instanceComp?.id) visited.add(instanceComp.id);
				return collectEditableChildren(instanceVariant.root, componentsMap, "", visited);
			}, [
				instanceVariant,
				instanceComp?.id,
				componentsMap
			]);
			if (!selection || !project) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("aside", {
				className: "wf-panel wf-panel-right",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "wf-panel-scroll",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-panel-empty",
						children: "Select an artboard, component variant, or layer to inspect its properties."
					})
				})
			});
			const nodeStyle = selectedNode?.style || {};
			const updateLayoutField = (key, val) => {
				if (!selectedNode) return;
				onUpdateNode?.(selection, selectedNode.id, (n) => {
					const next = { ...n };
					if (val === "" || val == null) delete next[key];
					else if (/^-?\d+(\.\d+)?$/.test(String(val).trim()) && [
						"gap",
						"padding",
						"width",
						"height"
					].includes(key)) next[key] = Number(val);
					else next[key] = val;
					return next;
				});
			};
			const updateStyle = (key, val) => {
				if (!selectedNode) return;
				onUpdateNode?.(selection, selectedNode.id, (n) => {
					const nextStyle = { ...n.style || {} };
					const trimmed = val == null ? "" : String(val).trim();
					if (val === "" || val == null || trimmed === "") delete nextStyle[key];
					else if (/^-?\d+(\.\d+)?$/.test(trimmed) && [
						"opacity",
						"size",
						"strokeWidth"
					].includes(key)) nextStyle[key] = Number(trimmed);
					else if (/^-?\d+(\.\d+)?$/.test(trimmed) && ["fontSize", "borderRadius"].includes(key)) nextStyle[key] = `${trimmed}px`;
					else nextStyle[key] = val;
					return {
						...n,
						style: nextStyle
					};
				});
			};
			const updateField = (key, val) => {
				if (!selectedNode) return;
				onUpdateNode?.(selection, selectedNode.id, (n) => ({
					...n,
					[key]: val
				}));
			};
			const canAddChildren = Boolean(selectedNode && !isInstance && [
				"frame",
				"stack",
				"slot"
			].includes(selectedNode.type || "frame"));
			const knownNodeTypes = Array.isArray(NODE_TYPES) ? NODE_TYPES : [
				"frame",
				"stack",
				"text",
				"rect",
				"image",
				"icon"
			];
			const updateOverride = (targetKey, patch) => {
				if (!selectedNode || !targetKey) return;
				onUpdateNode?.(selection, selectedNode.id, (n) => {
					const overrides = { ...n.overrides || {} };
					const next = {
						...overrides[targetKey] && typeof overrides[targetKey] === "object" ? { ...overrides[targetKey] } : {},
						...patch
					};
					for (const [k, v] of Object.entries(next)) if (v === "" || v == null || typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 0) delete next[k];
					if (Object.keys(next).length === 0) delete overrides[targetKey];
					else overrides[targetKey] = next;
					return {
						...n,
						overrides
					};
				});
			};
			const updateOverrideStyle = (targetKey, styleKey, val) => {
				if (!selectedNode || !targetKey) return;
				onUpdateNode?.(selection, selectedNode.id, (n) => {
					const overrides = { ...n.overrides || {} };
					const existing = overrides[targetKey] && typeof overrides[targetKey] === "object" ? { ...overrides[targetKey] } : {};
					const nextStyle = existing.style && typeof existing.style === "object" ? { ...existing.style } : {};
					if (val === "" || val == null) delete nextStyle[styleKey];
					else nextStyle[styleKey] = val;
					if (Object.keys(nextStyle).length === 0) delete existing.style;
					else existing.style = nextStyle;
					if (Object.keys(existing).length === 0) delete overrides[targetKey];
					else overrides[targetKey] = existing;
					return {
						...n,
						overrides
					};
				});
			};
			const updateOverrideVariant = (targetKey, axis, val) => {
				if (!selectedNode || !targetKey || !axis) return;
				onUpdateNode?.(selection, selectedNode.id, (n) => {
					const overrides = { ...n.overrides || {} };
					const existing = overrides[targetKey] && typeof overrides[targetKey] === "object" ? { ...overrides[targetKey] } : {};
					const nextVariant = existing.variant && typeof existing.variant === "object" && !Array.isArray(existing.variant) ? { ...existing.variant } : {};
					if (val === "" || val == null) delete nextVariant[axis];
					else nextVariant[axis] = String(val);
					if (Object.keys(nextVariant).length === 0) delete existing.variant;
					else existing.variant = nextVariant;
					if (Object.keys(existing).length === 0) delete overrides[targetKey];
					else overrides[targetKey] = existing;
					return {
						...n,
						overrides
					};
				});
			};
			const handleSwapInstance = (newComponentId) => {
				const nextComp = components.find((c) => c.id === newComponentId);
				if (!nextComp || !selectedNode) return;
				const compatibleSlots = new Set(getComponentSlots(nextComp));
				const prevSlots = selectedNode.slotChildren || {};
				const preservedSlots = {};
				for (const [slotName, children] of Object.entries(prevSlots)) if (compatibleSlots.has(slotName)) preservedSlots[slotName] = children;
				const firstVariantProps = nextComp.variants?.[0]?.props || {};
				onUpdateNode?.(selection, selectedNode.id, (n) => ({
					...n,
					componentId: nextComp.id,
					name: nextComp.name || nextComp.id,
					variant: { ...firstVariantProps },
					slotChildren: preservedSlots,
					overrides: {}
				}));
			};
			const handleAddSlotChild = (slotName) => {
				if (!selectedNode) return;
				const comp = slotChildType === "instance" ? components.find((c) => c.id === slotChildCompId) || components[0] : null;
				const newChild = makeQuickNode(slotChildType, comp);
				onUpdateNode?.(selection, selectedNode.id, (n) => {
					const slotChildren = { ...n.slotChildren || {} };
					const arr = Array.isArray(slotChildren[slotName]) ? [...slotChildren[slotName]] : [];
					arr.push(newChild);
					slotChildren[slotName] = arr;
					return {
						...n,
						slotChildren
					};
				});
			};
			const handleRemoveSlotChild = (slotName, childId) => {
				if (!selectedNode) return;
				onUpdateNode?.(selection, selectedNode.id, (n) => {
					const slotChildren = { ...n.slotChildren || {} };
					slotChildren[slotName] = Array.isArray(slotChildren[slotName]) ? slotChildren[slotName].filter((c) => c.id !== childId) : [];
					return {
						...n,
						slotChildren
					};
				});
			};
			const currentOverrides = selectedNode?.overrides || {};
			const activeOverrideObj = overrideTargetKey ? currentOverrides[overrideTargetKey] || {} : null;
			const activeOverrideTarget = overrideTargetKey ? instanceChildrenList.find((c) => c.key === overrideTargetKey) || null : null;
			const nestedOverrideComp = activeOverrideTarget?.isInstance && activeOverrideTarget.componentId ? componentsMap[activeOverrideTarget.componentId] || null : null;
			const nestedOverrideAxes = nestedOverrideComp ? getComponentAxes(nestedOverrideComp) : {};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("aside", {
				className: "wf-panel wf-panel-right",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "wf-panel-scroll",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-inspector-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "wf-inspector-title",
								children: isInstance ? `◆ ${selectedNode.name || selectedNode.componentId}` : selectedNode?.name || activeScreen?.name || activeComponentSet?.name || "Inspector"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `wf-tree-badge ${isComponentMaster || isInstance ? "is-component" : ""}`,
								children: isInstance ? "instance" : selectedNode?.type || (activeScreen ? "screen" : "component")
							})]
						}),
						isComponentMaster ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-master-banner",
							children: "◆ Editing Master Component — updates all instances"
						}) : null,
						selection.isInstanceChild ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-master-banner",
							style: { fontWeight: 500 },
							children: "Inside instance — showing parent instance controls. Edit overrides below."
						}) : null,
						activeScreen && isScreenRoot ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-section",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-section-title",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Artboard" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-btn wf-btn-sm",
										onClick: () => onPreviewScreen?.(activeScreen.id),
										children: "Preview"
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Screen Name"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										className: "wf-input",
										value: activeScreen.name || "",
										onChange: (e) => onUpdateScreen?.(activeScreen.id, (s) => ({
											...s,
											name: e.target.value
										}))
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Device Preset"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
										className: "wf-select",
										value: activeScreen.device || "mobile",
										onChange: (e) => {
											const key = e.target.value;
											const preset = DEVICE_PRESETS?.[key];
											onUpdateScreen?.(activeScreen.id, (s) => ({
												...s,
												device: key,
												...preset ? {
													width: preset.width,
													height: preset.height
												} : {}
											}));
										},
										children: Object.entries(DEVICE_PRESETS || {
											mobile: {
												width: 390,
												height: 844
											},
											web: {
												width: 1280,
												height: 800
											}
										}).map(([k, d]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
											value: k,
											children: [
												k,
												" (",
												d.width,
												"×",
												d.height,
												")"
											]
										}, k))
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "wf-field",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "wf-field-label",
											children: "Width"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											className: "wf-input",
											type: "number",
											value: activeScreen.width || DEVICE_PRESETS?.[activeScreen.device]?.width || 390,
											onChange: (e) => onUpdateScreen?.(activeScreen.id, (s) => ({
												...s,
												width: Number(e.target.value) || 390
											}))
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "wf-field",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "wf-field-label",
											children: "Height"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											className: "wf-input",
											type: "number",
											value: activeScreen.height || DEVICE_PRESETS?.[activeScreen.device]?.height || 844,
											onChange: (e) => onUpdateScreen?.(activeScreen.id, (s) => ({
												...s,
												height: Number(e.target.value) || 844
											}))
										})]
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
									label: "Background",
									value: activeScreen.root?.style?.background ?? activeScreen.tree?.style?.background ?? activeScreen.background ?? "",
									placeholder: "#ffffff",
									tokenKeys,
									filterPrefix: "color",
									onChange: (val) => onUpdateScreen?.(activeScreen.id, (s) => {
										const rootKey = s.root ? "root" : s.tree ? "tree" : "root";
										const existingRoot = s[rootKey] && typeof s[rootKey] === "object" ? s[rootKey] : {};
										const nextStyle = existingRoot.style && typeof existingRoot.style === "object" ? { ...existingRoot.style } : {};
										if (val) nextStyle.background = val;
										else delete nextStyle.background;
										const next = {
											...s,
											[rootKey]: {
												...existingRoot,
												style: nextStyle
											}
										};
										delete next.background;
										return next;
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									style: { marginTop: 6 },
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-btn wf-btn-sm wf-btn-danger",
										onClick: () => onDeleteScreen?.(activeScreen.id),
										children: "Delete Screen"
									})
								})
							]
						}) : null,
						selectedNode ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-section",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "wf-section-title",
									children: "Node"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Name"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										className: "wf-input",
										value: selectedNode.name || "",
										onChange: (e) => updateField("name", e.target.value)
									})]
								}),
								selectedNode.type === "text" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Text"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
										className: "wf-textarea",
										value: selectedNode.text ?? "",
										onChange: (e) => updateField("text", e.target.value)
									})]
								}) : null,
								selectedNode.type === "icon" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Icon"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
										className: "wf-select",
										value: selectedNode.icon || "star",
										onChange: (e) => updateField("icon", e.target.value),
										children: ICON_NAMES.map((icon) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: icon,
											children: icon
										}, icon))
									})]
								}) : null,
								selectedNode.type === "image" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Image URL"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										className: "wf-input",
										placeholder: "https://... or data:...",
										value: selectedNode.src || "",
										onChange: (e) => updateField("src", e.target.value)
									})]
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "wf-field-row",
									style: { alignItems: "center" },
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										style: {
											display: "flex",
											alignItems: "center",
											gap: 5,
											fontSize: 11.5,
											cursor: "pointer"
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: Boolean(selectedNode.hidden),
											onChange: (e) => updateField("hidden", e.target.checked)
										}), "Hidden"]
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Navigate To (goto)"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
										className: "wf-select",
										value: selectedNode.goto || "",
										onChange: (e) => updateField("goto", e.target.value || void 0),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: "",
											children: "None"
										}), screens.map((s) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: s.id,
											children: s.name || s.id
										}, s.id))]
									})]
								})
							]
						}) : null,
						isInstance ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-section",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "wf-section-title",
									children: "Instance"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Swap Component"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
										className: "wf-select",
										value: selectedNode.componentId || "",
										onChange: (e) => handleSwapInstance(e.target.value),
										children: components.map((c) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: c.id,
											children: c.name || c.id
										}, c.id))
									})]
								}),
								Object.keys(instanceAxes).length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: { marginTop: 8 },
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "wf-field-label",
										style: {
											marginBottom: 4,
											fontWeight: 600
										},
										children: "Variant Props"
									}), Object.entries(instanceAxes).map(([axis, values]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "wf-field",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "wf-field-label",
											children: axis
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
											className: "wf-select",
											value: selectedNode.variant?.[axis] ?? selectedNode.props?.[axis] ?? values[0] ?? "",
											onChange: (e) => {
												const val = e.target.value;
												onUpdateNode?.(selection, selectedNode.id, (n) => ({
													...n,
													variant: {
														...n.variant || n.props || {},
														[axis]: val
													}
												}));
											},
											children: (Array.isArray(values) ? values : [values]).map((opt) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: String(opt),
												children: String(opt)
											}, String(opt)))
										})]
									}, axis))]
								}) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: { marginTop: 10 },
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "wf-field-label",
											style: {
												marginBottom: 4,
												fontWeight: 600
											},
											children: "Overrides"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
											className: "wf-select",
											style: {
												width: "100%",
												marginBottom: 6
											},
											value: overrideTargetKey,
											onChange: (e) => setOverrideTargetKey(e.target.value),
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: "",
												children: "Select child to override…"
											}), instanceChildrenList.map((child) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("option", {
												value: child.key,
												children: [
													child.key,
													" (",
													child.type,
													")"
												]
											}, child.key))]
										}),
										overrideTargetKey ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "wf-override-card",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: "wf-field",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "wf-field-label",
														children: "Override Text"
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														className: "wf-input",
														value: activeOverrideObj?.text ?? "",
														placeholder: "(inherit)",
														onChange: (e) => updateOverride(overrideTargetKey, { text: e.target.value })
													})]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: "wf-field-row",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
														label: "Fill",
														value: activeOverrideObj?.style?.background ?? "",
														tokenKeys,
														filterPrefix: "color",
														onChange: (v) => updateOverrideStyle(overrideTargetKey, "background", v)
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
														label: "Color",
														value: activeOverrideObj?.style?.color ?? "",
														tokenKeys,
														filterPrefix: "color",
														onChange: (v) => updateOverrideStyle(overrideTargetKey, "color", v)
													})]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													className: "wf-field-row",
													style: { alignItems: "center" },
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
														style: {
															display: "flex",
															alignItems: "center",
															gap: 5,
															fontSize: 11
														},
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
															type: "checkbox",
															checked: Boolean(activeOverrideObj?.hidden),
															onChange: (e) => updateOverride(overrideTargetKey, { hidden: e.target.checked || void 0 })
														}), "Hidden"]
													})
												}),
												Object.keys(nestedOverrideAxes).length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													style: { marginTop: 4 },
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
														className: "wf-field-label",
														style: {
															marginBottom: 4,
															fontWeight: 600
														},
														children: "Nested Variant"
													}), Object.entries(nestedOverrideAxes).map(([axis, values]) => {
														const curVariant = activeOverrideObj?.variant && typeof activeOverrideObj.variant === "object" && !Array.isArray(activeOverrideObj.variant) ? activeOverrideObj.variant : {};
														return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
															className: "wf-field",
															children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																className: "wf-field-label",
																children: axis
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
																className: "wf-select",
																value: curVariant[axis] ?? "",
																onChange: (e) => updateOverrideVariant(overrideTargetKey, axis, e.target.value),
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
																	value: "",
																	children: "(inherit)"
																}), (Array.isArray(values) ? values : [values]).map((opt) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
																	value: String(opt),
																	children: String(opt)
																}, String(opt)))]
															})]
														}, axis);
													})]
												}) : null
											]
										}) : null,
										Object.keys(currentOverrides).length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											style: {
												display: "flex",
												flexWrap: "wrap",
												gap: 4
											},
											children: Object.keys(currentOverrides).map((key) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: `wf-chip ${overrideTargetKey === key ? "wf-chip-component" : ""}`,
												style: { cursor: "pointer" },
												onClick: () => setOverrideTargetKey(key),
												children: key
											}, key))
										}) : null
									]
								}),
								instanceSlots.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: { marginTop: 10 },
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "wf-field-label",
											style: {
												marginBottom: 4,
												fontWeight: 600
											},
											children: "Slots"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "wf-field-row",
											style: { marginBottom: 6 },
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
												className: "wf-select",
												value: slotChildType,
												onChange: (e) => setSlotChildType(e.target.value),
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "text",
														children: "text"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "rect",
														children: "rect"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "icon",
														children: "icon"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "stack",
														children: "stack"
													}),
													components.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "instance",
														children: "instance"
													}) : null
												]
											}), slotChildType === "instance" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
												className: "wf-select",
												value: slotChildCompId || components[0]?.id || "",
												onChange: (e) => setSlotChildCompId(e.target.value),
												children: components.map((c) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
													value: c.id,
													children: c.name || c.id
												}, c.id))
											}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {})]
										}),
										instanceSlots.map((slotName) => {
											const slotItems = Array.isArray(selectedNode.slotChildren?.[slotName]) ? selectedNode.slotChildren[slotName] : [];
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "wf-slot-card",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													style: {
														display: "flex",
														alignItems: "center",
														justifyContent: "space-between",
														marginBottom: 4
													},
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														style: {
															fontWeight: 600,
															fontSize: 11,
															color: "var(--wf-component)"
														},
														children: ["◇ ", slotName]
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
														type: "button",
														className: "wf-btn wf-btn-sm",
														onClick: () => handleAddSlotChild(slotName),
														children: ["+ ", slotChildType]
													})]
												}), slotItems.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
													style: {
														fontSize: 10.5,
														color: "var(--wf-text-faint)"
													},
													children: "Empty slot"
												}) : slotItems.map((child) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: "wf-slot-child-row",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: child.type === "instance" ? `◆ ${child.componentId}` : child.text || child.name || child.type }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														className: "wf-btn wf-btn-sm wf-btn-danger",
														onClick: () => handleRemoveSlotChild(slotName, child.id),
														children: "×"
													})]
												}, child.id))]
											}, slotName);
										})
									]
								}) : null
							]
						}) : null,
						selectedNode ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-section",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "wf-section-title",
									children: "Layout & Style"
								}),
								[
									"frame",
									"stack",
									"slot"
								].includes(selectedNode.type || "frame") ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "wf-field-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "wf-field",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "wf-field-label",
												children: "Direction"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
												className: "wf-select",
												value: selectedNode.direction || nodeStyle.direction || "column",
												onChange: (e) => updateLayoutField("direction", e.target.value),
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
													value: "column",
													children: "column"
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
													value: "row",
													children: "row"
												})]
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
											label: "Gap",
											value: selectedNode.gap ?? nodeStyle.gap,
											placeholder: "$space.sm",
											tokenKeys,
											filterPrefix: "space",
											onChange: (v) => updateLayoutField("gap", v)
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "wf-field-row",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "wf-field",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "wf-field-label",
												children: "Align"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
												className: "wf-select",
												value: selectedNode.align || nodeStyle.align || "",
												onChange: (e) => updateLayoutField("align", e.target.value),
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "",
														children: "default"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "start",
														children: "start"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "center",
														children: "center"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "end",
														children: "end"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "stretch",
														children: "stretch"
													})
												]
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "wf-field",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "wf-field-label",
												children: "Justify"
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
												className: "wf-select",
												value: selectedNode.justify || nodeStyle.justify || "",
												onChange: (e) => updateLayoutField("justify", e.target.value),
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "",
														children: "default"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "start",
														children: "start"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "center",
														children: "center"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "end",
														children: "end"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "space-between",
														children: "space-between"
													})
												]
											})]
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
										label: "Padding",
										value: selectedNode.padding ?? nodeStyle.padding,
										placeholder: "$space.md",
										tokenKeys,
										filterPrefix: "space",
										onChange: (v) => updateLayoutField("padding", v)
									})
								] }) : null,
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
										label: "Width",
										value: selectedNode.width ?? nodeStyle.width,
										placeholder: "fill / 200",
										tokenKeys,
										filterPrefix: "size",
										onChange: (v) => updateLayoutField("width", v)
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
										label: "Height",
										value: selectedNode.height ?? nodeStyle.height,
										placeholder: "hug / 48",
										tokenKeys,
										filterPrefix: "size",
										onChange: (v) => updateLayoutField("height", v)
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
										label: "Background",
										value: nodeStyle.background ?? nodeStyle.fill,
										placeholder: "$color.bg.surface",
										tokenKeys,
										filterPrefix: "color",
										onChange: (v) => updateStyle("background", v)
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
										label: "Color",
										value: nodeStyle.color,
										placeholder: "$color.text.primary",
										tokenKeys,
										filterPrefix: "color",
										onChange: (v) => updateStyle("color", v)
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
										label: "Border",
										value: nodeStyle.border ?? nodeStyle.stroke,
										placeholder: "1px solid $color.border",
										tokenKeys,
										filterPrefix: "color",
										onChange: (v) => updateStyle("border", v)
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
										label: "Radius",
										value: nodeStyle.borderRadius ?? nodeStyle.radius,
										placeholder: "$radius.md",
										tokenKeys,
										filterPrefix: "radius",
										onChange: (v) => updateStyle("borderRadius", v)
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TokenBoundInput, {
										label: "Font Size",
										value: nodeStyle.fontSize,
										placeholder: "14",
										tokenKeys,
										filterPrefix: "font",
										onChange: (v) => updateStyle("fontSize", v)
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "wf-field",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "wf-field-label",
											children: "Font Weight"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
											className: "wf-select",
											value: nodeStyle.fontWeight || "",
											onChange: (e) => updateStyle("fontWeight", e.target.value),
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
													value: "",
													children: "inherit"
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
													value: "400",
													children: "400"
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
													value: "500",
													children: "500"
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
													value: "600",
													children: "600"
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
													value: "700",
													children: "700"
												})
											]
										})]
									})]
								})
							]
						}) : null,
						canAddChildren ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-section",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "wf-section-title",
								children: "Quick Add"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "wf-quick-add",
								children: [[
									"stack",
									"text",
									"rect",
									"image",
									"icon"
								].filter((t) => knownNodeTypes.includes(t) || [
									"stack",
									"text",
									"rect",
									"image",
									"icon"
								].includes(t)).map((type) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "wf-btn wf-btn-sm",
									onClick: () => onAddChild?.(selection, selectedNode.id, makeQuickNode(type)),
									children: ["+ ", type]
								}, type)), components.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "wf-btn wf-btn-sm",
									style: { color: "var(--wf-component)" },
									onClick: () => onAddChild?.(selection, selectedNode.id, makeQuickNode("instance", components[0])),
									children: "+ instance"
								}) : null]
							})]
						}) : null,
						selectedNode && selectedNode.id !== rootNode?.id ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-section",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "wf-btn wf-btn-sm wf-btn-danger",
								onClick: () => onDeleteNode?.(selection, selectedNode.id),
								children: "Delete Node"
							})
						}) : null
					]
				})
			});
		}
		//#endregion
		//#region src/client/LayersAssetsTokens.jsx
		/**
		* Left Panel: Layers tree, Assets (ComponentSets), and Design Tokens editor.
		*/
		const TOKEN_CATEGORIES = [
			"color",
			"space",
			"radius",
			"font",
			"size"
		];
		function normalizeTokensList(project) {
			const tokens = project?.tokens;
			const entries = [];
			if (!tokens || typeof tokens !== "object") return entries;
			if (tokens.themes && typeof tokens.themes === "object") {
				const defaultMap = tokens.themes.default || {};
				const darkMap = tokens.themes.dark || {};
				const keys = Array.from(/* @__PURE__ */ new Set([...Object.keys(defaultMap), ...Object.keys(darkMap)]));
				for (const key of keys) entries.push({
					name: key,
					category: inferCategory(key),
					defaultValue: String(defaultMap[key] ?? darkMap[key] ?? ""),
					darkValue: String(darkMap[key] ?? defaultMap[key] ?? "")
				});
				return entries;
			}
			for (const [k, v] of Object.entries(tokens)) {
				if (k === "activeTheme" || k === "themes") continue;
				if (typeof v === "string" || typeof v === "number") entries.push({
					name: k,
					category: inferCategory(k),
					defaultValue: String(v),
					darkValue: String(v)
				});
			}
			return entries;
		}
		function inferCategory(name, explicit) {
			const lower = String(explicit || "").toLowerCase();
			if (TOKEN_CATEGORIES.includes(lower)) return lower;
			const prefix = String(name || "").split(".")[0].toLowerCase();
			if (prefix.includes("color") || prefix.includes("bg") || prefix.includes("fg") || prefix.includes("border") || prefix.includes("text")) return "color";
			if (prefix.includes("space") || prefix.includes("gap") || prefix.includes("pad")) return "space";
			if (prefix.includes("radius") || prefix.includes("round")) return "radius";
			if (prefix.includes("font") || prefix.includes("type")) return "font";
			if (prefix.includes("size") || prefix.includes("width") || prefix.includes("height")) return "size";
			return "color";
		}
		function isHexColor(val) {
			return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(String(val || "").trim());
		}
		function toInputHex(val) {
			const trimmed = String(val || "").trim();
			if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed;
			if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
				const [, r, g, b] = trimmed;
				return `#${r}${r}${g}${g}${b}${b}`;
			}
			return "#2563eb";
		}
		function LayerTreeItem({ node, depth = 0, selection, ownerKind, ownerId, variantId, onSelectNode, onToggleHidden, collapsedSet, onToggleCollapse, isInstanceChild = false, parentInstancePath = "" }) {
			if (!node) return null;
			const nodePath = typeof node.instancePath === "string" ? node.instancePath : parentInstancePath;
			const key = `${ownerKind}:${ownerId}:${variantId || ""}:${nodePath}:${node.id}`;
			const isCollapsed = collapsedSet.has(key);
			const children = Array.isArray(node.children) ? node.children : [];
			const hasChildren = children.length > 0;
			const isInstance = node.type === "instance" || Boolean(node.componentId) || Boolean(node.sourceComponentId);
			const selPath = typeof selection?.instancePath === "string" ? selection.instancePath : "";
			const isSelected = Boolean(selection && selection.ownerKind === ownerKind && selection.ownerId === ownerId && (ownerKind !== "componentSet" || !variantId || selection.variantId === variantId) && selection.nodeId === node.id && selPath === nodePath);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: [
					"wf-tree-row",
					isSelected ? "is-selected" : "",
					isInstance || node.type === "slot" ? "is-component" : "",
					node.hidden ? "is-hidden" : ""
				].filter(Boolean).join(" "),
				style: { paddingLeft: 6 + depth * 12 },
				onClick: () => onSelectNode?.({
					ownerKind,
					ownerId,
					variantId: variantId || null,
					nodeId: node.id,
					instancePath: nodePath,
					isInstanceChild: isInstanceChild || Boolean(nodePath && !node.sourceComponentId),
					sourceComponentId: node.sourceComponentId || null
				}),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "wf-tree-toggle",
						onClick: (e) => {
							e.stopPropagation();
							if (hasChildren) onToggleCollapse(key);
						},
						"aria-label": hasChildren ? isCollapsed ? "Expand" : "Collapse" : void 0,
						children: hasChildren ? isCollapsed ? "▸" : "▾" : "·"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "wf-tree-label",
						children: [isInstance ? "◆ " : node.type === "slot" ? "◇ " : "", node.name || node.text?.slice?.(0, 20) || node.id || node.type]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: `wf-tree-badge ${isInstance || node.type === "slot" ? "is-component" : ""}`,
						children: isInstance ? node.sourceComponentId || node.componentId || "inst" : node.type || "node"
					}),
					!isInstanceChild ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "wf-tree-eye",
						title: node.hidden ? "Show layer" : "Hide layer",
						onClick: (e) => {
							e.stopPropagation();
							onToggleHidden?.({
								ownerKind,
								ownerId,
								variantId: variantId || null,
								nodeId: node.id
							});
						},
						children: node.hidden ? "○" : "◉"
					}) : null
				]
			}), hasChildren && !isCollapsed ? children.map((child, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LayerTreeItem, {
				node: child,
				depth: depth + 1,
				selection,
				ownerKind,
				ownerId,
				variantId,
				onSelectNode,
				onToggleHidden,
				collapsedSet,
				onToggleCollapse,
				isInstanceChild: isInstanceChild || isInstance,
				parentInstancePath: nodePath
			}, `${child?.id || idx}-${child?.instancePath || nodePath}`)) : null] });
		}
		function summarizeComponentAxes(componentSet) {
			const axes = componentSet?.axes || componentSet?.variantAxes || componentSet?.properties;
			if (axes && typeof axes === "object" && !Array.isArray(axes)) return Object.entries(axes).map(([k, vals]) => `${k}: ${Array.isArray(vals) ? vals.length : 1}`);
			const map = /* @__PURE__ */ new Map();
			for (const v of componentSet?.variants || []) for (const [k, val] of Object.entries(v?.props || {})) {
				if (!map.has(k)) map.set(k, /* @__PURE__ */ new Set());
				map.get(k).add(String(val));
			}
			return Array.from(map.entries()).map(([k, set]) => `${k}: ${set.size}`);
		}
		function collectComponentSlots(componentSet) {
			return collectSlots(componentSet).map((s) => typeof s === "string" ? s : s.name);
		}
		function LayersAssetsTokens({ project, activePage, theme, onThemeChange, selection, onSelectNode, onToggleHidden, onInsertInstance, onUpdateToken, onAddToken, onFocusNode }) {
			const [tab, setTab] = react.default.useState("layers");
			const [collapsedSet, setCollapsedSet] = react.default.useState(() => /* @__PURE__ */ new Set());
			const [addingToken, setAddingToken] = react.default.useState(false);
			const [newTokenName, setNewTokenName] = react.default.useState("");
			const [newTokenCategory, setNewTokenCategory] = react.default.useState("color");
			const [newTokenValue, setNewTokenValue] = react.default.useState("#2563eb");
			const toggleCollapse = (key) => {
				setCollapsedSet((prev) => {
					const next = new Set(prev);
					if (next.has(key)) next.delete(key);
					else next.add(key);
					return next;
				});
			};
			const screens = Array.isArray(project?.screens) ? project.screens : [];
			const componentSets = project?.components && typeof project.components === "object" && !Array.isArray(project.components) ? Object.values(project.components).filter((cs) => cs && typeof cs === "object") : [];
			const isComponentsPage = activePage === "components";
			const tokensList = react.default.useMemo(() => normalizeTokensList(project), [project]);
			const groupedTokens = react.default.useMemo(() => {
				const groups = {};
				for (const cat of TOKEN_CATEGORIES) groups[cat] = [];
				for (const tok of tokensList) {
					if (!groups[tok.category]) groups[tok.category] = [];
					groups[tok.category].push(tok);
				}
				return groups;
			}, [tokensList]);
			const handleAddTokenSubmit = (e) => {
				e.preventDefault();
				const rawName = newTokenName.trim();
				if (!rawName) return;
				const safeName = rawName.includes(".") ? rawName : `${newTokenCategory}.${typeof sanitizeId === "function" ? sanitizeId(rawName) : rawName.replace(/\s+/g, "-")}`;
				onAddToken?.({
					name: safeName,
					category: newTokenCategory,
					value: newTokenValue.trim() || (newTokenCategory === "color" ? "#2563eb" : "8px"),
					theme
				});
				setNewTokenName("");
				setAddingToken(false);
			};
			const resolveForTree = (root) => {
				if (!root) return null;
				try {
					if (typeof resolveTree === "function") return resolveTree(root, project, { theme }) || root;
				} catch {}
				return root;
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("aside", {
				className: "wf-panel wf-panel-left",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "wf-panel-tabs",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `wf-panel-tab ${tab === "layers" ? "is-active" : ""}`,
							onClick: () => setTab("layers"),
							children: "Layers"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `wf-panel-tab ${tab === "assets" ? "is-active" : ""}`,
							onClick: () => setTab("assets"),
							children: "Assets"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: `wf-panel-tab ${tab === "tokens" ? "is-active" : ""}`,
							onClick: () => setTab("tokens"),
							children: "Tokens"
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "wf-panel-scroll",
					children: [
						tab === "layers" ? isComponentsPage ? componentSets.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-panel-empty",
							children: "No components yet."
						}) : componentSets.map((cs) => {
							const variants = Array.isArray(cs.variants) && cs.variants.length > 0 ? cs.variants : cs.root ? [{
								id: "default",
								root: cs.root
							}] : [];
							const key = `cs:${cs.id}`;
							const collapsed = collapsedSet.has(key);
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: { marginBottom: 6 },
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: `wf-tree-row is-component ${selection?.ownerKind === "componentSet" && selection?.ownerId === cs.id ? "is-selected" : ""}`,
									onClick: () => {
										const first = variants[0];
										onSelectNode?.({
											ownerKind: "componentSet",
											ownerId: cs.id,
											variantId: first?.id || null,
											nodeId: first?.root?.id || cs.id,
											instancePath: ""
										});
										onFocusNode?.(cs.id);
									},
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "wf-tree-toggle",
											onClick: (e) => {
												e.stopPropagation();
												toggleCollapse(key);
											},
											children: collapsed ? "▸" : "▾"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "wf-tree-label",
											children: ["◆ ", cs.name || cs.id]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "wf-tree-badge is-component",
											children: [variants.length, "v"]
										})
									]
								}), !collapsed ? variants.map((v, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "wf-tree-row is-component",
									style: {
										paddingLeft: 20,
										opacity: .85
									},
									onClick: () => onSelectNode?.({
										ownerKind: "componentSet",
										ownerId: cs.id,
										variantId: v.id || `variant-${idx}`,
										nodeId: v.root?.id || v.id,
										instancePath: ""
									}),
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-tree-label",
										children: v.label || v.name || v.id || `variant-${idx + 1}`
									})
								}), v.root ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LayerTreeItem, {
									node: resolveForTree(v.root),
									depth: 2,
									selection,
									ownerKind: "componentSet",
									ownerId: cs.id,
									variantId: v.id || `variant-${idx}`,
									onSelectNode,
									onToggleHidden,
									collapsedSet,
									onToggleCollapse: toggleCollapse
								}) : null] }, v.id || idx)) : null]
							}, cs.id);
						}) : screens.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-panel-empty",
							children: "No screens yet."
						}) : screens.map((screen) => {
							const key = `scr:${screen.id}`;
							const collapsed = collapsedSet.has(key);
							const root = resolveForTree(screen.root || screen.tree);
							const isActive = selection?.ownerKind === "screen" && selection?.ownerId === screen.id;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: { marginBottom: 6 },
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: `wf-tree-row ${isActive ? "is-selected" : ""}`,
									onClick: () => {
										onSelectNode?.({
											ownerKind: "screen",
											ownerId: screen.id,
											variantId: null,
											nodeId: root?.id || screen.id,
											instancePath: ""
										});
										onFocusNode?.(screen.id);
									},
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "wf-tree-toggle",
											onClick: (e) => {
												e.stopPropagation();
												toggleCollapse(key);
											},
											children: collapsed ? "▸" : "▾"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "wf-tree-label",
											style: { fontWeight: 600 },
											children: screen.name || screen.id
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "wf-tree-badge",
											children: screen.device || "screen"
										})
									]
								}), !collapsed && root ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LayerTreeItem, {
									node: root,
									depth: 1,
									selection,
									ownerKind: "screen",
									ownerId: screen.id,
									onSelectNode,
									onToggleHidden,
									collapsedSet,
									onToggleCollapse: toggleCollapse
								}) : null]
							}, screen.id);
						}) : null,
						tab === "assets" ? componentSets.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-panel-empty",
							children: "No ComponentSets in this project yet."
						}) : componentSets.map((cs) => {
							const axes = summarizeComponentAxes(cs);
							const slots = collectComponentSlots(cs);
							const variantCount = Array.isArray(cs.variants) ? cs.variants.length : 1;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "wf-asset-card",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-asset-head",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "wf-asset-name",
										children: ["◆ ", cs.name || cs.id]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-btn wf-btn-sm wf-btn-primary",
										onClick: () => onInsertInstance?.(cs),
										disabled: screens.length === 0 && isComponentsPage,
										children: "Insert"
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-asset-meta",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "wf-chip wf-chip-component",
											children: [
												variantCount,
												" variant",
												variantCount === 1 ? "" : "s"
											]
										}),
										axes.map((a) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "wf-chip",
											children: a
										}, a)),
										slots.map((s) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "wf-chip wf-chip-component",
											children: ["slot:", s]
										}, s))
									]
								})]
							}, cs.id);
						}) : null,
						tab === "tokens" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "wf-token-header",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-segmented",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: `wf-segmented-btn ${theme === "default" ? "is-active" : ""}`,
										onClick: () => onThemeChange?.("default"),
										children: "default"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: `wf-segmented-btn ${theme === "dark" ? "is-active" : ""}`,
										onClick: () => onThemeChange?.("dark"),
										children: "dark"
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "wf-btn wf-btn-sm",
									onClick: () => setAddingToken((v) => !v),
									children: "+ Token"
								})]
							}),
							addingToken ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
								className: "wf-token-add-form",
								onSubmit: handleAddTokenSubmit,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "wf-field-row",
										style: { marginBottom: 0 },
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
											className: "wf-select",
											value: newTokenCategory,
											onChange: (e) => setNewTokenCategory(e.target.value),
											children: TOKEN_CATEGORIES.map((cat) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: cat,
												children: cat
											}, cat))
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											className: "wf-input",
											placeholder: "name (e.g. primary)",
											value: newTokenName,
											onChange: (e) => setNewTokenName(e.target.value),
											required: true
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "wf-token-field",
										children: [newTokenCategory === "color" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "color",
											className: "wf-token-swatch",
											value: toInputHex(newTokenValue),
											onChange: (e) => setNewTokenValue(e.target.value)
										}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											className: "wf-input",
											placeholder: "value",
											value: newTokenValue,
											onChange: (e) => setNewTokenValue(e.target.value)
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										style: {
											display: "flex",
											justifyContent: "flex-end",
											gap: 4
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "wf-btn wf-btn-sm",
											onClick: () => setAddingToken(false),
											children: "Cancel"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "submit",
											className: "wf-btn wf-btn-sm wf-btn-primary",
											children: "Add"
										})]
									})
								]
							}) : null,
							TOKEN_CATEGORIES.map((cat) => {
								const items = groupedTokens[cat] || [];
								if (items.length === 0) return null;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-token-group",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "wf-token-group-title",
										children: cat
									}), items.map((tok) => {
										const val = theme === "dark" ? tok.darkValue : tok.defaultValue;
										const showColorPicker = cat === "color" || isHexColor(val);
										return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "wf-token-row",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
													className: "wf-token-name",
													title: `$${tok.name}`,
													children: ["$", tok.name]
												}),
												showColorPicker ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													type: "color",
													className: "wf-token-swatch",
													value: toInputHex(val),
													onChange: (e) => onUpdateToken?.(tok.name, e.target.value, theme)
												}) : null,
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
													className: "wf-input wf-token-input",
													value: val,
													onChange: (e) => onUpdateToken?.(tok.name, e.target.value, theme)
												})
											]
										}, tok.name);
									})]
								}, cat);
							}),
							tokensList.length === 0 && !addingToken ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "wf-panel-empty",
								children: "No design tokens defined yet."
							}) : null
						] }) : null
					]
				})]
			});
		}
		//#endregion
		//#region src/client/nodes.jsx
		/**
		* Custom React Flow node components for Artboards (screens) and ComponentSets.
		*/
		function getScreenDimensions(screen) {
			const presetKey = screen?.device || screen?.preset || "mobile";
			const preset = DEVICE_PRESETS?.[presetKey] || {
				width: 390,
				height: 844
			};
			return {
				width: Number(screen?.width || preset.width) || 390,
				height: Number(screen?.height || preset.height) || 844
			};
		}
		function SkeletonArtboard({ width, height, screenName }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "wf-skeleton-wrap",
				style: {
					width,
					height
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-skeleton-badge",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", { children: [
							"Generating ",
							screenName || "screen",
							"…"
						] })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-skeleton-bar",
						style: {
							height: 42,
							width: "100%"
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-skeleton-bar",
						style: {
							height: 120,
							width: "100%"
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							gap: 10
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-skeleton-bar",
							style: {
								height: 76,
								flex: 1
							}
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-skeleton-bar",
							style: {
								height: 76,
								flex: 1
							}
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-skeleton-bar",
						style: {
							height: 18,
							width: "65%"
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-skeleton-bar",
						style: {
							height: 14,
							width: "92%"
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-skeleton-bar",
						style: {
							height: 14,
							width: "80%"
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-skeleton-bar",
						style: {
							height: 40,
							width: "48%",
							marginTop: 8
						}
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-skeleton-bar",
						style: {
							height: 84,
							width: "100%",
							marginTop: "auto"
						}
					})
				]
			});
		}
		const ArtboardNode = react.default.memo(function ArtboardNode({ data }) {
			const { screen, project, theme, selection, onSelectNode, onPreviewScreen } = data;
			if (!screen) return null;
			const { width, height } = getScreenDimensions(screen);
			const isSelected = Boolean(selection?.ownerKind === "screen" && selection?.ownerId === screen.id);
			const isGenerating = screen.status === "generating";
			const root = screen.root || screen.tree || null;
			const handleSelectScreen = (event) => {
				event.stopPropagation();
				onSelectNode?.({
					ownerKind: "screen",
					ownerId: screen.id,
					variantId: null,
					nodeId: root?.id || screen.id,
					instancePath: ""
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `wf-artboard ${isSelected ? "is-selected" : ""}`,
				style: { width },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(wr, {
						type: "target",
						position: Position.Left,
						className: "wf-handle",
						style: { top: 64 }
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "wf-artboard-header wf-drag-handle",
						onClick: handleSelectScreen,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-artboard-title",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "wf-artboard-name",
									children: screen.name || screen.id
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "wf-artboard-size",
									children: [
										width,
										"×",
										height
									]
								}),
								isGenerating ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "wf-chip wf-chip-accent",
									children: "generating"
								}) : null
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-toolbar-group",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "wf-btn wf-btn-sm nodrag",
								title: "Interactive Preview",
								onClick: (event) => {
									event.stopPropagation();
									onPreviewScreen?.(screen.id);
								},
								children: "Preview"
							})
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-artboard-body",
						style: {
							width,
							height,
							background: root?.style?.background || screen.background || "#ffffff"
						},
						onClick: handleSelectScreen,
						children: isGenerating ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SkeletonArtboard, {
							width,
							height,
							screenName: screen.name || screen.id
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SceneRenderer, {
							root,
							project,
							theme,
							selection,
							ownerKind: "screen",
							ownerId: screen.id,
							onSelectNode
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(wr, {
						type: "source",
						position: Position.Right,
						className: "wf-handle",
						style: { top: 64 }
					})
				]
			});
		});
		function getComponentVariants(componentSet) {
			if (!componentSet) return [];
			if (Array.isArray(componentSet.variants) && componentSet.variants.length > 0) return componentSet.variants;
			if (componentSet.root) return [{
				id: "default",
				props: {},
				root: componentSet.root
			}];
			return [];
		}
		function formatVariantLabel(variant, idx) {
			if (variant?.label) return variant.label;
			if (variant?.name) return variant.name;
			const props = variant?.props;
			if (props && typeof props === "object" && Object.keys(props).length > 0) return Object.entries(props).map(([k, v]) => `${k}=${v}`).join(" · ");
			return variant?.id || `variant-${idx + 1}`;
		}
		function collectSlotNames(componentSet) {
			return collectSlots(componentSet).map((s) => typeof s === "string" ? s : s.name);
		}
		function summarizeAxes(componentSet) {
			const axes = componentSet?.axes || componentSet?.variantAxes || componentSet?.properties;
			if (axes && typeof axes === "object" && !Array.isArray(axes)) return Object.entries(axes).map(([k, vals]) => {
				return `${k} (${Array.isArray(vals) ? vals.length : 1})`;
			});
			const map = /* @__PURE__ */ new Map();
			for (const v of getComponentVariants(componentSet)) if (v?.props && typeof v.props === "object") for (const [k, val] of Object.entries(v.props)) {
				if (!map.has(k)) map.set(k, /* @__PURE__ */ new Set());
				map.get(k).add(String(val));
			}
			return Array.from(map.entries()).map(([k, set]) => `${k} (${set.size})`);
		}
		const nodeTypes = {
			artboard: ArtboardNode,
			componentSet: react.default.memo(function ComponentSetNode({ data }) {
				const { componentSet, project, theme, selection, onSelectNode } = data;
				if (!componentSet) return null;
				const variants = getComponentVariants(componentSet);
				const axesSummary = summarizeAxes(componentSet);
				const slotNames = collectSlotNames(componentSet);
				const isSetSelected = Boolean(selection?.ownerKind === "componentSet" && selection?.ownerId === componentSet.id);
				const handleSelectSet = (event) => {
					event.stopPropagation();
					const firstVariant = variants[0];
					onSelectNode?.({
						ownerKind: "componentSet",
						ownerId: componentSet.id,
						variantId: firstVariant?.id || null,
						nodeId: firstVariant?.root?.id || componentSet.id,
						instancePath: ""
					});
				};
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: `wf-compset ${isSetSelected ? "is-selected" : ""}`,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "wf-compset-header wf-drag-handle",
						onClick: handleSelectSet,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-artboard-title",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "wf-chip wf-chip-component",
								children: "◆ ComponentSet"
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "wf-compset-name",
								children: componentSet.name || componentSet.id
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-asset-meta",
							children: [axesSummary.map((label) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "wf-chip",
								children: label
							}, label)), slotNames.map((slot) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "wf-chip wf-chip-component",
								children: ["slot: ", slot]
							}, slot))]
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-compset-body",
						children: variants.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: {
								color: "#9ca3af",
								fontSize: 12
							},
							children: "No variants defined"
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "wf-variant-grid",
							children: variants.map((variant, idx) => {
								const vId = variant.id || `variant-${idx}`;
								const isVarSelected = isSetSelected && selection?.variantId === vId;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: `wf-variant-cell ${isVarSelected ? "is-selected" : ""}`,
									onClick: (event) => {
										event.stopPropagation();
										onSelectNode?.({
											ownerKind: "componentSet",
											ownerId: componentSet.id,
											variantId: vId,
											nodeId: variant.root?.id || vId,
											instancePath: ""
										});
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-variant-label",
										children: formatVariantLabel(variant, idx)
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										style: {
											minWidth: 64,
											minHeight: 28
										},
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SceneRenderer, {
											root: variant.root,
											project,
											theme,
											selection,
											ownerKind: "componentSet",
											ownerId: componentSet.id,
											variantId: vId,
											onSelectNode
										})
									})]
								}, vId);
							})
						})
					})]
				});
			})
		};
		//#endregion
		//#region src/client/PreviewOverlay.jsx
		/**
		* Interactive sandboxed Preview overlay for vt-wireframe v2.
		* Uses sandbox="allow-scripts" strictly isolated from the host origin.
		*/
		function createNonce() {
			try {
				const bytes = /* @__PURE__ */ new Uint8Array(16);
				crypto.getRandomValues(bytes);
				return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
			} catch {
				return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
			}
		}
		function getDimensions(screen) {
			const presetKey = screen?.device || screen?.preset || "mobile";
			const preset = DEVICE_PRESETS?.[presetKey] || {
				width: 390,
				height: 844
			};
			return {
				width: Number(screen?.width || preset.width) || 390,
				height: Number(screen?.height || preset.height) || 844
			};
		}
		function PreviewOverlay({ project, initialScreenId, theme = "default", onClose }) {
			const screens = Array.isArray(project?.screens) ? project.screens : [];
			const [activeScreenId, setActiveScreenId] = react.default.useState(() => initialScreenId || screens[0]?.id || "");
			const [nonce, setNonce] = react.default.useState(() => createNonce());
			const [activeOverlays, setActiveOverlays] = react.default.useState([]);
			const [previewTheme, setPreviewTheme] = react.default.useState(theme);
			const iframeRef = react.default.useRef(null);
			react.default.useEffect(() => {
				setPreviewTheme(theme);
			}, [theme]);
			react.default.useEffect(() => {
				if (initialScreenId && screens.some((s) => s.id === initialScreenId)) {
					setActiveScreenId(initialScreenId);
					setActiveOverlays([]);
					setNonce(createNonce());
				}
			}, [initialScreenId]);
			const selectScreen = react.default.useCallback((screenId) => {
				if (!screens.some((s) => s.id === screenId)) return;
				setActiveScreenId(screenId);
				setActiveOverlays([]);
				setNonce(createNonce());
			}, [screens]);
			react.default.useEffect(() => {
				const onMessage = (event) => {
					if (event.source !== iframeRef.current?.contentWindow) return;
					const data = event.data;
					if (!data || typeof data !== "object") return;
					if (data.source !== "vt-wireframe-preview") return;
					if (data.nonce !== nonce) return;
					if (data.type === "overlay") {
						setActiveOverlays(Array.isArray(data.openOverlays) ? data.openOverlays.filter((id) => typeof id === "string") : []);
						return;
					}
					if (data.type === "state_change") {
						if (typeof data.theme === "string" && project?.tokens?.themes?.[data.theme]) setPreviewTheme(data.theme);
						if (Array.isArray(data.overlays)) setActiveOverlays(data.overlays.filter((id) => typeof id === "string"));
						return;
					}
					if (data.type !== "goto") return;
					const targetId = data.screenId;
					if (typeof targetId !== "string") return;
					if (!screens.some((s) => s.id === targetId)) return;
					selectScreen(targetId);
				};
				window.addEventListener("message", onMessage);
				return () => window.removeEventListener("message", onMessage);
			}, [
				nonce,
				screens,
				selectScreen,
				project?.tokens?.themes
			]);
			const activeScreen = screens.find((s) => s.id === activeScreenId) || screens[0] || null;
			const dims = getDimensions(activeScreen);
			const compiledHtml = react.default.useMemo(() => {
				if (!project || !activeScreen) return "";
				if (typeof compileScreenHtml === "function") try {
					return compileScreenHtml(project.tokens?.themes ? {
						...project,
						tokens: {
							...project.tokens,
							activeTheme: previewTheme
						}
					} : project, activeScreen.id, {
						previewBridge: true,
						nonce
					});
				} catch {
					return "";
				}
				return "";
			}, [
				project,
				activeScreen?.id,
				project?.updatedAt,
				project?.tokens,
				project?.screens,
				project?.components,
				nonce,
				previewTheme
			]);
			const fallbackUrl = react.default.useMemo(() => {
				if (compiledHtml || !project?.id || !activeScreen?.id) return "";
				return getPreviewUrl(project.id, {
					screenId: activeScreen.id,
					nonce
				});
			}, [
				compiledHtml,
				project?.id,
				activeScreen?.id,
				nonce
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "wf-preview-overlay",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "wf-preview-bar",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: {
								fontWeight: 700,
								fontSize: 12,
								marginRight: 4
							},
							children: "Preview"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: {
								display: "flex",
								flexWrap: "wrap",
								gap: 4,
								flex: "1 1 auto",
								minWidth: 0
							},
							children: screens.map((screen) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `wf-preview-pill ${screen.id === activeScreen?.id ? "is-active" : ""}`,
								onClick: () => selectScreen(screen.id),
								children: screen.name || screen.id
							}, screen.id))
						}),
						activeOverlays.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							style: {
								fontFamily: "var(--wf-mono)",
								fontSize: 11,
								color: "#93c5fd"
							},
							children: ["overlay: ", activeOverlays.join(", ")]
						}) : null,
						project?.tokens?.themes && Object.keys(project.tokens.themes).length > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
							"aria-label": "Preview theme",
							value: previewTheme,
							onChange: (e) => {
								setPreviewTheme(e.target.value);
								setNonce(createNonce());
							},
							style: {
								background: "#1f2937",
								color: "#f9fafb",
								border: "1px solid #374151",
								borderRadius: 4,
								fontSize: 11,
								padding: "3px 6px"
							},
							children: Object.keys(project.tokens.themes).map((t) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
								value: t,
								children: t
							}, t))
						}) : null,
						activeScreen ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							style: {
								fontFamily: "var(--wf-mono)",
								fontSize: 11,
								color: "#9ca3af"
							},
							children: [
								dims.width,
								"×",
								dims.height
							]
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "wf-btn wf-btn-sm",
							style: {
								background: "#374151",
								borderColor: "#4b5563",
								color: "#f9fafb"
							},
							onClick: onClose,
							children: "Back to Canvas"
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "wf-preview-stage",
					children: !activeScreen ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							color: "#9ca3af",
							fontSize: 13
						},
						children: "No screens available to preview."
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-preview-frame-shell",
						style: {
							width: dims.width,
							height: dims.height
						},
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("iframe", {
							ref: iframeRef,
							title: `Preview: ${activeScreen.name || activeScreen.id}`,
							className: "wf-preview-iframe",
							sandbox: "allow-scripts",
							srcDoc: compiledHtml || void 0,
							src: compiledHtml ? void 0 : fallbackUrl,
							style: {
								width: dims.width,
								height: dims.height
							}
						}, `${activeScreen.id}:${nonce}`)
					})
				})]
			});
		}
		//#endregion
		//#region src/client/WireframePane.jsx
		/**
		* Main Wireframe v2 workspace: Toolbar, collapsible Layers/Assets/Tokens & Inspector panels,
		* React Flow infinite canvas, SSE auto-camera, and sandboxed Preview overlay.
		*/
		function getComponentsMap(project) {
			if (!project?.components || typeof project.components !== "object" || Array.isArray(project.components)) return {};
			return project.components;
		}
		function getComponentsArray(project) {
			return Object.values(getComponentsMap(project)).filter((cs) => cs && typeof cs === "object");
		}
		function updateComponentInProject(prev, compId, updater) {
			const map = getComponentsMap(prev);
			const existing = map[compId];
			if (!existing || typeof existing !== "object") return prev;
			const nextComp = updater(existing);
			if (!nextComp || nextComp === existing) return prev;
			return {
				...prev,
				components: {
					...map,
					[compId]: nextComp
				}
			};
		}
		function collectGotoTargets(node, out = /* @__PURE__ */ new Set()) {
			if (!node || typeof node !== "object") return out;
			const target = node.goto || node.action?.goto || node.action?.target;
			if (typeof target === "string" && target) out.add(target);
			if (Array.isArray(node.children)) for (const child of node.children) collectGotoTargets(child, out);
			return out;
		}
		function buildCanvasElements({ project, activePage, theme, selection, onSelectNode, onPreviewScreen }) {
			const nodes = [];
			const edges = [];
			if (!project) return {
				nodes,
				edges
			};
			if (activePage === "components") {
				getComponentsArray(project).forEach((cs, idx) => {
					nodes.push({
						id: cs.id,
						type: "componentSet",
						position: {
							x: typeof cs.x === "number" ? cs.x : 80 + idx % 3 * 440,
							y: typeof cs.y === "number" ? cs.y : 80 + Math.floor(idx / 3) * 340
						},
						data: {
							componentSet: cs,
							project,
							theme,
							selection,
							onSelectNode
						}
					});
				});
				return {
					nodes,
					edges
				};
			}
			const screens = Array.isArray(project.screens) ? project.screens : [];
			const visibleScreens = activePage === "screens" ? screens : screens.filter((s) => !s.pageId || s.pageId === activePage);
			const screenIds = new Set(visibleScreens.map((s) => s.id));
			visibleScreens.forEach((screen, idx) => {
				nodes.push({
					id: screen.id,
					type: "artboard",
					position: {
						x: typeof screen.x === "number" ? screen.x : 80 + idx % 3 * 470,
						y: typeof screen.y === "number" ? screen.y : 80 + Math.floor(idx / 3) * 920
					},
					data: {
						screen,
						project,
						theme,
						selection,
						onSelectNode,
						onPreviewScreen
					}
				});
				const targets = collectGotoTargets(screen.root || screen.tree);
				for (const targetId of targets) {
					if (targetId === screen.id || !screenIds.has(targetId)) continue;
					edges.push({
						id: `goto:${screen.id}->${targetId}`,
						source: screen.id,
						target: targetId,
						animated: false,
						style: {
							stroke: "#2563eb",
							strokeWidth: 1.5,
							strokeDasharray: "4 3",
							opacity: .65
						}
					});
				}
			});
			return {
				nodes,
				edges
			};
		}
		function CanvasStage({ project, activePage, theme, selection, onSelectNode, onClearSelection, onPreviewScreen, onMoveItem, focusRequest, onFocusConsumed }) {
			const { fitView } = Pn();
			const [nodes, setNodes] = react.default.useState([]);
			const draggingIdsRef = react.default.useRef(/* @__PURE__ */ new Set());
			const { nodes: baseNodes, edges } = react.default.useMemo(() => buildCanvasElements({
				project,
				activePage,
				theme,
				selection,
				onSelectNode,
				onPreviewScreen
			}), [
				project,
				activePage,
				theme,
				selection,
				onSelectNode,
				onPreviewScreen
			]);
			react.default.useEffect(() => {
				setNodes((prev) => {
					const prevById = new Map(prev.map((n) => [n.id, n]));
					return baseNodes.map((n) => {
						const old = prevById.get(n.id);
						if (!old) return n;
						const isDragging = draggingIdsRef.current.has(n.id);
						return {
							...n,
							position: isDragging ? old.position : n.position,
							measured: old.measured,
							selected: old.selected,
							dragging: old.dragging
						};
					});
				});
			}, [baseNodes]);
			react.default.useEffect(() => {
				draggingIdsRef.current.clear();
			}, [activePage, project?.id]);
			react.default.useEffect(() => {
				if (!focusRequest?.nodeId) return;
				const timer = window.setTimeout(() => {
					try {
						fitView({
							nodes: [{ id: focusRequest.nodeId }],
							padding: .2,
							duration: 350
						});
					} catch {}
					onFocusConsumed?.();
				}, 60);
				return () => window.clearTimeout(timer);
			}, [
				focusRequest,
				fitView,
				onFocusConsumed
			]);
			const handleNodesChange = react.default.useCallback((changes) => {
				if (!changes) return;
				setNodes((prev) => {
					if (typeof changes.applyTo === "function") return changes.applyTo(prev);
					return prev;
				});
			}, []);
			const handleNodeDragStart = react.default.useCallback((_event, node) => {
				if (node?.id) draggingIdsRef.current.add(node.id);
			}, []);
			const handleNodeDragStop = react.default.useCallback((_event, node) => {
				if (!node?.id || !node?.position) return;
				draggingIdsRef.current.delete(node.id);
				const x = Math.round(node.position.x);
				const y = Math.round(node.position.y);
				setNodes((prev) => prev.map((n) => n.id === node.id ? {
					...n,
					position: {
						x,
						y
					},
					dragging: false
				} : n));
				onMoveItem?.(activePage === "components" ? "componentSet" : "screen", node.id, x, y);
			}, [activePage, onMoveItem]);
			if (nodes.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "wf-empty-canvas",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "wf-empty-title",
					children: activePage === "components" ? "No ComponentSets yet" : "No screens on this page"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: {
						margin: 0,
						fontSize: 12
					},
					children: "Create screens via the Wireframe API / skill or add elements once a screen is created."
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(ka, {
				nodes,
				edges,
				nodeTypes,
				onNodesChange: handleNodesChange,
				onNodeDragStart: handleNodeDragStart,
				onNodeDragStop: handleNodeDragStop,
				onPaneClick: onClearSelection,
				nodeDragThreshold: 4,
				minZoom: .12,
				maxZoom: 2.5,
				fitView: true,
				fitViewOptions: { padding: .16 },
				proOptions: { hideAttribution: true },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ro, {
						variant: Qa.Dots,
						gap: 20,
						size: 1,
						color: "#d4d8df"
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(vo, { showInteractive: false }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Lo, {
						pannable: true,
						zoomable: true,
						nodeColor: (n) => n.type === "componentSet" ? "#7c3aed" : "#94a3b8"
					})
				]
			});
		}
		function triggerDownload(url) {
			const link = document.createElement("a");
			link.href = url;
			link.setAttribute("download", "");
			link.style.display = "none";
			document.body.appendChild(link);
			link.click();
			window.setTimeout(() => link.remove(), 250);
		}
		function WireframePane() {
			const rootRef = react.default.useRef(null);
			const saveTimerRef = react.default.useRef(null);
			const pendingProjectRef = react.default.useRef(null);
			const savingInFlightRef = react.default.useRef(null);
			const lastSavedUpdatedAtRef = react.default.useRef(null);
			const loadSeqRef = react.default.useRef(0);
			const projectRef = react.default.useRef(null);
			const autoCollapsedRef = react.default.useRef(false);
			const [projects, setProjects] = react.default.useState([]);
			const [project, setProject] = react.default.useState(null);
			projectRef.current = project;
			const [loading, setLoading] = react.default.useState(true);
			const [saveState, setSaveState] = react.default.useState("idle");
			const [error, setError] = react.default.useState("");
			const [activePage, setActivePage] = react.default.useState("screens");
			const [mode, setMode] = react.default.useState("canvas");
			const [previewScreenId, setPreviewScreenId] = react.default.useState("");
			const [theme, setTheme] = react.default.useState("default");
			const [selection, setSelection] = react.default.useState(null);
			const [focusRequest, setFocusRequest] = react.default.useState(null);
			const customPages = react.default.useMemo(() => {
				if (!Array.isArray(project?.pages)) return [];
				return project.pages.filter((p) => p && typeof p === "object" && p.id !== "screens" && p.id !== "components");
			}, [project?.pages]);
			const [leftOpen, setLeftOpen] = react.default.useState(true);
			const [rightOpen, setRightOpen] = react.default.useState(true);
			const [exportOpen, setExportOpen] = react.default.useState(false);
			const [newProjectOpen, setNewProjectOpen] = react.default.useState(false);
			const [newProjectName, setNewProjectName] = react.default.useState("");
			const [deleteConfirmOpen, setDeleteConfirmOpen] = react.default.useState(false);
			const [newPageOpen, setNewPageOpen] = react.default.useState(false);
			const [newPageName, setNewPageName] = react.default.useState("");
			react.default.useEffect(() => {
				const el = rootRef.current;
				if (!el || typeof ResizeObserver === "undefined") return;
				const check = (width) => {
					if (width > 0 && width < 720 && !autoCollapsedRef.current) {
						autoCollapsedRef.current = true;
						setLeftOpen(false);
						setRightOpen(false);
					} else if (width >= 960 && autoCollapsedRef.current) {
						autoCollapsedRef.current = false;
						setLeftOpen(true);
						setRightOpen(true);
					}
				};
				check(el.getBoundingClientRect().width);
				const ro = new ResizeObserver((entries) => {
					for (const entry of entries) check(entry.contentRect.width);
				});
				ro.observe(el);
				return () => ro.disconnect();
			}, []);
			const refreshProjectsList = react.default.useCallback(async () => {
				const list = await listProjects();
				setProjects(list);
				return list;
			}, []);
			const cancelPendingSave = react.default.useCallback(() => {
				if (saveTimerRef.current) {
					window.clearTimeout(saveTimerRef.current);
					saveTimerRef.current = null;
				}
				pendingProjectRef.current = null;
			}, []);
			const loadProjectById = react.default.useCallback(async (id, { isSseRefresh = false } = {}) => {
				const seq = ++loadSeqRef.current;
				if (!isSseRefresh) cancelPendingSave();
				if (!id) {
					projectRef.current = null;
					lastSavedUpdatedAtRef.current = null;
					setProject(null);
					setSaveState("idle");
					return null;
				}
				const loaded = await getProject(id);
				if (seq !== loadSeqRef.current) return null;
				if (isSseRefresh && (pendingProjectRef.current || saveTimerRef.current || savingInFlightRef.current?.id === id)) return null;
				lastSavedUpdatedAtRef.current = loaded?.updatedAt || null;
				projectRef.current = loaded;
				setProject(loaded);
				setSaveState("idle");
				if (loaded?.tokens?.activeTheme) setTheme(loaded.tokens.activeTheme);
				return loaded;
			}, [cancelPendingSave]);
			react.default.useEffect(() => {
				let alive = true;
				(async () => {
					try {
						setLoading(true);
						setError("");
						const list = await refreshProjectsList();
						if (!alive) return;
						if (list.length > 0) await loadProjectById(list[0].id);
					} catch (err) {
						if (alive) setError(err?.message || "Failed to load wireframe projects");
					} finally {
						if (alive) setLoading(false);
					}
				})();
				return () => {
					alive = false;
				};
			}, [refreshProjectsList, loadProjectById]);
			const scheduleSave = react.default.useCallback((nextProject) => {
				pendingProjectRef.current = nextProject;
				setSaveState("saving");
				if (saveTimerRef.current) window.clearTimeout(saveTimerRef.current);
				saveTimerRef.current = window.setTimeout(async () => {
					saveTimerRef.current = null;
					const target = pendingProjectRef.current;
					if (!target?.id) return;
					savingInFlightRef.current = target;
					try {
						const saved = await saveProject(target);
						if (saved?.updatedAt && projectRef.current?.id === target.id) lastSavedUpdatedAtRef.current = saved.updatedAt;
						if (pendingProjectRef.current === target) {
							pendingProjectRef.current = null;
							setSaveState("saved");
							setError("");
						}
					} catch (err) {
						if (pendingProjectRef.current === target) {
							setSaveState("error");
							setError(err?.message || "Failed to save project");
						}
					} finally {
						if (savingInFlightRef.current === target) savingInFlightRef.current = null;
					}
				}, 400);
			}, []);
			react.default.useEffect(() => {
				return () => {
					cancelPendingSave();
				};
			}, [cancelPendingSave]);
			const mutateProject = react.default.useCallback((updater) => {
				const prev = projectRef.current;
				if (!prev) return;
				const next = updater(prev);
				if (!next || next === prev) return;
				const stamped = {
					...next,
					updatedAt: (/* @__PURE__ */ new Date()).toISOString()
				};
				projectRef.current = stamped;
				setProject(stamped);
				scheduleSave(stamped);
			}, [scheduleSave]);
			const activeProjectIdRef = react.default.useRef(project?.id);
			activeProjectIdRef.current = project?.id;
			react.default.useEffect(() => {
				return subscribeEvents(async (event) => {
					if (!event?.type) return;
					if (event.type === "project_deleted") {
						try {
							const list = await refreshProjectsList();
							if (event.projectId === activeProjectIdRef.current) {
								if (list.length > 0) await loadProjectById(list[0].id);
								else {
									cancelPendingSave();
									projectRef.current = null;
									setProject(null);
									setSaveState("idle");
								}
								setSelection(null);
							}
						} catch {}
						return;
					}
					if ([
						"project_updated",
						"screen_generating",
						"screen_ready"
					].includes(event.type)) try {
						await refreshProjectsList();
						if (!event.projectId) return;
						if (!(!activeProjectIdRef.current || event.projectId === activeProjectIdRef.current)) return;
						if (event.type === "project_updated" && event.updatedAt && event.updatedAt === lastSavedUpdatedAtRef.current) return;
						if (pendingProjectRef.current || saveTimerRef.current || savingInFlightRef.current?.id === event.projectId) return;
						if (await loadProjectById(event.projectId, { isSseRefresh: true }) && event.focus && event.screenId) {
							setActivePage("screens");
							setMode("canvas");
							setFocusRequest({
								nodeId: event.screenId,
								nonce: Date.now()
							});
						}
					} catch {}
				});
			}, [
				refreshProjectsList,
				loadProjectById,
				cancelPendingSave
			]);
			const handleSelectNode = react.default.useCallback((sel) => {
				setSelection(sel);
			}, []);
			const handleFocusNode = react.default.useCallback((nodeId) => {
				if (!nodeId) return;
				setFocusRequest({
					nodeId,
					nonce: Date.now()
				});
			}, []);
			const handleFocusConsumed = react.default.useCallback(() => {
				setFocusRequest(null);
			}, []);
			const handleMoveItem = react.default.useCallback((kind, id, x, y) => {
				mutateProject((prev) => {
					if (kind === "componentSet") return updateComponentInProject(prev, id, (cs) => ({
						...cs,
						x,
						y
					}));
					const screens = (prev.screens || []).map((s) => s.id === id ? {
						...s,
						x,
						y
					} : s);
					return {
						...prev,
						screens
					};
				});
			}, [mutateProject]);
			const handleUpdateScreen = react.default.useCallback((screenId, updater) => {
				mutateProject((prev) => ({
					...prev,
					screens: (prev.screens || []).map((s) => s.id === screenId ? updater(s) : s)
				}));
			}, [mutateProject]);
			const handleDeleteScreen = react.default.useCallback((screenId) => {
				mutateProject((prev) => ({
					...prev,
					screens: (prev.screens || []).filter((s) => s.id !== screenId)
				}));
				setSelection(null);
			}, [mutateProject]);
			const handleUpdateNode = react.default.useCallback((sel, nodeId, updater) => {
				if (!sel || !nodeId) return;
				mutateProject((prev) => {
					if (sel.ownerKind === "componentSet") return updateComponentInProject(prev, sel.ownerId, (cs) => {
						if (Array.isArray(cs.variants) && cs.variants.length > 0) return {
							...cs,
							variants: cs.variants.map((v) => {
								if (v.id !== sel.variantId) return v;
								const nextRoot = typeof updateNodeById === "function" ? updateNodeById(v.root, nodeId, updater) : v.root;
								return {
									...v,
									root: nextRoot
								};
							})
						};
						if (cs.root) return {
							...cs,
							root: updateNodeById(cs.root, nodeId, updater)
						};
						return cs;
					});
					return {
						...prev,
						screens: (prev.screens || []).map((s) => {
							if (s.id !== sel.ownerId) return s;
							const rootKey = s.root ? "root" : "tree";
							const nextRoot = updateNodeById(s[rootKey], nodeId, updater);
							return {
								...s,
								[rootKey]: nextRoot
							};
						})
					};
				});
			}, [mutateProject]);
			const handleToggleHidden = react.default.useCallback((sel) => {
				handleUpdateNode(sel, sel.nodeId, (n) => ({
					...n,
					hidden: !n.hidden
				}));
			}, [handleUpdateNode]);
			const handleAddChild = react.default.useCallback((sel, parentId, child) => {
				if (!sel || !parentId || !child) return;
				mutateProject((prev) => {
					if (sel.ownerKind === "componentSet") return updateComponentInProject(prev, sel.ownerId, (cs) => {
						if (Array.isArray(cs.variants) && cs.variants.length > 0) return {
							...cs,
							variants: cs.variants.map((v) => v.id === sel.variantId ? {
								...v,
								root: appendChildById(v.root, parentId, child)
							} : v)
						};
						return cs.root ? {
							...cs,
							root: appendChildById(cs.root, parentId, child)
						} : cs;
					});
					return {
						...prev,
						screens: (prev.screens || []).map((s) => {
							if (s.id !== sel.ownerId) return s;
							const rootKey = s.root ? "root" : "tree";
							return {
								...s,
								[rootKey]: appendChildById(s[rootKey], parentId, child)
							};
						})
					};
				});
				setSelection({
					...sel,
					nodeId: child.id,
					instancePath: "",
					isInstanceChild: false
				});
			}, [mutateProject]);
			const handleDeleteNode = react.default.useCallback((sel, nodeId) => {
				if (!sel || !nodeId) return;
				mutateProject((prev) => {
					if (sel.ownerKind === "componentSet") return updateComponentInProject(prev, sel.ownerId, (cs) => {
						if (Array.isArray(cs.variants) && cs.variants.length > 0) return {
							...cs,
							variants: cs.variants.map((v) => v.id === sel.variantId ? {
								...v,
								root: removeNodeById(v.root, nodeId)
							} : v)
						};
						return cs.root ? {
							...cs,
							root: removeNodeById(cs.root, nodeId)
						} : cs;
					});
					return {
						...prev,
						screens: (prev.screens || []).map((s) => {
							if (s.id !== sel.ownerId) return s;
							const rootKey = s.root ? "root" : "tree";
							return {
								...s,
								[rootKey]: removeNodeById(s[rootKey], nodeId)
							};
						})
					};
				});
				setSelection(null);
			}, [mutateProject]);
			const handleInsertInstance = react.default.useCallback((componentSet) => {
				if (!project || !componentSet) return;
				const firstVariant = componentSet.variants?.[0];
				const instanceNode = {
					id: `inst-${Math.random().toString(36).slice(2, 7)}`,
					type: "instance",
					name: componentSet.name || componentSet.id,
					componentId: componentSet.id,
					variant: { ...firstVariant?.props || {} },
					overrides: {},
					slotChildren: {}
				};
				const targetScreen = (selection?.ownerKind === "screen" ? (project.screens || []).find((s) => s.id === selection.ownerId) : null) || (project.screens || [])[0];
				if (!targetScreen) {
					setError("Create a screen first before inserting component instances.");
					return;
				}
				const root = targetScreen.root || targetScreen.tree;
				let parentId = root?.id;
				if (selection?.ownerKind === "screen" && selection.ownerId === targetScreen.id && !selection.isInstanceChild) try {
					const found = findNodeById(root, selection.nodeId);
					if (found && [
						"frame",
						"stack",
						"slot"
					].includes(found.type || "frame")) parentId = found.id;
				} catch {}
				if (!parentId) return;
				setActivePage("screens");
				handleAddChild({
					ownerKind: "screen",
					ownerId: targetScreen.id,
					variantId: null,
					nodeId: parentId
				}, parentId, instanceNode);
			}, [
				project,
				selection,
				handleAddChild
			]);
			const handleUpdateToken = react.default.useCallback((name, value, targetTheme) => {
				mutateProject((prev) => {
					const tokens = prev.tokens && typeof prev.tokens === "object" ? prev.tokens : {};
					const themes = tokens.themes && typeof tokens.themes === "object" ? { ...tokens.themes } : {
						default: {},
						dark: {}
					};
					const themeKey = targetTheme || tokens.activeTheme || "default";
					themes[themeKey] = {
						...themes[themeKey] || {},
						[name]: value
					};
					return {
						...prev,
						tokens: {
							...tokens,
							activeTheme: tokens.activeTheme || themeKey,
							themes
						}
					};
				});
			}, [mutateProject]);
			const handleAddToken = react.default.useCallback(({ name, value, theme: targetTheme }) => {
				mutateProject((prev) => {
					const tokens = prev.tokens && typeof prev.tokens === "object" ? prev.tokens : {};
					const themes = tokens.themes && typeof tokens.themes === "object" ? { ...tokens.themes } : {
						default: {},
						dark: {}
					};
					const nextDefault = {
						...themes.default || {},
						[name]: value
					};
					const nextDark = { ...themes.dark || {} };
					if (!(name in nextDark) || targetTheme === "dark") nextDark[name] = value;
					return {
						...prev,
						tokens: {
							...tokens,
							activeTheme: tokens.activeTheme || "default",
							themes: {
								...themes,
								default: nextDefault,
								dark: nextDark
							}
						}
					};
				});
			}, [mutateProject]);
			const handleThemeChange = react.default.useCallback((nextTheme) => {
				setTheme(nextTheme);
				mutateProject((prev) => {
					const tokens = prev.tokens && typeof prev.tokens === "object" ? prev.tokens : { themes: {
						default: {},
						dark: {}
					} };
					return {
						...prev,
						tokens: {
							...tokens,
							activeTheme: nextTheme
						}
					};
				});
			}, [mutateProject]);
			const handleAutoArrange = async () => {
				const current = projectRef.current;
				if (!current) return;
				try {
					setError("");
					cancelPendingSave();
					const arranged = await autoArrangeProjectApi(current.id);
					projectRef.current = arranged;
					setProject(arranged);
					setSaveState("idle");
				} catch {
					mutateProject((prev) => typeof autoArrangeProject === "function" ? autoArrangeProject(prev) : prev);
				}
			};
			const handleCreateProject = async (e) => {
				e.preventDefault();
				const name = newProjectName.trim();
				if (!name) return;
				try {
					setError("");
					cancelPendingSave();
					const created = await createProject({ name });
					await refreshProjectsList();
					projectRef.current = created;
					setProject(created);
					setSaveState("idle");
					setSelection(null);
					setActivePage("screens");
					setMode("canvas");
					setNewProjectName("");
					setNewProjectOpen(false);
				} catch (err) {
					setError(err?.message || "Failed to create project");
				}
			};
			const handleDeleteProject = async () => {
				const currentId = projectRef.current?.id;
				if (!currentId) return;
				try {
					setError("");
					cancelPendingSave();
					await deleteProject(currentId);
					const list = await refreshProjectsList();
					setDeleteConfirmOpen(false);
					setSelection(null);
					if (list.length > 0) await loadProjectById(list[0].id);
					else {
						projectRef.current = null;
						setProject(null);
						setSaveState("idle");
					}
				} catch (err) {
					setError(err?.message || "Failed to delete project");
				}
			};
			const handleAddPage = (e) => {
				e.preventDefault();
				const name = newPageName.trim();
				if (!name) return;
				const currentPages = Array.isArray(projectRef.current?.pages) ? projectRef.current.pages : [];
				const existingIds = /* @__PURE__ */ new Set([
					"screens",
					"components",
					...currentPages.map((p) => p?.id).filter(Boolean)
				]);
				const baseId = typeof sanitizeId === "function" ? sanitizeId(name, "page") : name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "page";
				let id = baseId;
				let suffix = 2;
				while (existingIds.has(id)) {
					const tail = `-${suffix}`;
					id = `${baseId.slice(0, 64 - tail.length)}${tail}`;
					suffix += 1;
				}
				const page = {
					id,
					name,
					mode: "wireframe"
				};
				mutateProject((prev) => ({
					...prev,
					pages: [...Array.isArray(prev.pages) ? prev.pages : [], page]
				}));
				setActivePage(page.id);
				setNewPageName("");
				setNewPageOpen(false);
			};
			const openPreview = react.default.useCallback((screenId) => {
				setPreviewScreenId(screenId || project?.screens?.[0]?.id || "");
				setMode("preview");
			}, [project?.screens]);
			const activeScreenIdForExport = selection?.ownerKind === "screen" ? selection.ownerId : project?.screens?.[0]?.id;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: rootRef,
				className: "wf-root",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: "wf-toolbar",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "wf-toolbar-group",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: `wf-btn wf-btn-icon ${leftOpen ? "wf-btn-active" : ""}`,
										title: "Toggle Layers / Assets / Tokens",
										onClick: () => setLeftOpen((v) => !v),
										children: "◧"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
										className: "wf-select wf-project-select",
										value: project?.id || "",
										onChange: (e) => {
											const id = e.target.value;
											if (id === "__new__") {
												setNewProjectOpen(true);
												return;
											}
											setSelection(null);
											setMode("canvas");
											loadProjectById(id).catch((err) => setError(err?.message || "Failed to load project"));
										},
										children: [
											projects.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: "",
												children: "No projects"
											}) : null,
											projects.map((p) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: p.id,
												children: p.name || p.id
											}, p.id)),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
												value: "__new__",
												children: "+ New Project…"
											})
										]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-btn wf-btn-icon",
										title: "New Project",
										onClick: () => setNewProjectOpen(true),
										children: "+"
									}),
									project ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-btn wf-btn-icon wf-btn-danger",
										title: "Delete Project",
										onClick: () => setDeleteConfirmOpen(true),
										children: "×"
									}) : null
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "wf-toolbar-divider" }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "wf-segmented",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: `wf-segmented-btn ${activePage === "screens" ? "is-active" : ""}`,
										onClick: () => {
											setActivePage("screens");
											setMode("canvas");
										},
										children: "Screens"
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: `wf-segmented-btn ${activePage === "components" ? "is-active" : ""}`,
										onClick: () => {
											setActivePage("components");
											setMode("canvas");
										},
										children: "Components"
									}),
									customPages.map((pg) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: `wf-segmented-btn ${activePage === pg.id ? "is-active" : ""}`,
										onClick: () => {
											setActivePage(pg.id);
											setMode("canvas");
										},
										children: pg.name
									}, pg.id)),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-segmented-btn",
										title: "Add Page",
										onClick: () => setNewPageOpen(true),
										children: "+ Page"
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: "wf-toolbar-spacer" }),
							saveState !== "idle" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: `wf-save-badge ${saveState === "saving" ? "is-saving" : saveState === "error" ? "is-error" : ""}`,
								children: saveState === "saving" ? "Saving…" : saveState === "error" ? "Save failed" : "Saved"
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "wf-segmented",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: `wf-segmented-btn ${mode === "canvas" ? "is-active" : ""}`,
									onClick: () => setMode("canvas"),
									children: "Canvas"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: `wf-segmented-btn ${mode === "preview" ? "is-active" : ""}`,
									disabled: !project?.screens?.length,
									onClick: () => openPreview(activeScreenIdForExport),
									children: "Preview"
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "wf-btn",
								disabled: !project,
								onClick: handleAutoArrange,
								children: "Auto-Arrange"
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "wf-dropdown-wrap",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "wf-btn wf-btn-primary",
									disabled: !project,
									onClick: () => setExportOpen((v) => !v),
									children: "Export HTML ▾"
								}), exportOpen && project ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-dropdown-menu",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "wf-dropdown-item",
										disabled: !activeScreenIdForExport,
										onClick: () => {
											triggerDownload(getExportUrl(project.id, {
												screenId: activeScreenIdForExport,
												download: true
											}));
											setExportOpen(false);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Active Screen" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "wf-dropdown-hint",
											children: ".html"
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										className: "wf-dropdown-item",
										onClick: () => {
											triggerDownload(getExportUrl(project.id, { download: true }));
											setExportOpen(false);
										},
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: "Whole Project" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "wf-dropdown-hint",
											children: "offline .html"
										})]
									})]
								}) : null]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: `wf-btn wf-btn-icon ${rightOpen ? "wf-btn-active" : ""}`,
								title: "Toggle Inspector",
								onClick: () => setRightOpen((v) => !v),
								children: "◨"
							})
						]
					}),
					error ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "wf-banner",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: error }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "wf-btn wf-btn-sm",
							onClick: () => setError(""),
							children: "Dismiss"
						})]
					}) : null,
					mode === "preview" && project ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PreviewOverlay, {
						project,
						initialScreenId: previewScreenId || activeScreenIdForExport,
						theme,
						onClose: () => setMode("canvas")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "wf-workspace",
						onClick: () => exportOpen && setExportOpen(false),
						children: [
							leftOpen && project ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(LayersAssetsTokens, {
								project,
								activePage,
								theme,
								onThemeChange: handleThemeChange,
								selection,
								onSelectNode: handleSelectNode,
								onToggleHidden: handleToggleHidden,
								onInsertInstance: handleInsertInstance,
								onUpdateToken: handleUpdateToken,
								onAddToken: handleAddToken,
								onFocusNode: handleFocusNode
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "wf-canvas-wrap",
								children: loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "wf-empty-canvas",
									children: "Loading wireframe projects…"
								}) : !project ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-empty-canvas",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "wf-empty-title",
											children: "No Wireframe Project Yet"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											style: {
												margin: 0,
												fontSize: 12
											},
											children: "Create your first project to design screens, components, variants, and tokens."
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "wf-btn wf-btn-primary",
											onClick: () => setNewProjectOpen(true),
											children: "+ Create Project"
										})
									]
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Ta, { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CanvasStage, {
									project,
									activePage,
									theme,
									selection,
									onSelectNode: handleSelectNode,
									onClearSelection: () => setSelection(null),
									onPreviewScreen: openPreview,
									onMoveItem: handleMoveItem,
									focusRequest,
									onFocusConsumed: handleFocusConsumed
								}) })
							}),
							rightOpen && project ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Inspector, {
								project,
								theme,
								selection,
								onUpdateScreen: handleUpdateScreen,
								onUpdateNode: handleUpdateNode,
								onAddChild: handleAddChild,
								onDeleteNode: handleDeleteNode,
								onDeleteScreen: handleDeleteScreen,
								onPreviewScreen: openPreview
							}) : null
						]
					}),
					newProjectOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-modal-backdrop",
						onClick: () => setNewProjectOpen(false),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
							className: "wf-modal",
							onSubmit: handleCreateProject,
							onClick: (e) => e.stopPropagation(),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "wf-modal-title",
									children: "New Wireframe Project"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Project Name"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										autoFocus: true,
										className: "wf-input",
										placeholder: "e.g. Mobile Checkout Flow",
										value: newProjectName,
										onChange: (e) => setNewProjectName(e.target.value),
										required: true
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-modal-actions",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-btn",
										onClick: () => setNewProjectOpen(false),
										children: "Cancel"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "wf-btn wf-btn-primary",
										children: "Create"
									})]
								})
							]
						})
					}) : null,
					deleteConfirmOpen && project ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-modal-backdrop",
						onClick: () => setDeleteConfirmOpen(false),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "wf-modal",
							onClick: (e) => e.stopPropagation(),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "wf-modal-title",
									children: "Delete Project"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									style: {
										margin: 0,
										fontSize: 12,
										color: "var(--wf-text-muted)"
									},
									children: [
										"Delete ",
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: project.name || project.id }),
										"? This action cannot be undone."
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-modal-actions",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-btn",
										onClick: () => setDeleteConfirmOpen(false),
										children: "Cancel"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-btn wf-btn-danger",
										onClick: handleDeleteProject,
										children: "Delete"
									})]
								})
							]
						})
					}) : null,
					newPageOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "wf-modal-backdrop",
						onClick: () => setNewPageOpen(false),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
							className: "wf-modal",
							onSubmit: handleAddPage,
							onClick: (e) => e.stopPropagation(),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
									className: "wf-modal-title",
									children: "Add Page"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-field",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "wf-field-label",
										children: "Page Name"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										autoFocus: true,
										className: "wf-input",
										placeholder: "e.g. Onboarding",
										value: newPageName,
										onChange: (e) => setNewPageName(e.target.value),
										required: true
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "wf-modal-actions",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "wf-btn",
										onClick: () => setNewPageOpen(false),
										children: "Cancel"
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "submit",
										className: "wf-btn wf-btn-primary",
										children: "Add Page"
									})]
								})
							]
						})
					}) : null
				]
			});
		}
		//#endregion
		//#region src/client/index.jsx
		/**
		* Browser entry for `vt-wireframe` v2.
		* Registers the right-sidebar Wireframe tab with React 19 + @xyflow/react canvas.
		*/
		const PACKAGE_ID = "vt-wireframe";
		const KIND = "wireframe";
		const inject = ["slots", "sidebarRightTabs"];
		function ensureStyle() {
			if (typeof document === "undefined") return;
			const combined = `${style_default}\n${styles_default}`;
			const existing = document.getElementById("wf-style");
			if (existing) {
				existing.textContent = combined;
				return;
			}
			const style = document.createElement("style");
			style.id = "wf-style";
			style.textContent = combined;
			document.head.appendChild(style);
		}
		function GuideIcon(props) {
			const size = typeof props?.size === "number" ? props.size : 16;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				width: size,
				height: size,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.6,
				"aria-hidden": "true",
				style: { display: "block" },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: 3,
						y: 4,
						width: 18,
						height: 16,
						rx: 2
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: 7,
						y: 8,
						width: 10,
						height: 3,
						rx: 1
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
						x: 7,
						y: 13,
						width: 6,
						height: 3,
						rx: 1
					})
				]
			});
		}
		function apply(ctx) {
			ensureStyle();
			ctx.effect(() => ctx.sidebarRightTabs.register({
				id: PACKAGE_ID,
				kind: KIND,
				multiple: false,
				title: () => "Wireframe",
				guide: [{
					id: "new",
					order: 36,
					title: () => "Wireframe",
					description: () => "Design screens, components, variants, tokens, and export offline HTML",
					icon: GuideIcon
				}]
			}), "wireframe: tab type");
			const Pane = (props) => {
				const tabInfo = typeof props?.useTabInfo === "function" ? props.useTabInfo() : null;
				const tabId = tabInfo?.tab?.contentId || "";
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WireframePane, {
					...props,
					tabInfo
				}, `${props?.sessionId || "default"}:${tabId}`);
			};
			ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
				name: "sidebar.right.pane.tab",
				key: PACKAGE_ID
			}, Pane)), "wireframe: body");
			const TabTitle = () => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				style: {
					display: "inline-flex",
					alignItems: "center",
					gap: "5px",
					minWidth: 0
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(GuideIcon, { size: 14 }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					style: {
						minWidth: 0,
						overflow: "hidden",
						textOverflow: "ellipsis",
						whiteSpace: "nowrap"
					},
					children: "Wireframe"
				})]
			});
			ctx.effect(() => ctx.slots.inject("sidebar.right.pane.tab.title", () => ctx.slots.register({
				name: "sidebar.right.pane.tab.title",
				key: PACKAGE_ID
			}, TabTitle)), "wireframe: title");
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
