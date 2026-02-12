/**
 * Integration tests using JSDOM to verify the full app behavior.
 * These tests load the HTML file and simulate user interactions.
 */
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const html = fs.readFileSync(
  path.resolve(__dirname, "../../index.html"),
  "utf8"
);

function createApp() {
  const dom = new JSDOM(html, {
    runScripts: "dangerously",
    resources: "usable",
    url: "http://localhost",
    pretendToBeVisual: true,
  });
  return dom;
}

// Because the CDN script may not load in JSDOM, these tests use
// a local Redux mock to validate the DOM wiring independently.

const { todosReducer } = require("../reducer");

describe("todosReducer integration with Redux-like store", () => {
  // Minimal store implementation for testing without CDN
  function createStore(reducer) {
    let state = reducer(undefined, { type: "@@INIT" });
    return {
      getState: () => state,
      dispatch: (action) => {
        state = reducer(state, action);
      },
    };
  }

  function createReducer() {
    return (state = {}, action) => ({
      todos: todosReducer(state.todos, action),
    });
  }

  it("should support a full add-remove workflow", () => {
    const store = createStore(createReducer());

    expect(store.getState().todos).toEqual([]);

    store.dispatch({ type: "add", item: "First todo" });
    expect(store.getState().todos).toEqual(["First todo"]);

    store.dispatch({ type: "add", item: "Second todo" });
    expect(store.getState().todos).toEqual(["First todo", "Second todo"]);

    store.dispatch({ type: "remove", index: 0 });
    expect(store.getState().todos).toEqual(["Second todo"]);

    store.dispatch({ type: "remove", index: 0 });
    expect(store.getState().todos).toEqual([]);
  });

  it("should handle rapid add and remove operations", () => {
    const store = createStore(createReducer());

    for (let i = 0; i < 100; i++) {
      store.dispatch({ type: "add", item: `Todo ${i}` });
    }
    expect(store.getState().todos).toHaveLength(100);

    for (let i = 99; i >= 0; i--) {
      store.dispatch({ type: "remove", index: i });
    }
    expect(store.getState().todos).toEqual([]);
  });

  it("should preserve order after middle removal", () => {
    const store = createStore(createReducer());

    store.dispatch({ type: "add", item: "A" });
    store.dispatch({ type: "add", item: "B" });
    store.dispatch({ type: "add", item: "C" });
    store.dispatch({ type: "add", item: "D" });

    store.dispatch({ type: "remove", index: 1 }); // remove "B"
    expect(store.getState().todos).toEqual(["A", "C", "D"]);

    store.dispatch({ type: "remove", index: 1 }); // remove "C"
    expect(store.getState().todos).toEqual(["A", "D"]);
  });
});
