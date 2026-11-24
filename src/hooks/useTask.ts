import { useState } from "react";

export type priority = "low" | "medium" | "high";

export interface task {
    id: string;
    title: string;
    description?: string;
    priority: priority;
    completed: boolean;
}

function useTasks() {
    const [tasks, settasks] = useState<task[]>([]);

    const addtask = (newtask: task) => {
        settasks((prev) => [...prev, newtask]);
    };

    const toggleComplete = (id: string) => {
        settasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const updatetask = (updatedtask: task) => {
        settasks((prev) =>
            prev.map((task) => (task.id === updatedtask.id ? updatedtask : task))
        );
    };

    const deletetask = (id: string) => {
        settasks((prev) => prev.filter((task) => task.id !== id));
    };

    return {
        tasks,
        addtask,
        toggleComplete,
        updatetask,
        deletetask,
    };
}

export default useTasks;