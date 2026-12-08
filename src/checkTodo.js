import checkbox from "../images/checkbox-blank-outline.svg";
import checkedCheckbox from "../images/checkbox-marked-outline.svg";

export function checkTodo() {
    let todos = document.querySelectorAll(".todo");
    todos.forEach(todo => {
        let button = todo.querySelector(".checkbox");
        let image = todo.querySelector(".checkbox-image");
        button.addEventListener("click", () => {
            todo.classList.toggle("done");
            if (todo.classList.contains("done")) {
                image.setAttribute("src", checkedCheckbox);
                image.setAttribute("alt", "checked checkbox");
            } else {
                image.setAttribute("src", checkbox);
                image.setAttribute("alt", "check box")
            }
        })
    })
}