// The Undo, Delete and Add buttons
export function createListActions({ onUndo, onDelete, onAdd }) {
  const undoButton = document.getElementById('undo');
  const deleteButton = document.getElementById('delete');
  const addButton = document.getElementById('add');

  undoButton.addEventListener('click', () => onUndo());
  deleteButton.addEventListener('click', () => onDelete());
  addButton.addEventListener('click', () => onAdd());

  function render({ canUndo, canDelete }) {
    undoButton.disabled = !canUndo;
    deleteButton.disabled = !canDelete;
  }

  return { render };
}
