function removeTodoStorage(project, todo) {
    project.deleteTodo(todo);
    localStorage.setItem(project.name, JSON.stringify(project.todos.map(todo => 
        todo.packForStorage()
    )))
}