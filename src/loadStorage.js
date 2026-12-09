import { createProject } from "./project.js";
import { Todo } from "./todo.js";
import { displayProjects } from "./displayProjects.js";
import { projects } from "./projects.js";
import { addToStorage } from "./addToStorage.js";
import { checkTodo } from "./checkTodo.js";

export function loadStorage() {
    for (let i = 0; i < localStorage.length; i++) {
       let key = localStorage.key(i);
       let project = createProject(key);
       let todos = JSON.parse(localStorage.getItem(key));
       todos.forEach(todo => {
        let todoToAdd = new Todo(todo[0], todo[1], todo[2], todo[3]);
        project.addTodo(todoToAdd);
       });
       projects.addProject(project);
       addToStorage(project);
    }

    displayProjects();
}
