const API_BASE_URL = 'https://localhost:7097/api/ToDoItems';

export const getToDoItems = async () => {
    try {
      const response = await fetch(API_BASE_URL);
      const toDoItems = await response.json();
      return toDoItems;
    } catch (error) {
      console.error('Failed to fetch to-do items:', error);
      return [];
    }
};

export const addToDoItem = async (name) => {
    try {
      await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, isComplete: false })
      });
    } catch (error) {
      console.error('Failed to add to-do item:', error);
    }
};

export const updateToDoItem = async (item) => {
    try {
      await fetch(`${API_BASE_URL}/${item.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(item),
      });
    } catch (error) {
      console.error('Failed to update to-do item:', error);
    }
};

export const deleteToDoItem = async (id) => {
    try {
      await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({id}),
      });
    } catch (error) {
      console.error('Failed to delete to-do item:', error);
    }
};