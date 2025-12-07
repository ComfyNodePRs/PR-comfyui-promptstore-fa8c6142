// @ts-check
import { NodeState } from "./node-state.js";
import { PromptStoreSelectorAPI } from "./selector-api.js";
import { WidgetUtils } from "./widgets.js";

const promptStoreAPI = PromptStoreSelectorAPI.getInstance();

/**
 * @readonly
 */
const ValuesIndex = {
  category: 0,
  prompt_title: 1,
  prompt: 2,
};

/**
 * @param {ConfigContext} config
 * @param {keyof ValuesIndex} name
 * @returns {string|null}
 */
function getConfigValue(config, name) {
  const widgetIndex = ValuesIndex[name];
  if (widgetIndex === undefined) {
    return null;
  }
  return /** @type {string|null} */ (config.widgets_values[widgetIndex]);
}

export const onSelectorConfig =
  /**
   * @param {{call: function(NodeContext, ConfigContext)}} originalOnConfigure
   * @param {NodeState} node_state
   * @returns {function(this: NodeContext, ConfigContext): Promise<void>}
   */
  (originalOnConfigure, node_state) =>
    /**
     * @param {ConfigContext} config
     * @returns {Promise<void>}
     */
    async function (config) {
      console.log(
        `Node Id ${this.id} [Config: ${config.id}] Configured with:`,
        config
      );
      const widgetUtils = new WidgetUtils(this);
      const categories = await promptStoreAPI.fetchCategories();
      const current_category = getConfigValue(config, "category");
      const prompt_titles = await promptStoreAPI.fetchCategoryTitles(
        current_category || ""
      );
      const current_prompt_title = getConfigValue(config, "prompt_title");
      const current_prompt = getConfigValue(config, "prompt");
      node_state.setState(this.id, {
        categories,
        current_category,
        prompt_titles,
        current_prompt_title,
        current_prompt,
      });
      widgetUtils.updateOptions("category", categories);
      widgetUtils.updateOptions("prompt_title", prompt_titles);
      widgetUtils.updateValue("prompt", current_prompt);
      if (originalOnConfigure) {
        originalOnConfigure.call(this, config);
      }
    };
