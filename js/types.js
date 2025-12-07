/**
 * @typedef {{
 * id: string,
 * widgets_values: Record<string, unknown>
 * }} ConfigContext
 */

/**
 * @typedef {{
 * name: string,
 * type: string,
 * value: unknown,
 * element: HTMLElement,
 * parent: Widget,
 * inputRatio: number,
 * inputHeight: number,
 * options: {
 *  values: unknown[]
 * },
 * callback: Function
 * computeSize: Function,
 * draw: Function,
 * onRemoved: Function
 * }} Widget
 */

/**
 * @typedef {{
 * id: string,
 * name: string,
 * addCustomWidget: Function,
 * widgets: Widget[]
 * addWidget: Function
 * color: string,
 * }} NodeContext
 */

/**
 * @typedef {{
 * onConfigure: function(NodeState, ConfigContext): Promise<void>
 * onNodeCreated: function(): Promise<void>
 * }} Callbacks
 */

/**
 * @typedef {{
 * node_name: string,
 * prototype: Callbacks
 * }} NodeDefinition
 */

/**
 * @typedef {{
 * categories: string[],
 * current_category: string|null,
 * prompt_titles: string[],
 * current_prompt_title: string|null,
 * current_prompt: string|null
 * }} NodeStateEntry
 */
