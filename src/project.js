import { projects } from "./projects.js";

export function createProject(name) {
    const validateName = (value) => {
        let currentProjects = projects.projectsArr;
        let currentNames = currentProjects.map((prj) => prj.name);


        if (typeof value !== "string" || value.length === 0 || value.length > 100) {
            throw new Error("Please input a valid project name!");
        }
        if (currentNames.includes(value)) {
            throw new Error("Please input a different name!")
        }
        return value;
    };
    let projectName = validateName(name);
    let todos = [];

    return { 
        get name() {
            return projectName;
        }, 
        set name(value) {
            projectName = validateName(value);
        },
        get todos() {
            return [...todos];
        },
        addTodo(todo) {
            todos.push(todo);
        }, 
        deleteTodo(todo) {
            let index = todos.indexOf(todo);
            if (index === -1) {
                alert("Please remove a valid todo")
                return
            }
            todos.splice(index, 1);
        } 
    }
}