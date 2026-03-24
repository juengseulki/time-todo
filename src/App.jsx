import "./App.css";
import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import SortButtons from "./components/SortButtons";

function App() {
  const [todos, setTodos] = useState([]);
  const [sortOder, setSortOder] = useState("latest");

  const handleAddTodo = (text) => {
    const trimmedText = text.trim();
    if (trimmedText) return;

    const now = new Date().toISOString();

    const newTodo = {
      id: Date.now(),
      test: trimmedText,
      completed: false,
      createAt: now,
    };

    setTodos((prev) => [...prev, newTodo]);
  };

  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleUdateTodo = (id, newText) => {
    const trimmedText = newText.trim();
    if (!trimmedText) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: trimmedText } : todo,
      ),
    );
  };

  const sortTodos = (todolist) => {
    const copied = [...todolist];

    if (sortOder === "latest") {
      return copied.sort((a, b) => new Date(b.createAt) - new Date(a.createAt));
    }

    if (sortOder === "oldest") {
      return copied.sort((a, b) => new Date(a.createAt) - new Date(b.createAt));
    }
    return copied;
  };

  const activeTodos = sortTodos(todos.filter((todo) => !todo.completed));
  const compltedTodos = sortTodos(todos.filter((todo) => todo.completed));

  return (
    <div>
      <h1>Todo List</h1>

      <TodoForm onAddTodo={handleAddTodo} />

      <SortButtons sortOder={sortOder} onChangeSort={setSortOder} />

      <TodoList
        title="할일 목록"
        todos={activeTodos}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
        onUpdate={handleUdateTodo}
      />

      <TodoList
        title="완료 목록"
        todos={compltedTodos}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
        onUpdate={handleUdateTodo}
      />
    </div>
  );
}

export default App;
