export const projects = (function() {
    let projectsArr = [];

    return {
        get projectsArr() {
            return [...projectsArr];
        },
        addProject(project) {
            projectsArr.push(project);
        },
        deleteProject(project) {
            let index = projectsArr.indexOf(project);
            if (index === -1) {
                alert("Please remove a valid project")
                return
            }
            projectsArr.splice(index, 1);
        }
    }
})();