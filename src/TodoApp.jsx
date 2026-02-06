import React, { useState } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import { v4 as uuidv4 } from "uuid";

function TodoApp() {
  let [todos, SetTodos] = useState([{ task: "sample task", id: uuidv4() }]);
  let [newTodo, SetNewtodo] = useState("");

  // ----------------Adding----------------
  let addNewTask = () => {
    SetTodos((prevTodos) => {
      return [...prevTodos, { task: newTodo, id: uuidv4() }];
    });
    SetNewtodo("");
  };

  let updateTodoValue = (event) => {
    SetNewtodo(event.target.value);
  };
  // ----------------deletng----------------
  let deleteTodo = (id) => {
    SetTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));
  };

  return (
    <div>
      <TodoInput
        newTodo={newTodo}
        updateTodoValue={updateTodoValue}
        addNewTask={addNewTask}
      />

      <br />

      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
}

export default TodoApp;
