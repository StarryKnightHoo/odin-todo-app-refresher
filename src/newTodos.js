import { Todo } from "./todo.js";
import { projects } from "./projects.js";
import { addToStorage } from "./addToStorage.js";
import { displayTodos } from "./displayTodos.js";
import { checkTodo } from "./checkTodo.js";

export function newTodos() {
    let form = document.querySelector("#add-modal-form");
        const modal = document.querySelector("[data-modal-five]");
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            let inputName = form.querySelector('input[name="todo-title"]').value;
            let inputDesc = form.querySelector("textarea").value;
            let inputDate = form.querySelector('input[name="todo-due-date"]').value;
            let inputPriority = form.querySelector('input[name="priority"]:checked').value;
            let newTodo = new Todo(inputName, inputDesc, inputDate, inputPriority);

            let selected = document.querySelector(".selected");
            let projectName = selected.querySelector("div").textContent
            let projectList = projects.projectsArr;
            projectList.forEach(prj => {
                if (prj.name === projectName) {
                    prj.addTodo(newTodo);
                    addToStorage(prj);
                }
            })

            displayTodos();
            form.reset();
            modal.close();
        })
}