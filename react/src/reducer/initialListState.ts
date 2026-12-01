export interface IItem {
  id: number;
  text: string;
}

export interface IListState {
  items: IItem[];
  selected: number[];
  // Previous versions of items, used by undo
  history: IItem[][];
  nextId: number;
}

const initialListState: IListState = {
  items: [
    { id: 1, text: 'Item 1' },
    { id: 2, text: 'Item 2' },
    { id: 3, text: 'Item 3' },
    { id: 4, text: 'Item 4' },
  ],
  selected: [],
  history: [],
  nextId: 5,
};

export default initialListState;
