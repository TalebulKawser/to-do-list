const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const clearBtn = document.getElementById("clear-btn");
const taskContainer = document.getElementById("task-container");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function showTasks() {
  taskContainer.textContent = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = " x";

    deleteBtn.addEventListener("click", () => {
      deleteTask(index);
    });

    li.appendChild(deleteBtn);
    taskContainer.appendChild(li);
  });
}

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  tasks.push(taskText);

  saveTasks();
  showTasks();
  taskInput.value = "";
}

function deleteTask(index) {
  tasks.splice(index, 1);

  saveTasks();
  showTasks();
}
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
function clearTasks() {
  tasks = [];

  saveTasks();
  showTasks();
}

addBtn.addEventListener("click", addTask);
clearBtn.addEventListener("click", clearTasks);

showTasks();