import React, { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

function TodoItem({ todo }) {
  const { toggleTodo, deleteTodo, editTodo } = useContext(TodoContext);
  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);

  const handleSave = () => {
    editTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <div className="flex justify-between items-center bg-gray-50 border border-gray-200 p-3 rounded-lg shadow-sm mb-2">
      {isEditing ? (
        <input
          className="flex-grow border rounded p-1 mr-2"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={handleSave}
          autoFocus
        />
      ) : (
        <span
          className={`flex-grow cursor-pointer ${
            todo.done ? "line-through text-gray-400" : ""
          }`}
          onClick={() => toggleTodo(todo.id)}
        >
          {todo.text}
        </span>
      )}

      <div className="flex space-x-2">
        <button
          className="text-blue-500 hover:text-blue-700"
          onClick={() => setIsEditing(!isEditing)}
        >
          ✏️
        </button>
        <button
          className="text-red-500 hover:text-red-700"
          onClick={() => deleteTodo(todo.id)}
        >
          ❌
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
