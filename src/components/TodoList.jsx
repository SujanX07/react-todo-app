import React, { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";

function TodoList() {
  const { filteredTodos } = useContext(TodoContext);

  if (filteredTodos.length === 0) {
    return (
      <div className="text-center text-gray-400 py-6">
        <img
          src="/empty-state.svg"
          alt="Empty"
          className="mx-auto w-24 mb-2 opacity-70"
        />
        <p>No tasks yet. Add one above! 🚀</p>
      </div>
    );
  }

  return (
    <div className="mb-4">
      {filteredTodos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

export default TodoList;
