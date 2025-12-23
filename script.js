const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

updateUI();

/* ADD */
function addTask() {
  if (taskInput.value.trim() === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push({ text: taskInput.value, completed: false });
  taskInput.value = "";
  updateUI();
}

/* TOGGLE */
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  updateUI();
}

/* DELETE */
function deleteTask(index) {
  tasks.splice(index, 1);
  updateUI();
}

/* EDIT */
function editTask(index) {
  const newTask = prompt("Edit your task:", tasks[index].text);
  if (newTask && newTask.trim() !== "") {
    tasks[index].text = newTask.trim();
    updateUI();
  }
}

/* FILTER */
function setFilter(filter) {
  currentFilter = filter;
  updateUI();
}

/* UPDATE UI + COUNTERS */
function updateUI() {
  taskList.innerHTML = "";

  // 🔢 Update counters
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  totalCount.textContent = `Total: ${total}`;
  completedCount.textContent = `Completed: ${completed}`;
  pendingCount.textContent = `Pending: ${pending}`;

  let filtered = [...tasks];

  if (currentFilter === "completed")
    filtered = filtered.filter(t => t.completed);
  else if (currentFilter === "pending")
    filtered = filtered.filter(t => !t.completed);

  const searchText = searchInput.value.toLowerCase();
  filtered = filtered.filter(t =>
    t.text.toLowerCase().includes(searchText)
  );

  filtered.forEach(task => {
    const index = tasks.indexOf(task);

    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    li.innerHTML = `
      <span onclick="toggleTask(${index})">${task.text}</span>
      <div>
        <button onclick="editTask(${index})">✏️</button>
        <button onclick="deleteTask(${index})">✖</button>
      </div>
    `;

    taskList.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}
