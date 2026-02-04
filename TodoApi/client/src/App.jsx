import { useEffect, useState } from 'react';
import { FormControl, InputLabel, FilledInput, Box, Button } from '@mui/material';
import { getToDoItems, addToDoItem, updateToDoItem, deleteToDoItem } from './services';
import { Items } from './Items';
import './App.css';

export const App = () => {
  const [toDoItems, setToDoItems] = useState([]);
  const [newItemName, setNewItemName] = useState('');

  useEffect(() => {
    getToDoItems().then(toDoItems => setToDoItems(toDoItems));
  }, []);

  const handleChange = (event) => {
    setNewItemName(event.target.value);
  };

  const handleSubmit = async () => {
    await addToDoItem(newItemName);
    const updatedToDoItems = await getToDoItems();
    setToDoItems(updatedToDoItems);
    setNewItemName('');
  };

  const handleCompleteChange = async (event, id) => {
    const item = toDoItems.find(item => item.id === id);
    await updateToDoItem({ ...item, isComplete: event.target.checked });
    const updatedToDoItems = await getToDoItems();
    setToDoItems(updatedToDoItems);
  };

  const handleDelete = async (id) => {
    await deleteToDoItem(id);
    const updatedToDoItems = await getToDoItems();
    setToDoItems(updatedToDoItems);
  };

  const openItems = toDoItems.filter(item => !item.isComplete);
  const completedItems = toDoItems.filter(item => item.isComplete);

  return (
    <>
      <h1>To-Do List</h1>
      <Box component="form" onSubmit={handleSubmit} sx={{ display: 'grid' }}>
        <FormControl variant="outlined">
          <InputLabel htmlFor="component-filled">New Item</InputLabel>
          <FilledInput id="component-filled" value={newItemName} onChange={handleChange} label="New Item" />
        </FormControl>
        <Button type="submit" variant="contained" color="primary" sx={{ mt: 1 }}>
          Add
        </Button>
      </Box>
      <h2>Open Items</h2>
        <Items itemList={openItems} handleCompleteChange={handleCompleteChange} handleDelete={handleDelete} />
      <h2>Completed Items</h2>
        <Items itemList={completedItems} handleCompleteChange={handleCompleteChange} handleDelete={handleDelete} />
    </> 
  );
};
