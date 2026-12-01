import { useEffect, useRef, useState } from 'react';
import type { MouseEvent, SubmitEvent } from 'react';

interface IAddItemDialogProps {
  isOpen: boolean;
  onAdd: (text: string) => void;
  onClose: () => void;
}

function AddItemDialog({ isOpen, onAdd, onClose }: IAddItemDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [text, setText] = useState('');

  // showModal() gives the backdrop, the focus trap and the Escape key for free
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // Add, Cancel, Escape and the backdrop all end in the native close event
  const handleClose = () => {
    setText('');
    onClose();
  };

  const handleSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    onAdd(text);
  };

  // A press on the backdrop has the dialog itself as target. I use mousedown and not click
  // because with click, selecting the input text and releasing outside closes the dialog.
  const handleMouseDown = (event: MouseEvent) => {
    if (event.target !== event.currentTarget) return;
    // Without this the focus doesn't go back to the Add button
    event.preventDefault();
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className="prompt"
      aria-labelledby="prompt-title"
      onClose={handleClose}
      onMouseDown={handleMouseDown}
    >
      <form className="prompt__form" onSubmit={handleSubmit}>
        <label id="prompt-title" className="prompt__title" htmlFor="prompt-input">
          Add item to list
        </label>
        <input
          id="prompt-input"
          className="prompt__input"
          type="text"
          placeholder="Type the text here..."
          autoComplete="off"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <div className="actions actions--end">
          <button className="btn btn--primary" type="submit" disabled={!text.trim()}>
            Add
          </button>
          <button className="btn" type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </dialog>
  );
}

export default AddItemDialog;
