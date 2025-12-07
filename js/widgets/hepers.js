//@ts-check
/**
 * This code comes from: https://github.com/Archery-Inc/mojovimetrix/blob/main/web/util/util_dom.js
 * @license MIT
 */
/**
 * Offsets a DOM widget to align with the canvas rendering.
 * @param {Partial<Widget>} widget
 * @param {CanvasRenderingContext2D} ctx
 * @param {NodeContext} node
 * @param {number} widgetWidth
 * @param {number} widgetY
 * @param {number} height
 */
export function offsetDOMWidget(
  widget,
  ctx,
  node,
  widgetWidth,
  widgetY,
  height
) {
  const margin = 10;
  const elRect = ctx.canvas.getBoundingClientRect();
  const transform = new DOMMatrix()
    .scaleSelf(
      elRect.width / ctx.canvas.width,
      elRect.height / ctx.canvas.height
    )
    .multiplySelf(ctx.getTransform())
    .translateSelf(0, widgetY + margin);

  const scale = new DOMMatrix().scaleSelf(transform.a, transform.d);
  widget.element &&
    Object.assign(widget.element.style, {
      transformOrigin: "0 0",
      transform: scale,
      left: `${transform.e}px`,
      top: `${transform.d + transform.f}px`,
      width: `${widgetWidth}px`,
      height: `${(height || widget.parent?.inputHeight || 32) - margin}px`,
      position: "absolute",
      background: !node.color ? "" : node.color,
      color: !node.color ? "" : "white",
      pointerEvents: "none",
      zIndex: 5, //app.graph._nodes.indexOf(node),
    });
}
