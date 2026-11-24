import useTasks from "../hooks/useTask";
import CreateTaskForm from "./CreateTaskForm";
import TaskItem from "./Taskitem";

interface DashboardProps {
  onLogout?: () => void;
}

function Dashboard({ onLogout }: DashboardProps) {
  const { tasks, addtask, toggleComplete, updatetask, deletetask } = useTasks();

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Your Tasks</h1>
        <button
          type="button"
          onClick={() => onLogout?.()}
          className="px-4 py-2 rounded border border-blue-600 text-black hover:bg-blue-600 hover:text-white hover:underline transition-colors"
        >
          Log out
        </button>
      </header>

      <CreateTaskForm onAddTask={addtask} />

      <div className="space-y-3">
        {tasks.map((taskItem) => (
          <TaskItem
            key={taskItem.id}
            task={taskItem}
            onToggleComplete={toggleComplete}
            onUpdateTask={updatetask}
            onDeleteTask={deletetask}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;