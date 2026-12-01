import { useState } from 'react';
import useList from './hooks/useList';
import Layout from './components/Layout';
import ItemList from './components/ItemList';
import ListActions from './components/ListActions';
import AddItemDialog from './components/AddItemDialog';

function App() {
  const { items, selected, canUndo, addItem, toggleItem, deleteItems, undo } = useList();
  const [isAdding, setIsAdding] = useState(false);

  const handleAdd = (text: string) => {
    addItem(text);
    setIsAdding(false);
  };

  return (
    <>
      <Layout>
        <ItemList items={items} selected={selected} onToggle={toggleItem} onDelete={deleteItems} />
        <ListActions
          canUndo={canUndo}
          canDelete={selected.length > 0}
          onUndo={undo}
          onDelete={() => deleteItems(selected)}
          onAdd={() => setIsAdding(true)}
        />
      </Layout>

      <AddItemDialog isOpen={isAdding} onAdd={handleAdd} onClose={() => setIsAdding(false)} />
    </>
  );
}

export default App;
