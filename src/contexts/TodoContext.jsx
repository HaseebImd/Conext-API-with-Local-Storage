import React, { createContext, useContext, useEffect, useState } from 'react';

const TodoContext = createContext();

export const useTodos = () => useContext(TodoContext);

const LOCAL_STORAGE_KEY = 'todos';

// Initialize state from localStorage directly
const getInitialTodos = () => {
  const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState(getInitialTodos);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, text: newText } : todo));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  return (
    <TodoContext.Provider value={{ todos, addTodo, editTodo, deleteTodo, toggleComplete }}>
      {children}
    </TodoContext.Provider>
  );
};
