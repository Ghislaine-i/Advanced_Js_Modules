// app.js

import { addTask, removeTask, listTasks } from "./todo.js";

console.log(addTask("Buy groceries"));
console.log(addTask("Study JavaScript"));
console.log(addTask("Go to the gym"));

console.log(removeTask("Study JavaScript"));

console.log(`Tasks: ${listTasks()}`);
