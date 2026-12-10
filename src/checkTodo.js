import checkbox from "../images/checkbox-blank-outline.svg";
import checkedCheckbox from "../images/checkbox-marked-outline.svg";

export function checkTodo(btn, div, img) {
    btn.addEventListener("click", () => {
        div.classList.toggle("done");
        if (div.classList.contains("done")) {
            img.setAttribute("src", checkedCheckbox);
            img.setAttribute("alt", "checked checkbox");
            } else {
                    img.setAttribute("src", checkbox);
                    img.setAttribute("alt", "check box")
                    }
    });
}