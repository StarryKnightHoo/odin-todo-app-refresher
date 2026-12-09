import { projects } from "./projects.js";
import checkboxImg from "../images/checkbox-blank-outline.svg"

export function displayTodos() {
    let selected = document.querySelector(".selected");
    let projectName = selected.querySelector("div").value
    let projectList = projects.projectsArr;
    projectList.forEach(prj => {
        if (prj.name === projectName) {
            todosToDisplay = prj.todos;
            todosToDisplay.forEach(todo => {
                let todosContainer = document.querySelector(".todos");
                let todosDiv = document.createElement("div");
                let buttonContainer = document.createElement("div");
                let button = document.createElement("button");
                let image = document.createElement("img");
                let textDiv = document.createElement("div")

                todosDiv.classList.add("todo");
                button.classList.add("checkbox");
                image.classList.add("checkbox-image");

                image.setAttribute("src", checkboxImg);
                image.setAttribute("alt", "checkbox");
                textDiv.textContent = todo.title;

                todosContainer.appendChild(todosDiv);
                todosDiv.appendChild(buttonContainer);
                buttonContainer.appendChild(button);
                buttonContainer.appendChild(textDiv);
                button.appendChild(image);
            })
        }
    })
}