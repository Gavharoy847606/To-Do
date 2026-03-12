import "./Delete.css";

function Delete({ todo, removeTodo }) {
  return (
    <button
      className="icon delete-icon"
      title="O'chirish"
      onClick={() => removeTodo(todo.id)}
    >
      🗑
    </button>
  );
}


export default Delete;