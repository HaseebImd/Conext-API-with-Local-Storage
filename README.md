# React Todo App: Context API + Local Storage

This project is a beautiful Todo application built with React. It demonstrates key concepts such as global state management using Context API and persistent data storage using the browser's local storage.

## Features
- **Add Todo:** Create new todo items.
- **Edit Todo:** Update the text of existing todos.
- **Delete Todo:** Remove todos from the list.
- **Mark as Completed:** Use a checkbox to mark todos as completed. Completed todos are styled with a line-through and a different background color.
- **Persistent Storage:** Todos are saved in local storage, so your list remains after refreshing or reopening the browser.

## Concepts Demonstrated
- **React Context API:** For global state management of todos and actions.
- **Local Storage:** For persisting todos between sessions.
- **Functional Components & Hooks:** useState, useEffect, useContext.
- **Component-based Architecture:** Separation of concerns for maintainability.
- **Modern UI:** Clean, responsive design with custom CSS.

## How to Run
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:5173](http://localhost:5173) in your browser.

## What to Push to GitHub
- All source code in the `src/` folder (including `contexts/TodoContext.jsx`, `TodoApp.jsx`, and CSS files)
- Project configuration files (`package.json`, `vite.config.js`, etc.)
- This `README.md`

## Folder Structure
```
src/
  App.jsx
  TodoApp.jsx
  TodoApp.css
  contexts/
    TodoContext.jsx
  ...
```


