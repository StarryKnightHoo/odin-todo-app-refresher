import { createProject } from "./project.js";
import { projects } from "./projects.js";
import { addToStorage } from "./addToStorage.js";
import { displayProjects } from "./displayProjects.js";

export function defaultProject() {
    const projectsDiv = document.querySelector(".projects");

    if (localStorage.length === 0) {
        let defaultPrj = createProject("Default Project");
        projects.addProject(defaultPrj);
        addToStorage(defaultPrj);
    }
    displayProjects();
}