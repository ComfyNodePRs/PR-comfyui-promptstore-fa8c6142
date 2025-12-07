//@ts-check
//@ts-ignore
import { app } from "/scripts/app.js";
import { NodeState } from "../node-state.js";
import { WidgetUtils } from "../widgets.js";
import { PromptStoreSelectorAPI } from "../selector-api.js";

const promptStoreAPI = PromptStoreSelectorAPI.getInstance();
/**
 *
 * @param {NodeContext} nodeContext
 * @param {NodeState} node_state
 * @param {WidgetUtils} widgetUtils
 * @param {number} width
 */
export const addNewCategoryButton = (
  nodeContext,
  node_state,
  widgetUtils,
  width = 150
) => {
  nodeContext.addWidget(
    "button",
    "New Category",
    null,
    async () => {
      const new_category = await app.extensionManager.dialog.prompt({
        title: "New Category",
        message: "Please enter a name for the category:",
        defaultValue: "My Category",
      });
      if (new_category !== null) {
        console.log("Creating category:", new_category);
        const categories = await promptStoreAPI.createCategory(new_category);
        node_state.setState(nodeContext.id, {
          current_category: new_category,
          categories,
          prompt_titles: [],
        });
        const category_widget = widgetUtils.getWidget("category");
        const title_widget = widgetUtils.getWidget("prompt_title");
        widgetUtils.updateWidgetOptions(category_widget, categories || []);
        widgetUtils.updateWidgetOptions(title_widget, []);
        widgetUtils.updateWidgetValue(category_widget, new_category);
        widgetUtils.updateWidgetValue(title_widget, "Select Prompt");
        app.extensionManager.toast.add({
          severity: "success",
          summary: "Category Created",
          detail: `Category Name: ${new_category}`,
          life: 2000,
        });
      }
    },
    {
      width,
    }
  );
};
