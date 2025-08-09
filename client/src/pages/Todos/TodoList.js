

import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { getErrorMessage } from "../../Utils/getErrorMessage"; // ✅ correct path
import TodoServices from "../../Services/TodoServices"; // ✅ check spelling and export

const Todolist = () => {
  const [task, setTask] = useState("");

  const handleCreateTask = async () => {
    try {
      if (!task.trim()) {
        return toast.error("Please enter a task");
      }

      await TodoServices.createTodo({ title: task });
      toast.success("Task created!");
      setTask("");
    } catch (err) {
      // toast.error(getErrorMessage(err)); // ✅ FIXED
      toast.error(getErrorMessage(err)); // ✅ Use this instead

      console.error("Create Task Error:", err);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={task}
        placeholder="Enter task"
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={handleCreateTask}>Add Task</button>
    </div>
  );
};

export default Todolist;

