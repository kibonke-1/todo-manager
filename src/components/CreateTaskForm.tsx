import { useState } from "react";
import type { priority, task } from "../hooks/useTask";

interface CreateTaskFormProps {
  onAddTask: (newTask: task) => void;
}

function CreateTaskForm({ onAddTask }: CreateTaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priorityLevel, setPriorityLevel] = useState<priority>("medium");

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      id: String(),
      title: title.trim(),
      description: description,
      priority: priorityLevel,
      completed: false,
    });

    setTitle("");
    setDescription("");
    setPriorityLevel("medium");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded-lg space-y-3">
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="w-full border rounded px-3 py-2"
      />
      <input
        type="text"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border rounded px-3 py-2"
      />
      <select
        value={priorityLevel}
        onChange={(e) => setPriorityLevel(e.target.value as priority)}
        className="w-full border rounded px-3 py-2"
      >
        <option value="low">Low priority</option>
        <option value="medium">Medium priority</option>
        <option value="high">High priority</option>
      </select>
      <button type="submit" className="px-4 py-2 rounded border">
        Add Task
      </button>
    </form>
  );
}

export default CreateTaskForm;