import React from "react";

function TodoList({ todos , deleteTodo}) {
  return (
    <div className="li">
      <h3>Todolist</h3>
      <ul style={{display:"flex",flexWrap:"wrap",justifyContent:"space-evenly"}}>
        {todos.map((todo) => (
          <li   key={todo.id} >
            {" "}
            <span>{todo.task} </span> 
            &nbsp;  
            
            <button onClick={()=>deleteTodo(todo.id)} >done</button>
          </li>
        ))}
        
      </ul>
    </div>
  );
}

export default TodoList;
