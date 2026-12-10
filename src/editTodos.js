import { projects } from "./projects.js";
import { addToStorage } from "./addToStorage.js";

export function editTodos(btn, todo) {
    let form = document.querySelector("#edit-modal-form");
    const modal = document.querySelector("[data-modal-six]");
    let inputName = form.querySelector('input[name="edit-todo-title"]');
    let inputDesc = form.querySelector("textarea");
    let inputDate = form.querySelector('input[name="edit-todo-due-date"]');
    let inputPriority;
   
    inputName.setAttribute("placeholder", todo.title);
    inputDesc.setAttribute("placeholder", todo.description);
    inputDate.setAttribute("placeholder", todo.dueDate);
    if (todo.priority === "High") {
        inputPriority = form.querySelector('input[name="edit-priority"][value="High"]');
        inputPriority.checked = true;
    } else if (todo.priority === "Medium") {
        inputPriority = form.querySelector('input[name="edit-priority"][value="Medium"]');
        inputPriority.checked = true;
    } else if (todo.priority === "Low") {
        inputPriority = form.querySelector('input[name="edit-priority"][value="Low"]');
        inputPriority.checked = true;
    }

    btn.addEventListener("click", () => {
        modal.showModal();
    })

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            let newName = inputName.value;
            let newDesc = inputDesc.value;
            let newDate = inputDate.value;
            let newPriority = form.querySelector('input[name="edit-priority"]:checked');

            todo.title = newName;
            todo.description = newDesc;
            todo.dueDate = newDate;
            todo.priority = newPriority;
            let selected = document.querySelector(".selected");
            let projectName = selected.querySelector("div").textContent
            let projectList = projects.projectsArr;
            projectList.forEach(prj => {
                if (prj.name === projectName) {
                    addToStorage(prj);
                }
            })
            form.reset();
            modal.close();
        })
}