import { projects } from "./projects.js";
import folderImg from "../images/folder.svg";

export function displayProjects() {
    const projectsDiv = document.querySelector(".projects");
    let projectsToDisplay = projects.projectsArr;
    
    projectsDiv.replaceChildren();
    
    projectsToDisplay.forEach(project => {
        let projectDiv = document.createElement("div");
        let btn = document.createElement("button");
        let img = document.createElement("img");
        let text = document.createElement("div");
        projectDiv.classList.add("project");
        img.setAttribute("src", folderImg);
        img.setAttribute("alt", "folder");
        text.textContent = project.name;

        projectsDiv.appendChild(projectDiv);
        projectDiv.appendChild(btn);
        btn.appendChild(img);
        btn.appendChild(text);
    })
}