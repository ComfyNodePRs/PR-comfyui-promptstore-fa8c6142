//@ts-check
//@ts-ignore
import { api } from "../../scripts/api.js";
//@ts-ignore
import { app } from "/scripts/app.js";

const ROUTE_PREFIX = "/comfyui-promptstore";

/**
 *
 * @param {string} message
 */
function showError(message) {
  app.extensionManager.toast.add({
    severity: "error",
    summary: "Error",
    detail: message,
    life: 3000,
  });
}

export class PromptStoreSelectorAPI {
  constructor(apiBase = ROUTE_PREFIX) {
    this.apiBase = /** @type {string} */ (apiBase);
  }

  /** @type {PromptStoreSelectorAPI|null} */
  static instance = null;

  /** @returns {PromptStoreSelectorAPI} */
  static getInstance() {
    if (!PromptStoreSelectorAPI.instance) {
      PromptStoreSelectorAPI.instance = new PromptStoreSelectorAPI();
    }
    return PromptStoreSelectorAPI.instance;
  }

  /**
   * 
   * @returns {Promise<string[]>}
   */
  async fetchCategories() {
    const response = await api.fetchApi(`${this.apiBase}/categories`, {
      method: "GET",
    });
    console.log("Response:", response);
    if (!response.ok) {
      showError(`Failed to fetch categories: ${response.statusText}`);
      return [];
    }
    const data = await response.json();
    console.log("Data:", data);
    return data.categories || [];
  }

  /**
   * 
   * @param {string} category
   * @returns {Promise<string[]|undefined>}
   */
  async createCategory(category) {
    const response = await api.fetchApi(`${this.apiBase}/category`, {
      method: "POST",
      body: JSON.stringify({
        category: category,
      }),
    });
    console.log("Response:", response);
    if (!response.ok) {
      showError(`Failed to create category: ${response.statusText}`);
      return;
    }
    const data = await response.json();
    console.log("Data:", data);
    return data.categories || undefined;
  }

  /**
   * 
   * @param {string} category 
   * @param {string} title 
   * @param {string} prompt 
   * @returns {Promise<unknown|null>}
   */
  async updatePrompt(category, title, prompt) {
    const response = await api.fetchApi(
      `${this.apiBase}/prompt/${category}/${title}`,
      {
        method: "PUT",
        body: JSON.stringify({
          category: category,
          title: title,
          prompt: prompt,
        }),
      }
    );
    console.log("Response:", response);
    if (!response.ok) {
      showError(`Failed to update prompt: ${response.statusText}`);
      return;
    }
    const data = await response.json();
    console.log("Data:", data);
    return data;
  }

  /**
   * 
   * @param {string} category
   * @param {string} title
   * @param {string} prompt
   * @returns {Promise<string[]|undefined>}
   */
  async createPrompt(category, title, prompt) {
    const response = await api.fetchApi(`${this.apiBase}/prompt`, {
      method: "POST",
      body: JSON.stringify({
        category: category,
        title: title,
        prompt: prompt,
      }),
    });
    console.log("Response:", response);
    if (!response.ok) {
      showError(`Failed to create prompt: ${response.statusText}`);
      return;
    }
    const data = await response.json();
    console.log("Data:", data);
    return data.prompts || undefined;
  }

  /**
   * 
   * @param {string} category 
   * @returns {Promise<string[]>}
   */
  async fetchCategoryTitles(category) {
    const response = await api.fetchApi(`${this.apiBase}/prompts/${category}`, {
      method: "GET",
    });
    console.log("Response:", response);
    if (!response.ok) {
      showError(`Failed to fetch prompts: ${response.statusText}`);
      return [];
    }
    const data = await response.json();
    console.log("Data:", data);
    return data.titles || [];
  }

  /**
   * 
   * @param {string} category 
   * @param {string} title 
   * @returns {Promise<string>}
   */
  async fetchPrompt(category, title) {
    const response = await api.fetchApi(
      `${this.apiBase}/prompt/${category}/${title}`,
      {
        method: "GET",
      }
    );
    console.log("Response:", response);
    if (!response.ok) {
      showError(`Failed to fetch prompt: ${response.statusText}`);
      return "";
    }
    const data = await response.json();
    console.log("Data:", data);
    return data.prompt || "";
  }
}
