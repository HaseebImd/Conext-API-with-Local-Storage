import React from "react";
import { TodoProvider } from "./contexts/TodoContext.jsx";
import TodoApp from "./TodoApp";
import "./App.css";

function App() {
  return (
    <TodoProvider>
      <TodoApp />
    </TodoProvider>
  );
}

export default App;
