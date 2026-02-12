/**
 * Todos reducer extracted from index.html for testability.
 */
function todosReducer(state = [], action) {
    const newState = Object.assign([], state);

    if (action.type == "add") {
        newState.push(action.item);
    }
    if (action.type == "remove") {
        newState.splice(action.index, 1);
    }
    return newState;
}

module.exports = { todosReducer };
