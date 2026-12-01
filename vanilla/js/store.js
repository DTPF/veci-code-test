// Keeps the state. dispatch is the only way to change it, and after every change it calls the listeners
export function createStore(reducer, initialState) {
  let state = initialState;
  const listeners = [];

  function getState() {
    return state;
  }

  function dispatch(action) {
    const newState = reducer(state, action);
    // The reducer returns the same object when the action changes nothing
    if (newState === state) return;
    state = newState;
    listeners.forEach((listener) => listener(state));
  }

  function subscribe(listener) {
    listeners.push(listener);
  }

  return { getState, dispatch, subscribe };
}
