const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAll");
const message = document.getElementById("message");
const completedCount = document.getElementById("completedCount");
const progressBar = document.getElementById("progressBar");
const completeSound = document.getElementById("completeSound");

document.addEventListener("DOMContentLoaded", loadTasks);

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") addTask();
});

clearAllBtn.addEventListener("click", function () {
  taskList.innerHTML = "";
  saveTasks();
  updateStats();
});

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  createTaskElement(text);
  taskInput.value = "";
  saveTasks();
  updateStats();
}

function createTaskElement(text, completed = false) {
  const li = document.createElement("li");
  li.textContent = text;

  if (completed) li.classList.add("completed");

  li.addEventListener("click", function () {
    li.classList.toggle("completed");

    if (li.classList.contains("completed")) {
      showMessage("👍😁👍 Task Completed!");
      completeSound.play();
    }

    saveTasks();
    updateStats();
  });

  const deleteBtn = document.createElement("span");
  deleteBtn.textContent = "✖";
  deleteBtn.classList.add("delete");

  deleteBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    li.remove();
    saveTasks();
    updateStats();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

function showMessage(text) {
  message.textContent = text;
  setTimeout(() => message.textContent = "", 2000);
}

function updateStats() {
  const total = document.querySelectorAll("#taskList li").length;
  const completed = document.querySelectorAll(".completed").length;

  completedCount.textContent = `Completed: ${completed} / ${total}`;

  const percent = total === 0 ? 0 : (completed / total) * 100;
  progressBar.style.width = percent + "%";

  if (total > 0 && completed === total) {
    showMessage("👍😁👍 All Tasks Completed! Great Job!");
  }
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(task => createTaskElement(task.text, task.completed));
  updateStats();
}
