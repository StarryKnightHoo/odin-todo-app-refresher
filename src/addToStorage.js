import { Todo } from "./todo.js";
import { createProject } from "./project.js";

export function addToStorage(project) {
    localStorage.setItem(project.name, JSON.stringify(project.todos.map(todo => {
        todo.packForStorage();
    })));
}