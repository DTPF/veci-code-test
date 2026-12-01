import { useReducer } from 'react';
import listReducer from '../reducer/list.reducer';
import initialListState from '../reducer/initialListState';
import * as ListTypes from '../reducer/list.types';

// The state of the list and the functions that change it.
// It is the only place of the app that knows the reducer and the action types.
function useList() {
  const [state, dispatch] = useReducer(listReducer, initialListState);

  const addItem = (text: string) => dispatch({ type: ListTypes.ADD_ITEM, payload: text });
  const toggleItem = (id: number) => dispatch({ type: ListTypes.TOGGLE_ITEM, payload: id });
  const deleteItems = (ids: number[]) => dispatch({ type: ListTypes.DELETE_ITEMS, payload: ids });
  const undo = () => dispatch({ type: ListTypes.UNDO });

  return {
    items: state.items,
    selected: state.selected,
    canUndo: state.history.length > 0,
    addItem,
    toggleItem,
    deleteItems,
    undo,
  };
}

export default useList;
