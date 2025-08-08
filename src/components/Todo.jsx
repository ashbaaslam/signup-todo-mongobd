import React, { useState, useEffect } from 'react';
import TodoItem from './TodoItem';

const TodoApp = () => {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });

  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    const trimmed = newTodo.trim();
    if (trimmed.length === 0) {
      alert("Please enter a valid task.");
      return;
    }

    const newItem = { text: trimmed, completed: false };
    setTodos([...todos, newItem]);
    setNewTodo('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  const toggleComplete = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  const deleteTodo = (index) => {
    const updated = [...todos];
    updated.splice(index, 1);
    setTodos(updated);
  };

  const filteredTodos = todos.filter(todo =>
    filter === 'all'
      ? true
      : filter === 'active'
      ? !todo.completed
      : todo.completed
  );

  return (
    <div className="todo-container">
      <h2>My Todo List</h2>
      <div className="input-group">
        <input
          type="text"
          placeholder="Add your task..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={handleKeyDown} 
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <div className="filter-buttons">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('active')}>Restore</button>
        <button onClick={() => setFilter('completed')}>Delete</button>
      </div>

      <ul className="todo-list">
        {filteredTodos.length === 0 ? (
          <p>No tasks to show.</p>
        ) : (
          filteredTodos.map((todo, index) => (
            <TodoItem
              key={index}
              todo={todo}
              onToggle={() => toggleComplete(index)}
              onDelete={() => deleteTodo(index)}
            />
          ))
        )}
      </ul>
    </div>
  );
};

export default TodoApp;