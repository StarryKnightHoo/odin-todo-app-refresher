import { displayProjects } from "./displayProjects.js";
import { newProjects } from "./newProjects.js";
import { selectProject } from "./selectProject.js";

export const projects = (function() {
    let projectsArr = [];

    return {
        get projectsArr() {
            return [...projectsArr];
        },
        addProject(project) {
            projectsArr.push(project);
            displayProjects();
            selectProject();
        },
        deleteProject(project) {
            let index = projectsArr.indexOf(project);
            if (index === -1) {
                alert("Please remove a valid project")
                return
            }
            projectsArr.splice(index, 1);
            displayProjects();
        }
    }
})();