// import "./Input.css";

function Input({ text, setText, handleSubmit }) {


  const setTextF = (e)=>{
    setText(e.target.value)
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={setTextF}
        placeholder="Todo"
      />
      <button type="submit">+</button>
    </form>
  );
}

export default Input;