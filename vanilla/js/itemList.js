function createItem(item) {
  const li = document.createElement('li');
  li.className = 'list__item';
  li.dataset.id = item.id;
  li.tabIndex = 0;
  li.setAttribute('role', 'option');
  // textContent so the text typed by the user is never read as HTML
  li.textContent = item.text;
  return li;
}

function getItemId(event) {
  const item = event.target.closest('.list__item');
  return item ? Number(item.dataset.id) : null;
}

// The list of items. It draws them and tells the clicks and the keys with onToggle and onDelete
export function createItemList({ onToggle, onDelete }) {
  const list = document.getElementById('list');
  let renderedItems = null;
  // The last selection drawn, the Delete key needs it
  let renderedSelected = [];

  list.addEventListener('click', (event) => {
    const id = getItemId(event);
    if (id) onToggle(id);
  });

  list.addEventListener('dblclick', (event) => {
    const id = getItemId(event);
    if (id) onDelete([id]);
  });

  list.addEventListener('keydown', (event) => {
    const id = getItemId(event);
    if (!id) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggle(id);
    }
    // On Mac keyboards the delete key sends Backspace
    if (event.key === 'Delete' || event.key === 'Backspace') onDelete(renderedSelected);
  });

  function render(items, selected) {
    // Rebuild the list only when items has changed. Selecting an item keeps the same nodes,
    // because if they are replaced between the two clicks the double click stops working.
    if (items !== renderedItems) {
      list.replaceChildren(...items.map(createItem));
      renderedItems = items;
    }
    for (const li of list.children) {
      li.setAttribute('aria-selected', selected.includes(Number(li.dataset.id)));
    }
    renderedSelected = selected;
  }

  function scrollToEnd() {
    list.scrollTop = list.scrollHeight;
  }

  return { render, scrollToEnd };
}
