//@ts-check
//@ts-ignore
import { app } from "/scripts/app.js";

import { PromptStoreSelectorAPI } from "./selector-api.js";
import { NodeState } from "./node-state.js";
import { onSelectorConfig } from "./selector-config.js";
import { onSelectorNodeCreated } from "./selector-created.js";
import {
  CustomSelectorWidget,
  WIDGET_TYPE_PROMPT_SELECTOR,
} from "./widgets/custom-selector.js";

const promptStoreAPI = PromptStoreSelectorAPI.getInstance();

app.registerExtension({
  name: "CustomButtonNode",
  /**
   *
   * @param {unknown} app
   * @returns
   */
  async getCustomWidgets(app) {
    return {
      /**
       *
       * @param {NodeContext} node
       * @param {string} inputName
       * @param {string[]} inputData
       * @param {unknown} app
       * @returns
       */
      [WIDGET_TYPE_PROMPT_SELECTOR]: (node, inputName, inputData, app) => ({
        widget: node.addCustomWidget(
          CustomSelectorWidget(app, inputName, inputData[0])
        ),
      }),
    };
  },
  
  /**
   *
   * @param {NodeDefinition} nodeType
   * @param {NodeContext} nodeData
   */
  async beforeRegisterNodeDef(nodeType, nodeData) {
    if (nodeData.name === "Prompt Selector") {
      console.log("Modifying Prompt Selector Node");
      console.log("Original Node Type:", nodeType);
      console.log("Original Node Data:", nodeData);

      let node_state = new NodeState();

      const originalOnConfigure = nodeType.prototype.onConfigure;
      nodeType.prototype.onConfigure = onSelectorConfig(
        originalOnConfigure,
        node_state
      );

      const originalOnNodeCreated = nodeType.prototype.onNodeCreated;
      nodeType.prototype.onNodeCreated = onSelectorNodeCreated(
        originalOnNodeCreated,
        node_state
      );
    }
  },
});
