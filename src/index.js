import "./styles.css";
import { Todo } from "./todo.js";
import { modals } from "./modals.js";
import { selectProject } from "./selectProject.js";
import { checkTodo } from "./checkTodo.js";
import { projects } from "./projects.js";
import { defaultProject } from "./defaultProject.js";
import { loadStorage } from "./loadStorage.js";
import { newProjects } from "./newProjects.js";
import { editProject } from "./editProject.js";
import { deleteProject } from "./deleteProject.js";
import { newTodos } from "./newTodos.js";

loadStorage();
defaultProject();
selectProject();
newProjects();
editProject();
deleteProject();
newTodos();
modals()
