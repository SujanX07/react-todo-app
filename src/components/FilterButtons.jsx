import React, { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

function FilterButtons() {
  const { setFilter, filter } = useContext(TodoContext);

  const filters = [
    { name: "All", value: "all" },
    { name: "Active", value: "active" },
    { name: "Completed", value: "completed" },
  ];

  return (
    <div className="flex justify-center mt-4 space-x-3">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          className={`px-3 py-1 rounded-lg text-sm font-medium ${
            filter === f.value
              ? "bg-blue-500 text-white"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          {f.name}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
