const { todosReducer } = require("../reducer");

/**
 * Security-focused tests.
 *
 * The current implementation uses `e.innerHTML = todo` in index.html,
 * which is vulnerable to XSS. These tests document that the reducer
 * accepts any string (including HTML/scripts), highlighting the need
 * for sanitization at the rendering layer.
 */
describe("todosReducer - security edge cases", () => {
  it("accepts HTML markup as a todo item (XSS risk in renderer)", () => {
    const malicious = '<img src=x onerror="alert(1)">';
    const state = todosReducer([], { type: "add", item: malicious });
    // The reducer stores it verbatim — the risk is at render time
    expect(state).toEqual([malicious]);
  });

  it("accepts script tags as a todo item", () => {
    const script = "<script>document.cookie</script>";
    const state = todosReducer([], { type: "add", item: script });
    expect(state).toEqual([script]);
  });

  it("handles extremely long strings", () => {
    const longString = "a".repeat(100_000);
    const state = todosReducer([], { type: "add", item: longString });
    expect(state[0]).toHaveLength(100_000);
  });

  it("handles special characters", () => {
    const special = "todo\0with\nnull\tbytes";
    const state = todosReducer([], { type: "add", item: special });
    expect(state).toEqual([special]);
  });
});
