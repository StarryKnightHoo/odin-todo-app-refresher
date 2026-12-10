import { createProject } from "./project.js";
import { addToStorage } from "./addToStorage.js";
import { displayTodos } from "./displayTodos.js";

export function deleteTodos(btn, project, todo) {
    btn.addEventListener("click", () => {
        project.deleteTodo(todo);
        addToStorage(project);
        displayTodos();
    });
}