import { displayProjects } from "./displayProjects.js";
import { projects } from "./projects.js";

export function editProject() {
    let form = document.querySelector("#edit-project-form");
    let input = form.querySelector("input");
    const modal = document.querySelector("[data-modal-two]");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let newName = input.value;
        let selected = document.querySelector(".selected");
        let projectName = selected.querySelector("div").textContent
        let currProjects = projects.projectsArr;
        currProjects.forEach(proj => {
            if (proj.name === projectName) {
                proj.name = newName;
            }
        })
        let value = localStorage.getItem(projectName);
        if (value !== null) {
            localStorage.setItem(newName, value);
            localStorage.removeItem(projectName);
        }
        let updateNameOne = selected.querySelector("div");
        let updateNameTwoContainer = document.querySelector(".topbar");
        let updateNameTwo = updateNameTwoContainer.querySelector("div");
        updateNameOne.textContent = newName;
        updateNameTwo.textContent = newName;
        displayProjects();
        form.reset();
        modal.close();
    })
}