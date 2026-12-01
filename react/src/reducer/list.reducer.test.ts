import listReducer from './list.reducer';
import * as ListTypes from './list.types';
import initialListState from './initialListState';
import type { IListState } from './initialListState';

const texts = (state: IListState) => state.items.map((item) => item.text);

describe('listReducer', () => {
  it('ADD_ITEM appends the trimmed text', () => {
    const result = listReducer(initialListState, { type: ListTypes.ADD_ITEM, payload: '  Item 5 ' });
    expect(texts(result)).toEqual(['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5']);
  });

  it('ADD_ITEM ignores an empty text', () => {
    const result = listReducer(initialListState, { type: ListTypes.ADD_ITEM, payload: '   ' });
    expect(result).toBe(initialListState);
  });

  it('TOGGLE_ITEM selects an item and unselects it the second time', () => {
    const selected = listReducer(initialListState, { type: ListTypes.TOGGLE_ITEM, payload: 2 });
    expect(selected.selected).toEqual([2]);

    const unselected = listReducer(selected, { type: ListTypes.TOGGLE_ITEM, payload: 2 });
    expect(unselected.selected).toEqual([]);
  });

  it('DELETE_ITEMS removes several items at once and clears their selection', () => {
    const state = { ...initialListState, selected: [2, 4] };
    const result = listReducer(state, { type: ListTypes.DELETE_ITEMS, payload: [2, 4] });
    expect(texts(result)).toEqual(['Item 1', 'Item 3']);
    expect(result.selected).toEqual([]);
  });

  it('DELETE_ITEMS does nothing when there is nothing to delete', () => {
    const result = listReducer(initialListState, { type: ListTypes.DELETE_ITEMS, payload: [] });
    expect(result).toBe(initialListState);
  });

  it('UNDO goes back one change at a time', () => {
    const deleted = listReducer(initialListState, { type: ListTypes.DELETE_ITEMS, payload: [1] });
    const added = listReducer(deleted, { type: ListTypes.ADD_ITEM, payload: 'Item 5' });

    const firstUndo = listReducer(added, { type: ListTypes.UNDO });
    expect(texts(firstUndo)).toEqual(['Item 2', 'Item 3', 'Item 4']);

    const secondUndo = listReducer(firstUndo, { type: ListTypes.UNDO });
    expect(texts(secondUndo)).toEqual(['Item 1', 'Item 2', 'Item 3', 'Item 4']);
    expect(secondUndo.history).toEqual([]);
  });

  it('UNDO unselects an item that no longer exists', () => {
    const added = listReducer(initialListState, { type: ListTypes.ADD_ITEM, payload: 'Item 5' });
    const selected = listReducer(added, { type: ListTypes.TOGGLE_ITEM, payload: 5 });
    const result = listReducer(selected, { type: ListTypes.UNDO });
    expect(result.selected).toEqual([]);
  });

  it('UNDO does nothing without history', () => {
    const result = listReducer(initialListState, { type: ListTypes.UNDO });
    expect(result).toBe(initialListState);
  });
});
