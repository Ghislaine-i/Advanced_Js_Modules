// todo.js

import { tasks } from "./storage.js";

export const addTask = (task) => {
    tasks.push(task);
    return `${task} added.`;
};

export const removeTask = (task) => {
    const index = tasks.indexOf(task);

    if (index === -1) {
        return `Task "${task}" not found.`;
    }

    tasks.splice(index, 1);
    return `Task "${task}" removed.`;
};

export const listTasks = () => {
    return tasks.length
        ? tasks.join(", ")
        : "No tasks available.";
};
