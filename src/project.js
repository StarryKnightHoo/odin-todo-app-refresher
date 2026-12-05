export function createProject(name) {
    const validateName = (value) => {
        if (typeof value !== "string" || value.length === 0 || value.length > 100) {
            throw new Error("Please input a valid project name!");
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