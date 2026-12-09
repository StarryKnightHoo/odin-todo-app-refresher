import { projects } from "./projects.js";
import { removeProjectStorage } from "./removeProjectStorage.js";

export function deleteProject() {
    let deleteBtn = document.querySelector(".delete-proj");
    const modal = document.querySelector("[data-modal-four]");
    deleteBtn.addEventListener("click", () => {
        let selected = document.querySelector(".selected");
        let projectName = selected.querySelector("div").textContent
        let currProjects = projects.projectsArr;
        currProjects.forEach(proj => {
            if (proj.name === projectName) {
                projects.deleteProject(proj);
                removeProjectStorage(proj);
            }
        })
        let previousSibling = selected.previousElementSibling;
        let updateBar = document.querySelector(".topbar");
        let updateBarDiv = updateBar.querySelector("div");
        let form = document.querySelector("#edit-project-form");
        let input = form.querySelector("input");
        if (previousSibling !== null) {
            previousSibling.classList.add("selected");
            previousSibling.querySelector("img").classList.add("selected");
            updateBarDiv.textContent = previousSibling.querySelector("div").textContent;
            input.setAttribute("placeholder", updateBarDiv.textContent);
        } else if (selected.nextElementSibling !== null) {
            selected.nextElementSibling.classList.add("selected");
            selected.nextElementSibling.querySelector("img").classList.add("selected");
            updateBarDiv.textContent = selected.nextElementSibling.querySelector("div").textContent;
            input.setAttribute("placeholder", updateBarDiv.textContent);
        } else {
            updateBarDiv.textContent = "No More Projects!";
            input.setAttribute("placeholder", "");
        }
        selected.remove();
        modal.close();
    })
}