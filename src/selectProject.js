import { displayTodos } from "./displayTodos.js";

export function selectProject() {
    let projects = document.querySelectorAll(".project");
    projects.forEach(project => {
        let button = project.querySelector("button");
        let img = project.querySelector("img");
        button.addEventListener("click", () => {
            projects.forEach(prj => {
                let image = prj.querySelector("img");
                if (prj.classList.contains("selected")) {
                    prj.classList.remove("selected");
                }
                if (image.classList.contains("selected")) {
                    image.classList.remove("selected");
                }
            })
            project.classList.add("selected");
            img.classList.add("selected");
            let topbar = document.querySelector(".topbar");
            let placehold = topbar.querySelector("div");
            let selected = document.querySelector(".selected");
            let prjName = selected.querySelector("div").textContent;
            placehold.textContent = prjName;
            let form = document.querySelector("#edit-project-form");
            let input = form.querySelector("input");
            let placeholderContainer = document.querySelector(".selected");
            let placeholder = placeholderContainer.querySelector("div").textContent;
            const modal = document.querySelector("[data-modal-two]");
            input.setAttribute("placeholder", placeholder);

            displayTodos();
        })
    })
}