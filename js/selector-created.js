// @ts-check
//@ts-ignore
import { app } from "/scripts/app.js";
import { NodeState } from "./node-state.js";
import { PromptStoreSelectorAPI } from "./selector-api.js";
import { WidgetUtils } from "./widgets.js";
import { addSavePromptButton } from "./buttons/save-prompt.js";
import { addNewCategoryButton } from "./buttons/new-category.js";
import { CustomSelectorWidget } from "./widgets/custom-selector.js";

const promptStoreAPI = PromptStoreSelectorAPI.getInstance();

export const onSelectorNodeCreated =
  /**
   * @param {{call: function(NodeContext)}} originalOnNodeCreated
   * @param {NodeState} node_state
   * @returns {function(this: NodeContext): Promise<void>}
   */
  (originalOnNodeCreated, node_state) =>
    /**
     * @returns {Promise<void>}
     */
    async function () {
      if (originalOnNodeCreated) {
        originalOnNodeCreated.call(this);
      }
      const widgetUtils = new WidgetUtils(this);
      const category_widget = widgetUtils.getWidget("category");
      const title_widget = widgetUtils.getWidget("prompt_title");
      const prompt_widget = widgetUtils.getWidget("prompt");

      if (!category_widget || !title_widget || !prompt_widget) {
        console.error("One or more widgets not found.");
        return;
      }

      /**
       *
       * @param {string} selected_category
       */
      category_widget.callback = async (selected_category) => {
        console.log(
          `[Node ${this.id}] Category changed to: ${selected_category}`
        );
        const prompt_titles = await promptStoreAPI.fetchCategoryTitles(
          selected_category
        );
        node_state.setState(this.id, {
          current_category: selected_category,
          prompt_titles: prompt_titles,
          current_prompt_title: "Select Prompt",
          current_prompt: "",
        });

        widgetUtils.updateWidgetOptions(title_widget, prompt_titles);
        widgetUtils.updateWidgetValue(title_widget, "Select Prompt");
        widgetUtils.updateWidgetValue(prompt_widget, "");
      };

      /**
       *
       * @param {string} selected_title
       */
      title_widget.callback = async (selected_title) => {
        console.log(
          `[Node ${this.id}] Prompt Title changed to: ${selected_title}`
        );
        const prompt = await promptStoreAPI.fetchPrompt(
          node_state.getString(this.id, "current_category"),
          selected_title
        );
        node_state.setState(this.id, {
          current_prompt_title: selected_title,
          current_prompt: prompt || "",
        });
        widgetUtils.updateValue("prompt", prompt || "");
      };

      /**
       *
       * @param {string} updated_prompt
       */
      prompt_widget.callback = async (updated_prompt) => {
        node_state.setState(this.id, {
          current_prompt: updated_prompt,
        });
      };
      /** See if we need a custom widget for some more advanced fatures. 
        const labelWidget = this.addCustomWidget(CustomSelectorWidget(app, "Label", "Select Prompt"));
        labelWidget.parent = this;
      */
      addSavePromptButton(this, node_state, widgetUtils);
      addNewCategoryButton(this, node_state, widgetUtils);
    };
