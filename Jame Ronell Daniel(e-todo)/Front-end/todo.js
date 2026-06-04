if (!isLogin()) {
  window.location.href = "Index.html";
}

const taskInput = document.getElementById("taskInput");
const urgentCheckbox = document.getElementById("yo");
const newTaskBtn = document.getElementById("newTask");
const taskList = document.querySelector("ul");
const completeBtn = document.querySelector(".complet button");
const form = document.querySelector("form");

const taskDescription = document.querySelector("taskDescription");
const prioritySelect = document.querySelector("prioritySelect");
const statusSelectSelect = document.querySelector("statusSelect");

let currentUser = null;
let todos = [];
// CHARGING PAGE
window.addEventListener("DOMContentLoaded", init);

async function init() {
  try {
    await loadUsers();

    await loadTodos();

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      addTask();
    });

    completeBtn.addEventListener("click", completeList);

    logoutButton();
  } catch (error) {
    console.error("Error", error);
    alert("Error charging. Please reconnect you.");
  }
}
//Profile charging
async function loadUsers() {
  try {
    currentUser = await getUserProfile();
    updateHeader();
  } catch (error) {
    console.error("Error loading user profile:", error);
    throw error;
  }
}

//CHARGING ALL TODOS

async function loadTodos() {
  try {
    todos = await getTodos();
    renderTasks();
  } catch (error) {
    console.error("Error loading tasks:", error);
    alert("Error loading tasks");
  }
}
//UPDATE HEADER
function updateHeader() {
  const header = document.querySelector("header h1");
  if (currentUser) {
    header.textContent = `To-Do List de ${currentUser.name}`;
  }
}

// ADD NEW TASK

async function addTask() {
  const title = taskInput.value.trim();
  const description = taskDescription.value.trim();
  const dueDate = document.getElementById("dueDate").value;
  const status = statusSelect.value;
  const priority = prioritySelect.value;

  if (!title) {
    alert("please enter a task title");
    return;
  }
  if (!description) alert("please enter description");
  return;
  if (!dueDate) {
    alert("choose a due time");
    return;
  }

  try {
    const priority = urgentCheckbox.checked ? "high" : "medium";
    const newTodo = await createTodo(
      title,
      description,
      status,
      dueDate,
      priority
    );

    todos.push(newTodo);

    taskInput.value = "";
    urgentCheckbox.checked = false;
    document.getElementById("dueDate").value = "";

    renderTasks();
  } catch (error) {
    console.error("Error creating task:", error);
    alert("Error creating task");
  }
}

//DISPLAY TASK
function renderTasks() {
  taskList.innerHTML = "";

  if (!todos || todos.length === 0) {
    const emptyMessage = document.createElement("li");
    emptyMessage.textContent = "No task at the moment ";
    emptyMessage.style.textAlign = "center";
    emptyMessage.style.color = "#666";
    taskList.appendChild(emptyMessage);
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement("li");
    const isUrgent = todo.priority === "high";
    const isCompleted = todo.status === "done";
    if (isUrgent) {
      li.classList.add("high priority");
    }
    if (isCompleted) {
      li.classList.add("task done");
    }
    // CHECKBOX COMPLETED
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isCompleted;
    checkbox.addEventListener("change", () => toggleComplete(todo.id));

    //TASK TEXT
    const span = document.createElement("span");
    span.textContent = todo.title;

    //STATUS
    const statusBadge = document.createElement("span");
    statusBadge.textContent = todo.status;
    statusBadge.style.fontSize = "0.8em";
    statusBadge.style.padding = "2px 8px";
    statusBadge.style.borderRadius = "10px";

    const statusColors = {
      "not started": "#ccc",
      todo: "#ffd700",
      "in progress": "#87ceeb",
      done: "#48e848ff",
    };
    statusBadge.style.backgroundColor = statusColors[todo.status] || "#ccc";

    //URGENT BTN

    const urgentBtn = document.createElement("button");
    urgentBtn.textContent = todo.urgent ? "🔴" : "⚪";
    urgentBtn.className = "urgent-btn";
    urgentBtn.title = "Check urgent";
    urgentBtn.addEventListener("click", () => toggleUrgent(todo.id));

    // DELETE BTN

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.className = "delete-btn";
    deleteBtn.title = "Delete";
    deleteBtn.addEventListener("click", () => deleteTask(todo.id));

    //JOINING ELEMENTS

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(statusBadge);
    li.appendChild(urgentBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

//TOGGLE URGENT STATUS

async function toggleUrgent(todoId) {
  try {
    const todo = todos.find((t) => t.id === todoId);
    if (!todo) return;
    const newPriority = todo.priority === "high" ? "medium" : "high";

    const updatedTodo = await updateTodo(todoId, {
      title: todo.title,
      description: todo.description,
      status: todo.status,
      due_time: todo.due_time,
      priority: newPriority,
    });

    const index = todos.findIndex((t) => t.id === todoId);
    if (index !== -1) {
      todos[index] = updatedTodo;
    }
    renderTasks();
  } catch (error) {
    console.error("Error toggling urgent:", error);
    alert("Error toggling urgent");
  }
}

//TOGGLE COMPLETE STATUS

async function toggleComplete(todoId) {
  try {
    const todo = todos.find((t) => t.id === todoId);
    if (!todo) return;

    const statusType = {
      "not started": "todo",
      todo: "in progress",
      "in progress": "done",
      done: "not started",
    };

    const newStatus = statusType[todo.status] || "todo";
    const updatedTodo = await updateTodo(todoId, {
      title: todo.title,
      discription: todo.description,
      status: newStatus,
      due_time: todo.due_time,
      priority: todo.priority,
    });

    const index = todos.findIndex((t) => t.id === todoId);
    if (index !== -1) {
      todos[index] = updatedTodo;
    }
    renderTasks();
  } catch (error) {
    console.error("Error toggling complete:", error);
    alert("Error toggling complete");
  }
}
//DELETE TASK

async function deleteTask(todoId) {
  if (!confirm("are you sure to delete this task ?")) {
    return;
  }
  try {
    await deleteTodo(todoId);

    todos = todos.filter((t) => t.id !== todoId);

    renderTasks();
  } catch (error) {
    console.error("Error deleting task:", error);
    alert("Error deleting task");
  }
}

// RESET - DELETE ALL TASKS

async function completeList() {
  const completedCount = todos.filter((t) => t.completed).length;
  if (completedCount === 0) {
    alert("No task completed to delete");

    return;
  }

  const confirmMsg = `Do you really want delete the list of ${completedCount} task(s) ?`;

  if (!confirm(confirmMsg)) {
    return;
  }
  try {
    const completedTasks = todos.filter((t) => t.completed);
    for (const todo of completedTasks) {
      await deleteTodo(todo.id);
    }
    todos = todos.filter((t) => !t.completed);
    renderTasks();
  } catch (error) {
    console.error("Error deleting completed tasks:", error);
    alert("Error deleting completed tasks");
  }
}

function logoutButton() {
  const header = document.querySelector("header");
  const logoutBtn = document.createElement("button");
  logoutBtn.textContent = "Logout";
  logoutBtn.className = "switch-user-btn";
  logoutBtn.style.marginLeft = "auto";
  logoutBtn.addEventListener("click", () => {
    if (confirm("do you want disconnect you ?")) {
      logout();
    }
  });
  header.appendChild(logoutBtn);
}
