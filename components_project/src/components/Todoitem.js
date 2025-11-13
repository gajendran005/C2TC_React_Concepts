import React from 'react';

function TodoItem({ todo }) {
  return (
    <div 
      style={{
        border: '1px solid #ddd',
        padding: '15px',
        margin: '10px auto',
        width: '300px',
        borderRadius: '5px',
        backgroundColor: todo.completed ? '#f5ca55ff' : '#90f38bff'
      }}
    >
      <h3>{todo.title}</h3>
      <p>Status: {todo.completed ? "Completed ✅" : "Pending ⏳"}</p>
    </div>
  );
}

export default TodoItem;