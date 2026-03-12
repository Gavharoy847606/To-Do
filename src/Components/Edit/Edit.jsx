import { useState } from "react";
import "./Edit.css";

function Edit({ todo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      editTodo(todo.id, editText);
    }
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="edit-container">
        <input
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          autoFocus
        />
        <button onClick={handleSave}>✔</button>
      </div>
    );
  }

  return (
    <button
      className="icon edit-icon"
      title="Tahrirlash"
      onClick={() => setIsEditing(true)}
    >
      ✏️
    </button>
  );
}


export default Edit;