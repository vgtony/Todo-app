import "./App.css";

const tasks = [];
const taskTitle = "";
const taskNotes = "";

const addTask = () => {
  const newTask = {
    title: taskTitle,
    notes: taskNotes,
  };
  tasks.push(newTask);
};

function App() {
  return (
    <div>
      <input value={taskTitle} type="text" placeholder="Add a task title..." />
      <textarea
        value={taskNotes}
        placeholder="Add a task description..."
      ></textarea>
      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

export default App;
