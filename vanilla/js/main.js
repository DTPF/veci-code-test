import { ADD_ITEM, DELETE_ITEMS, TOGGLE_ITEM, UNDO, initialState, reducer } from './reducer.js';
import { createStore } from './store.js';
import { createItemList } from './itemList.js';
import { createListActions } from './listActions.js';
import { createAddItemDialog } from './addItemDialog.js';

// This is the only file that knows the store and the action types.
// The views only get data to draw and functions to call.
const store = createStore(reducer, initialState);

const toggleItem = (id) => store.dispatch({ type: TOGGLE_ITEM, payload: id });
const deleteItems = (ids) => store.dispatch({ type: DELETE_ITEMS, payload: ids });
const undo = () => store.dispatch({ type: UNDO });

const itemList = createItemList({ onToggle: toggleItem, onDelete: deleteItems });

const addItemDialog = createAddItemDialog({
  onAdd: (text) => {
    store.dispatch({ type: ADD_ITEM, payload: text });
    // So the item that was just added is visible
    itemList.scrollToEnd();
  },
});

const listActions = createListActions({
  onUndo: undo,
  onDelete: () => deleteItems(store.getState().selected),
  onAdd: addItemDialog.open,
});

function render(state) {
  itemList.render(state.items, state.selected);
  listActions.render({ canUndo: state.history.length > 0, canDelete: state.selected.length > 0 });
}

store.subscribe(render);
render(store.getState());
