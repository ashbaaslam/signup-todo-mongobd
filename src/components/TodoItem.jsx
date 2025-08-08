import React from 'react';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <span onClick={onToggle}>{todo.text}</span>
      <button className="delete-btn" onClick={onDelete}>❌</button>
    </li>
  );
};

export default TodoItem;