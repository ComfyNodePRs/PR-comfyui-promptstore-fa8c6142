// @ts-check

/**
 * Utility class for managing and updating node widgets.
 */
export class WidgetUtils {
  /**
   *
   * @param {NodeContext} reference
   */
  constructor(reference) {
    this.reference = reference;
  }

  /**
   *
   * @param {string} widgetName
   * @returns
   */
  getWidget(widgetName) {
    const widget =
      this.reference.widgets[
        this.reference.widgets.findIndex((obj) => obj.name === widgetName)
      ];
    if (!widget) {
      console.warn(`Widget with name ${widgetName} not found.`);
      return null;
    }
    return widget;
  }

  /**
   * @param {Widget | null | undefined} widget
   * @param {unknown} newValue
   */
  updateWidgetValue(widget, newValue) {
    if (widget) {
      widget.value = newValue;
    }
  }

  /**
   * @param {string} widgetName
   * @param {unknown} newValue
   */
  updateValue(widgetName, newValue) {
    const widget = this.getWidget(widgetName);
    this.updateWidgetValue(widget, newValue);
  }

  /**
   *
   * @param {Widget | null | undefined} widget
   * @param {unknown[]} newValues
   */
  updateWidgetOptions(widget, newValues) {
    if (widget) {
      Object.defineProperty(widget.options, "values", {
        set: (x) => {},
        get: () => {
          return newValues;
        },
      });
    }
  }

  /**
   * @param {string} widgetName
   * @param {unknown[]} newValues
   */
  updateOptions(widgetName, newValues) {
    const widget = this.getWidget(widgetName);
    this.updateWidgetOptions(widget, newValues);
  }
}
