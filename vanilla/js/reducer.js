export const ADD_ITEM = 'ADD_ITEM';
export const TOGGLE_ITEM = 'TOGGLE_ITEM';
export const DELETE_ITEMS = 'DELETE_ITEMS';
export const UNDO = 'UNDO';

export const initialState = {
  items: [
    { id: 1, text: 'Item 1' },
    { id: 2, text: 'Item 2' },
    { id: 3, text: 'Item 3' },
    { id: 4, text: 'Item 4' },
  ],
  selected: [],
  // Previous versions of items, used by undo
  history: [],
  nextId: 5,
};

// All the rules of the list are here. It never touches the DOM
export function reducer(state, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const text = action.payload.trim();
      if (!text) return state;
      return {
        ...state,
        items: [...state.items, { id: state.nextId, text }],
        history: [...state.history, state.items],
        nextId: state.nextId + 1,
      };
    }
    case TOGGLE_ITEM: {
      const id = action.payload;
      const selected = state.selected.includes(id)
        ? state.selected.filter((selectedId) => selectedId !== id)
        : [...state.selected, id];
      return { ...state, selected };
    }
    case DELETE_ITEMS: {
      const ids = action.payload;
      if (!ids.length) return state;
      return {
        ...state,
        items: state.items.filter((item) => !ids.includes(item.id)),
        selected: state.selected.filter((id) => !ids.includes(id)),
        history: [...state.history, state.items],
      };
    }
    case UNDO: {
      if (!state.history.length) return state;
      const items = state.history[state.history.length - 1];
      return {
        ...state,
        items,
        // An item removed by undo can't stay selected
        selected: state.selected.filter((id) => items.some((item) => item.id === id)),
        history: state.history.slice(0, -1),
      };
    }
    default:
      return state;
  }
}
