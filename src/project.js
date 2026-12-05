function createProject(name, todos = []) {
    return { 
        name, 
        todos, 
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