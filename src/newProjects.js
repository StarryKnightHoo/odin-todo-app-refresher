import { createProject } from "./project.js";
import { projects } from "./projects.js";
import { addToStorage } from "./addToStorage.js";
import { add } from "date-fns";

export function newProjects(project) {
    let form = document.querySelector("#new-project-form");
    let input = form.querySelector("input");
    const modal = document.querySelector("[data-modal]");
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        let projectName = input.value;
        let newProject = createProject(projectName);
        addToStorage(newProject);
        projects.addProject(newProject);
        form.reset();
        modal.close();
    })
}