"use client";

import React, { use, useState } from "react";
import Task from "./components/Task";
import TodoForm from "./components/TodoForm";
import Header from "./components/Header";

export default function Home() {
  const [todo, setTodo] = useState([
    { id: 1, text: "Покормить кота", date: "10.08.2025, 00:23:04" },
    { id: 2, text: "Доделать to-do list", date: "10.08.2025, 00:23:21" },
  ]);
  const CheackTask = () => {};
  return (
    <div>
      <Header />
      <TodoForm setTodo={setTodo} todo={todo} />
      <div className="tasks-container">
        {todo.map((el) => {
          return (
            <Task
              todo={el}
              key={el.id}
              setTodo={setTodo}
              todos={todo}
              date={el.date}
            />
          );
        })}
      </div>
    </div>
  );
}
