import React, { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

function TodoInput() {
  const [text, setText] = useState("");
  const { addTodo } = useContext(TodoContext);

  const handleAdd = () => {
    addTodo(text);
    setText("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  return (
    <div className="flex mb-4">
      <input
        type="text"
        value={text}
        placeholder="Add a new task..."
        onChange={(e) => setText(e.target.value)}
        onKeyPress={handleKeyPress}
        className="flex-grow p-2 border border-gray-300 rounded-l-lg focus:outline-none"
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-4 rounded-r-lg hover:bg-blue-600"
      >
        Add
      </button>
    </div>
  );
}

export default TodoInput;
