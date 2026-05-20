let todoULElm = document.querySelector(".todo_ul");

const taskToDo = [];

export function addTaskfunc(task) {
  let errorMseg;
  if (!taskToDo.includes(task.trim().toLowerCase())) {
    taskToDo.push(task);
    console.log("this is the Array: ", taskToDo);
    createTask(task);
  } else {
    errorMseg = "You cannot add same task twice";
    alert(errorMseg);
  }
}

function createTask(task) {
  let newLiElm = document.createElement("li");
  let delTaskBtn = document.createElement("button");
  delTaskBtn.className = "del_task_btn";
  delTaskBtn.innerText = "Delete Task";
  newLiElm.className = "task_elm";
  newLiElm.innerHTML = task;
  newLiElm.append(delTaskBtn);
  todoULElm.append(newLiElm);
}

/*

let elmAt = taskToDo.at(1);
console.log(elmAt);
let indexOfTask = taskToDo.indexOf(`${elmAt}`);

taskToDo.splice(indexOfTask, 1); */
