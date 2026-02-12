const { todosReducer } = require("../reducer");

describe("todosReducer", () => {
  describe("initial state", () => {
    it("should return an empty array as default state", () => {
      const state = todosReducer(undefined, { type: "@@INIT" });
      expect(state).toEqual([]);
    });
  });

  describe("add action", () => {
    it("should add an item to an empty list", () => {
      const state = todosReducer([], { type: "add", item: "Buy milk" });
      expect(state).toEqual(["Buy milk"]);
    });

    it("should append an item to an existing list", () => {
      const state = todosReducer(["Buy milk"], {
        type: "add",
        item: "Walk dog",
      });
      expect(state).toEqual(["Buy milk", "Walk dog"]);
    });

    it("should not mutate the original state", () => {
      const original = ["Buy milk"];
      todosReducer(original, { type: "add", item: "Walk dog" });
      expect(original).toEqual(["Buy milk"]);
    });

    it("should handle adding an empty string", () => {
      const state = todosReducer([], { type: "add", item: "" });
      expect(state).toEqual([""]);
    });

    it("should handle adding undefined item", () => {
      const state = todosReducer([], { type: "add" });
      expect(state).toEqual([undefined]);
    });
  });

  describe("remove action", () => {
    it("should remove an item at the given index", () => {
      const state = todosReducer(["a", "b", "c"], {
        type: "remove",
        index: 1,
      });
      expect(state).toEqual(["a", "c"]);
    });

    it("should remove the first item", () => {
      const state = todosReducer(["a", "b"], { type: "remove", index: 0 });
      expect(state).toEqual(["b"]);
    });

    it("should remove the last item", () => {
      const state = todosReducer(["a", "b"], { type: "remove", index: 1 });
      expect(state).toEqual(["a"]);
    });

    it("should not mutate the original state", () => {
      const original = ["a", "b", "c"];
      todosReducer(original, { type: "remove", index: 1 });
      expect(original).toEqual(["a", "b", "c"]);
    });

    it("should handle removing from an empty array without crashing", () => {
      const state = todosReducer([], { type: "remove", index: 0 });
      expect(state).toEqual([]);
    });

    it("should handle an out-of-bounds index", () => {
      const state = todosReducer(["a"], { type: "remove", index: 5 });
      // splice with out-of-bounds index is a no-op
      expect(state).toEqual(["a"]);
    });

    it("should handle a negative index", () => {
      const state = todosReducer(["a", "b", "c"], {
        type: "remove",
        index: -1,
      });
      // splice(-1, 1) removes the last element
      expect(state).toEqual(["a", "b"]);
    });
  });

  describe("unknown action", () => {
    it("should return the current state for unrecognized actions", () => {
      const state = todosReducer(["a"], { type: "unknown" });
      expect(state).toEqual(["a"]);
    });
  });
});
