import "./styles.css";
import { Todo } from "./todo.js";
import { modals } from "./modals.js";
import { selectProject } from "./selectProject.js";
import { checkTodo } from "./checkTodo.js";
import { projects } from "./projects.js";
import { defaultProject } from "./defaultProject.js";
import { loadStorage } from "./loadStorage.js";
import { newProjects } from "./newProjects.js";

window.projects = projects;
modals();
loadStorage();
defaultProject();
selectProject();
checkTodo();
newProjects();