import { projects } from "./projects.js";
import checkboxImg from "../images/checkbox-blank-outline.svg";
import checkedCheckbox from "../images/checkbox-marked-outline.svg";
import pencilImg from "../images/pencil-svgrepo-com.svg";
import trashImg from "../images/trash-can-outline.svg";

export function displayTodos() {
    let selected = document.querySelector(".selected");
    let projectName = selected.querySelector("div").textContent;
    let projectList = projects.projectsArr;
    let todosContainer = document.querySelector(".todos");

    todosContainer.replaceChildren();
    projectList.forEach(prj => {
        if (prj.name === projectName) {
            let todosToDisplay = prj.todos;
            todosToDisplay.forEach(todo => {
                let todosDiv = document.createElement("div");
                let buttonContainer = document.createElement("div");
                let button = document.createElement("button");
                let image = document.createElement("img");
                let textDiv = document.createElement("div");
                let toolButtons = document.createElement("div");
                let editTodoBtn = document.createElement("button");
                let editImage = document.createElement("img");
                let deleteTodoBtn = document.createElement("button");
                let deleteImage = document.createElement("img");

                todosDiv.classList.add("todo");
                button.classList.add("checkbox");
                image.classList.add("checkbox-image");

                image.setAttribute("src", checkboxImg);
                image.setAttribute("alt", "checkbox");
                editImage.setAttribute("src", pencilImg)
                editImage.setAttribute("alt", "pencil")
                deleteImage.setAttribute("src", trashImg)
                deleteImage.setAttribute("alt", "trashcan")
                editTodoBtn.setAttribute("data-open-modal-six", "");
                deleteTodoBtn.setAttribute("data-open-modal-seven", "");
                textDiv.textContent = todo.title;

                todosContainer.appendChild(todosDiv);
                todosDiv.appendChild(buttonContainer);
                buttonContainer.appendChild(button);
                buttonContainer.appendChild(textDiv);
                button.appendChild(image);
                todosDiv.appendChild(toolButtons);
                toolButtons.appendChild(editTodoBtn);
                toolButtons.appendChild(deleteTodoBtn);
                editTodoBtn.appendChild(editImage);
                deleteTodoBtn.appendChild(deleteImage);

                
                button.addEventListener("click", () => {
                    todosDiv.classList.toggle("done");
                    if (todosDiv.classList.contains("done")) {
                        image.setAttribute("src", checkedCheckbox);
                        image.setAttribute("alt", "checked checkbox");
                        } else {
                            image.setAttribute("src", checkboxImg);
                            image.setAttribute("alt", "check box")
                        }
                });

                    deleteTodoBtn.addEventListener("click", () => {
                    //project.deleteTodo(todo);
                    //addToStorage(project);
                    //displayTodos();
                    });

                    editTodoBtn.addEventListener("click", () => {
                    // open the edit modal for this todo
                    });
            })
        }
    })
}