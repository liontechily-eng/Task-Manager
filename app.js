const formScreen = document.getElementById("inputAction");
const inputDisplay = document.getElementById("input");
const listContainer = document.getElementById("task-container");

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

formScreen.addEventListener("submit", (e) => {
  e.preventDefault();
  if (inputDisplay.value.trim() === "") {
    alert("You have to add a task");
    return;
  } else {
    let li = document.createElement("LI");
    let taskText = document.createElement("SPAN");
    taskText.textContent = inputDisplay.value;
    taskText.classList.add("liText");
    let deleteBtn = document.createElement("SPAN");
    deleteBtn.textContent = "\u00d7";
    deleteBtn.classList.add("deleteBtn");
    li.append(taskText, deleteBtn);
    listContainer.append(li);
    inputDisplay.value = "";
    saveData();
  }
});

listContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("deleteBtn")) {
    e.target.parentElement.remove();
    saveData();
  } else if (
    e.target.tagName === "LI" ||
    e.target.classList.contains("liText")
  ) {
    let li = e.target.closest("li");
    li.classList.toggle("checked");
    saveData();
  }
});

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data") || "";
}

showTask();
