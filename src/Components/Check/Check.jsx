import "./Check.css";

function Check({ todo, IsCompleted }) {
  return (
    <button
      className="check-btn"
      onClick={() => IsCompleted(todo.id)}
    >
      {todo.isCompleted ? "✓" : "○"}
    </button>
  );
}

export default Check;