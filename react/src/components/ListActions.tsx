import UndoIcon from './UndoIcon';

interface IListActionsProps {
  canUndo: boolean;
  canDelete: boolean;
  onUndo: () => void;
  onDelete: () => void;
  onAdd: () => void;
}

function ListActions({ canUndo, canDelete, onUndo, onDelete, onAdd }: IListActionsProps) {
  return (
    <div className="actions">
      <button className="btn" type="button" aria-label="Undo" disabled={!canUndo} onClick={onUndo}>
        <UndoIcon />
      </button>
      <button className="btn" type="button" disabled={!canDelete} onClick={onDelete}>
        Delete
      </button>
      <button className="btn btn--primary btn--push" type="button" onClick={onAdd}>
        Add
      </button>
    </div>
  );
}

export default ListActions;
