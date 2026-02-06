import React from "react";


function TodoInput({ newTodo, updateTodoValue, addNewTask }) {
    return (
        <div>
            <h1>TODO APP</h1>
            <div style={{display:"flex", justifyContent:"center",alignItems:"center"}}>
                <input style={{height:"30px", width:"400px",borderRadius:"14px"}}
            className="input"
                type="text"
                placeholder="add a task" 
                value={newTodo}
                onChange={updateTodoValue}
            />&nbsp; &nbsp; 
            <button  style={{height:"30px", borderRadius:"14px",display:"flex", justifyContent:"center",alignItems:"center"}} onClick={addNewTask}>Add</button>
            </div>
        </div>
    );
}

export default TodoInput;
