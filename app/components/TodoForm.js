import { useContext, useState } from "react";

export default function TodoForm({ setTodo, todo }) {
  const [InputTask, setInputTask] = useState({
    id: 0,
    text: "",
    date: "",
  });
  const FormTaskChange = (event) => {
    setInputTask({
      id: todo.length + 1,
      text: event,
      date: new Date().toLocaleString(),
    });
  };
  const addNewTask = (event) => {
    event.preventDefault();
    if (InputTask.text !== "") {
      setTodo([...todo, InputTask]);
      setInputTask({ id: 0, text: "", date: "" });
    }
  };

  return (
    <form onSubmit={addNewTask} className="todo-form">
      <input
        placeholder=""
        className="todo-input"
        onChange={(e) => {
          FormTaskChange(e.target.value);
        }}
        value={InputTask.text}
      ></input>
      <button type="submit" className="input-button">
        Add a task
      </button>
    </form>
  );
}
