import React from "react";
import { useState } from "react";

export default function Todo() {
  const [tasks, setTasks] = useState([]);  //current list of tasks
  const [taskText, setTaskText] = useState("");  //input value 
  const [filter, setFilter] = useState("all");  //current filter
  function addTask() {
    const newTask = {   
      text: taskText,
      completed: false
    };
    setTasks([...tasks, newTask]);     //copies old tasks and includes last new task at end
    setTaskText("");   //clear inputs
  }
  function completeTask(index) {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = true;
    setTasks(updatedTasks);
  }
  const completedCount = tasks.filter(task => task.completed).length;    //count and filter completed tasks
  const pendingCount = tasks.length - completedCount;    //total-completed gives us pending tasks length
  const visibleTasks = tasks.filter(task => {
    if (filter==="pending") return task.completed===false;
    if (filter==="completed") return task.completed===true;
    return true;
  });
  return (
    <div>
        <h2 style={{color:'red'}}>Todo List</h2>
      <h3>
        Pending: {pendingCount} ||  Completed: {completedCount}
      </h3>
      <input
        type="text" placeholder="Enter task" value={taskText} onChange={(e) => setTaskText(e.target.value)}
      />
      <button onClick={addTask}>+</button>
      <ul>
        {visibleTasks.map((task, index) => (
          <li key={index}>
            {task.text}
            {!task.completed && (
              <button onClick={() => completeTask(index)}>
                Completed
              </button>
            )}
            {task.completed && <span> Done</span>}
          </li>
        ))}
      </ul>
      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>
    </div>
  );
}

