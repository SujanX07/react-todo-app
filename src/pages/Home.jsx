import React from "react";
import Header from "../components/Header";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import FilterButtons from "../components/FilterButtons";

function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <Header />
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 mt-4">
        <TodoInput />
        <TodoList />
        <FilterButtons />
      </div>
    </div>
  );
}

export default Home;
