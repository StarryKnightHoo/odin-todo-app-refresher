export function modals() {
    const newProjectButton = document.querySelector("[data-open-modal]");
    const editProjectButton = document.querySelector("[data-open-modal-two]");
    const deleteProjectButton = document.querySelector("[data-open-modal-three]");
    const confirmDeleteProjectButton = document.querySelector("[data-open-modal-four]");
    const addTodoButton = document.querySelector("[data-open-modal-five]");
    const editTodoButtons = document.querySelectorAll("[data-open-modal-six]");
    const deleteTodoButtons = document.querySelectorAll("[data-open-modal-seven]");
    
    const selectedProject = document.querySelector("div.selected");
    const selectedProjectName = selectedProject.querySelector("div").textContent;
    const editProjectContainer = document.querySelector(".edit-project-container");
    const editProjectInput = editProjectContainer.querySelector("input");

    const dateInput = document.querySelectorAll(".input-date");
    const now = new Date();

    const modal = document.querySelector("[data-modal]");
    const modalTwo = document.querySelector("[data-modal-two]");
    const modalThree = document.querySelector("[data-modal-three]");
    const modalFour = document.querySelector("[data-modal-four]");
    const modalFive = document.querySelector("[data-modal-five]");
    const modalSix = document.querySelector("[data-modal-six]");
    const modalSeven = document.querySelector("[data-modal-seven]");

    const modals = document.querySelectorAll("[data-modals]");
    
    newProjectButton.addEventListener("click", () => {
        modal.showModal()
    })

    editProjectInput.setAttribute("placeholder", selectedProjectName);
    editProjectButton.addEventListener("click", () => {
        modalTwo.showModal()
    })

    deleteProjectButton.addEventListener("click", () => {
        modalThree.showModal()
    })

    confirmDeleteProjectButton.addEventListener("click", () => {
        modalFour.showModal()
        modalThree.close()
    })

    addTodoButton.addEventListener("click", () => {
        modalFive.showModal()
    })

    editTodoButtons.forEach(editTodoButton => {
        editTodoButton.addEventListener("click", () => {
            modalSix.showModal()
        })
    })

    deleteTodoButtons.forEach(deleteTodoButton => {
        deleteTodoButton.addEventListener("click", () => {
            modalSeven.showModal()
        })
    })

    dateInput.forEach(input => {
        input.min = now.toISOString().slice(0, 16);
    })

    modals.forEach(modal => {
        modal.addEventListener("click", e => {
            const dialogDimensions = modal.getBoundingClientRect()
            if (
                e.clientX < dialogDimensions.left ||
                e.clientX > dialogDimensions.right ||
                e.clientY < dialogDimensions.top ||
                e.clientY > dialogDimensions.bottom
            ) {
                modal.close()
            }
        })
    })
}