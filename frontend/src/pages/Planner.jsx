import { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "../services/api";

const Planner = () => {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: "", week: 1 });

  // Load tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newTask.title) return;
    try {
      const res = await addTask(newTask);
      setTasks([...tasks, res.data]);
      setNewTask({ title: "", week: 1 });
    } catch (err) {
      console.error("Error adding task:", err.response?.data || err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const handleToggle = async (task) => {
    try {
      const res = await updateTask(task._id, {
        ...task,
        completed: !task.completed,
      });
      setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)));
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">12 Week Planner</h2>

      {/* Add Task Form */}
      <form onSubmit={handleAdd} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Task title"
          value={newTask.title}
          onChange={(e) =>
            setNewTask({ ...newTask, title: e.target.value })
          }
          className="p-2 border rounded w-1/2"
        />
        <select
          value={newTask.week}
          onChange={(e) =>
            setNewTask({ ...newTask, week: Number(e.target.value) })
          }
          className="p-2 border rounded"
        >
          {Array.from({ length: 12 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              Week {i + 1}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </form>

      {/* Task List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="p-4 border rounded shadow">
            <h3 className="text-xl font-semibold mb-2">Week {i + 1}</h3>
            <ul className="space-y-2">
              {tasks
                .filter((task) => task.week === i + 1)
                .map((task) => (
                  <li
                    key={task._id}
                    className="flex justify-between items-center bg-gray-100 p-2 rounded"
                  >
                    <span
                      onClick={() => handleToggle(task)}
                      className={`cursor-pointer ${
                        task.completed ? "line-through text-gray-500" : ""
                      }`}
                    >
                      {task.title}
                    </span>
                    <button
                      onClick={() => handleDelete(task._id)}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Planner;
