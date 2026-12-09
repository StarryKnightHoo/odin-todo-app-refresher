export function removeProjectStorage(project) {
    localStorage.removeItem(project.name);
}