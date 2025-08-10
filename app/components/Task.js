export default function Task({ setTodo, todo, todos, date }) {
  const deleteTask = () => {
    const newList = todos.filter((el) => el.id != todo.id);
    setTodo(newList);
  };

  return (
    <div className={"task"}>
      <div className="task-info">
        <input type="checkbox" className="todo-checkbox" />
        <div className="task-discription">
          <p>{todo.text}</p>
          <div>{date}</div>
        </div>
      </div>
      <div>
        <button onClick={deleteTask} className="task-button">
          Dlete
        </button>
      </div>
    </div>
  );
}
