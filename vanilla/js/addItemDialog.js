// The dialog to write a new item. It gives the text with onAdd and knows nothing about the list
export function createAddItemDialog({ onAdd }) {
  const dialog = document.getElementById('prompt');
  const form = document.getElementById('prompt-form');
  const input = document.getElementById('prompt-input');
  const addButton = document.getElementById('prompt-add');
  const cancelButton = document.getElementById('prompt-cancel');

  input.addEventListener('input', () => {
    addButton.disabled = !input.value.trim();
  });

  // method="dialog" closes the dialog when the form is submitted
  form.addEventListener('submit', () => onAdd(input.value));

  cancelButton.addEventListener('click', () => dialog.close());

  // A press on the backdrop has the dialog itself as target. I use mousedown and not click
  // because with click, selecting the input text and releasing outside closes the dialog.
  dialog.addEventListener('mousedown', (event) => {
    if (event.target !== dialog) return;
    // Without this the focus doesn't go back to the Add button
    event.preventDefault();
    dialog.close();
  });

  function open() {
    input.value = '';
    addButton.disabled = true;
    dialog.showModal();
  }

  return { open };
}
