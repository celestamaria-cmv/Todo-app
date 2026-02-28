import { useState, useEffect } from "react";  // Import React hooks
import "./Todo.css";                          // Import the CSS file
import bgImage from './assets/a_seamless_light_background_illustration_features.png'; // Import background image

function Todo() {
  // State to store the current input value
  const [task, setTask] = useState("");  

  // State to store all tasks as an array
  const [tasks, setTasks] = useState([]);  

  // useEffect runs whenever 'tasks' array changes
  useEffect(() => {
    console.log("tasks updated", tasks);  // Logs tasks to console for debugging
  }, [tasks]);  

  // Function to add a task
  const addTasks = () => {
    const trimmedTask = task.trim();      // Remove whitespace from start and end
    if (trimmedTask !== "") {             // Only add if task is not empty
      setTasks([...tasks, trimmedTask]);  // Add new task to the tasks array
      setTask("");                         // Clear the input field
    }
  };

  // Function to remove a task by its index
  const removeTask = (indexToRemove) => {
    setTasks(tasks.filter((_, index) => index !== indexToRemove)); // Keep all tasks except the one with indexToRemove
  };

  return (
    // Main container for the Todo app
    <div className="container">
      {/* App header */}
      <h1> TASKY </h1>

      {/* Description under the header */}
      <p>Plan it, do it, conquer it — YOUR DAY,YOUR WAY!</p>

      {/* Input field for new task */}
      <input
        type="text"
        value={task}                       // Controlled input: value comes from state
        onChange={(e) => setTask(e.target.value)}  // Update state when typing
        onKeyDown={(e) => {                // Listen for keyboard keys
          if (e.key === "Enter") {         // If Enter key is pressed
            addTasks();                    // Call addTasks() to add the task
          }
        }}
        placeholder="Enter task..."        // Placeholder text in input
      />

      {/* Add button */}
      <button className="add-btn" onClick={addTasks}>
        ADD
      </button>

      {/* Task list */}
      <ul>
        {tasks.map((t, index) => (       // Iterate over tasks array
          <li key={index}>               {/* Key is required by React */}
            {t}                           {/* Display the task text */}
            {/* Delete button for each task */}
            <button className="delete-btn" onClick={() => removeTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;  // Export the Todo component so it can be used elsewhere