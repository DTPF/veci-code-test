import type { IListState } from './initialListState';
import * as ListTypes from './list.types';

export type TListAction =
  | { type: typeof ListTypes.ADD_ITEM; payload: string }
  | { type: typeof ListTypes.TOGGLE_ITEM; payload: number }
  | { type: typeof ListTypes.DELETE_ITEMS; payload: number[] }
  | { type: typeof ListTypes.UNDO };

export default function listReducer(state: IListState, action: TListAction): IListState {
  switch (action.type) {
    case ListTypes.ADD_ITEM: {
      const text = action.payload.trim();
      if (!text) return state;
      return {
        ...state,
        items: [...state.items, { id: state.nextId, text }],
        history: [...state.history, state.items],
        nextId: state.nextId + 1,
      };
    }

    case ListTypes.TOGGLE_ITEM: {
      const id = action.payload;
      const selected = state.selected.includes(id)
        ? state.selected.filter((selectedId) => selectedId !== id)
        : [...state.selected, id];
      return { ...state, selected };
    }

    case ListTypes.DELETE_ITEMS: {
      const ids = action.payload;
      if (!ids.length) return state;
      return {
        ...state,
        items: state.items.filter((item) => !ids.includes(item.id)),
        selected: state.selected.filter((id) => !ids.includes(id)),
        history: [...state.history, state.items],
      };
    }

    case ListTypes.UNDO: {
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
