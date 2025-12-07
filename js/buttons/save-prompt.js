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
export const addSavePromptButton = (nodeContext, node_state, widgetUtils, width = 150) => {
  nodeContext.addWidget(
    "button",
    "Save Prompt",
    null,
    async () => {
      const prompt_title = await app.extensionManager.dialog.prompt({
        title: "Save Prompt",
        message: "Please enter a title for the prompt:",
        defaultValue:
          node_state.getString(nodeContext.id, "current_prompt_title") ===
          "Select Prompt"
            ? `New ${node_state.getString(
                nodeContext.id,
                "current_category"
              )} Prompt`
            : node_state.getString(nodeContext.id, "current_prompt_title"),
      });

      if (prompt_title !== null) {
        const current_category = node_state.getString(
          nodeContext.id,
          "current_category"
        );
        const current_prompt = node_state.getString(
          nodeContext.id,
          "current_prompt"
        );
        const prompt_titles = node_state.getStringArray(
          nodeContext.id,
          "prompt_titles"
        );
        console.log("Saving prompt with title:", prompt_title);
        console.log("Current Category:", current_category);
        console.log("Current Prompt:", current_prompt);
        console.log("Existing Prompt Titles:", prompt_titles);
        if (prompt_titles.includes(prompt_title)) {
          await promptStoreAPI.updatePrompt(
            current_category,
            prompt_title,
            current_prompt
          );
          app.extensionManager.toast.add({
            severity: "success",
            summary: "Prompt Updated",
            detail: `Prompt Title: ${prompt_title}`,
            life: 2000,
          });
        } else {
          const updated_prompt_titles = await promptStoreAPI.createPrompt(
            current_category,
            prompt_title,
            current_prompt
          );
          const new_prompt_titles = updated_prompt_titles || prompt_titles;
          node_state.setState(nodeContext.id, {
            prompt_titles: new_prompt_titles,
            current_prompt_title: prompt_title,
          });
          const title_widget = widgetUtils.getWidget("prompt_title");
          widgetUtils.updateWidgetOptions(title_widget, new_prompt_titles);
          widgetUtils.updateWidgetValue(title_widget, prompt_title);
          app.extensionManager.toast.add({
            severity: "success",
            summary: "Prompt Created",
            detail: `Prompt Title: ${prompt_title}`,
            life: 2000,
          });
        }
      }
    },
    {
      width,
    }
  );
};
