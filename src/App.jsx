import { useState } from "react";
import "./App.css";
import Input from "./components/Input/Input";
import Check from "./components/Check/Check";
import Edit from "./components/Edit/Edit";
import Delete from "./components/Delete/Delete";

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Dars", isCompleted: false },
    { id: 2, text: "Nonushta", isCompleted: false },
    { id: 3, text: "Uxlash", isCompleted: false },
  ]);
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text, isCompleted: false }]);

    setText("");
  };

  const IsCompleted = (id) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ));
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map((todo) =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  return (
    <div className="container">
      <h1>ToDo App</h1>
      <Input text={text} setText={setText} handleSubmit={handleSubmit} />
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <Check todo={todo} IsCompleted={IsCompleted} />
            <span
              className="todo-text"
              style={{ textDecoration: todo.isCompleted ? "line-through" : "none" }}
            >
              {todo.text}
            </span>
            <div className="action-icons">
              <Edit todo={todo} editTodo={editTodo} />
              <Delete todo={todo} removeTodo={removeTodo} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}