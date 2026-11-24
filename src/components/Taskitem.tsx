import React, { useState } from "react";
import type { priority, task } from "../hooks/useTask";

interface TaskItemProps {
  task: task;
  onToggleComplete: (id: string) => void;
  onUpdateTask: (updatedTask: task) => void;
  onDeleteTask: (id: string) => void;
}

function TaskItem({
  task,
  onToggleComplete,
  onUpdateTask,
  onDeleteTask,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description ?? "");
  const [editPriority, setEditPriority] = useState<priority>(task.priority);

  const handleStartEdit = () => {
    setEditTitle(task.title);
    setEditDescription(task.description ?? "");
    setEditPriority(task.priority);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleSave = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editTitle.trim()) return;

    onUpdateTask({
      ...task,
      title: editTitle.trim(),
      description: editDescription.trim() || undefined,
      priority: editPriority,
    });
    setIsEditing(false);
  };

  return (
    <div className="p-4 border rounded-lg">
      {isEditing ? (
        <form onSubmit={handleSave} className="space-y-3">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            required
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value as priority)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="low">Low priority</option>
            <option value="medium">Medium priority</option>
            <option value="high">High priority</option>
          </select>
          <div className="flex gap-2">
            <button type="submit" className="px-4 py-1.5 rounded border">
              Save
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="px-4 py-1.5 rounded border"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggleComplete(task.id)}
              className="mt-1"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className={task.completed ? "line-through text-gray-400" : "font-medium"}>
                  {task.title}
                </span>
                <span className="text-xs px-2 py-0.5 rounded border">
                  {task.priority}
                </span>
              </div>
              {task.description && (
                <p className="text-sm text-gray-500 mt-1">{task.description}</p>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleStartEdit}
              className="px-3 py-1 rounded border text-sm"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDeleteTask(task.id)}
              className="px-3 py-1 rounded border text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskItem;