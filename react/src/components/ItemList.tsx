import { useEffect, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import type { IItem } from '../reducer/initialListState';

interface IItemListProps {
  items: IItem[];
  selected: number[];
  onToggle: (id: number) => void;
  onDelete: (ids: number[]) => void;
}

function ItemList({ items, selected, onToggle, onDelete }: IItemListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const lastId = items.at(-1)?.id;

  // Scroll down so the item that was just added is visible
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [lastId]);

  const handleKeyDown = (event: KeyboardEvent, id: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggle(id);
    }
    // On Mac keyboards the delete key sends Backspace
    if (event.key === 'Delete' || event.key === 'Backspace') onDelete(selected);
  };

  return (
    <ul ref={listRef} className="list" role="listbox" aria-label="Items" aria-multiselectable="true">
      {items.map((item) => (
        <li
          key={item.id}
          className="list__item"
          role="option"
          aria-selected={selected.includes(item.id)}
          tabIndex={0}
          onClick={() => onToggle(item.id)}
          onDoubleClick={() => onDelete([item.id])}
          onKeyDown={(event) => handleKeyDown(event, item.id)}
        >
          {item.text}
        </li>
      ))}
    </ul>
  );
}

export default ItemList;
