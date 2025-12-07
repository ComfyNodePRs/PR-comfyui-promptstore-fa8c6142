//@ts-check

import { offsetDOMWidget } from "./hepers.js";

export const WIDGET_TYPE_PROMPT_SELECTOR = "PROMPT_SELECTOR_WIDGET";

/**
 * Custom widget for displaying an image selector.
 * @param {unknown} app
 * @param {string} name
 * @param {string} label
 * @returns {Widget}
 */
export const CustomSelectorWidget = (app, name, label) => {
  /**
   * @type {Partial<Widget>}
   */
  const w = {
    name: name,
    type: WIDGET_TYPE_PROMPT_SELECTOR,
    value: label,
    /**
     *
     * @param {CanvasRenderingContext2D} ctx
     * @param {NodeContext} node
     * @param {number} widgetWidth
     * @param {number} widgetY
     * @param {number} height
     */
    draw: function (ctx, node, widgetWidth, widgetY, height) {
      //@ts-ignore
      const [cw, ch] = this.computeSize(widgetWidth);
      offsetDOMWidget(this, ctx, node, widgetWidth, widgetY, ch);
    },
    /**
     * @param {number} width
     */
    computeSize: function (width) {
      const ratio = this.inputRatio || 1;
      if (width) {
        return [width, width / ratio + 4];
      }
      return [128, 128];
    },
    onRemoved: function () {
      if (this.element) {
        this.element.remove();
      }
    },
  };

  /**
   * @type {HTMLDivElement}
   */
  const widgetElement = document.createElement("div");
  widgetElement.textContent = label;
  /*
    widgetElement.onload = function () {
        w.inputRatio = 1
        // w.inputRatio = widgetElement.naturalWidth / widgetElement.naturalHeight
    }
        */
  w.element = widgetElement;
  document.body.appendChild(w.element);

  //@ts-ignore
  return w;
};
