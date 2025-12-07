//@ts-check

export class NodeState {
  constructor() {
    /** @type {Record<string, NodeStateEntry>} */
    this.state = {};
  }

  /**
   * @param {string} nodeId
   * @returns {NodeStateEntry}
   */
  getState(nodeId) {
    if (!this.state[nodeId]) {
      this.state[nodeId] = {
        categories: [],
        current_category: null,
        prompt_titles: [],
        current_prompt_title: null,
        current_prompt: null,
      };
    }
    return this.state[nodeId];
  }

  /**
   *
   * @param {string} nodeId
   * @param {keyof NodeStateEntry} key
   * @returns {string[] | string | null}
   */
  getValue(nodeId, key) {
    const nodeState = this.getState(nodeId);
    return nodeState[key];
  }

  /**
   *
   * @param {string} nodeId
   * @param {keyof NodeStateEntry} key
   * @param {string} defaultValue
   * @returns {string}
   */
  getString(nodeId, key, defaultValue = "") {
    const value = this.getValue(nodeId, key);
    return typeof value === "string" ? value : defaultValue;
  }

  /**
   * @param {string} nodeId
   * @param {keyof NodeStateEntry} key
   * @returns {string[]}
   */
  getStringArray(nodeId, key) {
    const value = this.getValue(nodeId, key);
    return Array.isArray(value) ? value : [];
  }
  /**
   *
   * @param {string} nodeId
   * @param {Partial<NodeStateEntry>} newState
   */
  setState(nodeId, newState) {
    this.state[nodeId] = {
      ...this.getState(nodeId),
      ...newState,
    };
  }
}
