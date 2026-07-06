/* ==========================================
   ACADEMIC PLANNER
   PART 1
========================================== */

const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const addTaskBtn = document.getElementById("addTask");

const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const searchTask = document.getElementById("searchTask");
const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("plannerTasks")) || [];

let currentFilter = "all";

/* ===========================
   SAVE TASKS
=========================== */

function saveTasks() {
    localStorage.setItem("plannerTasks", JSON.stringify(tasks));
}

/* ===========================
   UPDATE STATISTICS
=========================== */

function updateStats() {

    totalTasks.textContent = tasks.length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;

    pendingTasks.textContent =
        tasks.filter(task => !task.completed).length;

}

/* ===========================
   SHOW EMPTY STATE
=========================== */

function toggleEmptyState() {

    if (tasks.length === 0) {

        emptyState.style.display = "block";

        taskList.style.display = "none";

    } else {

        emptyState.style.display = "none";

        taskList.style.display = "flex";

    }

}

/* ===========================
   RENDER TASKS
=========================== */

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "completed") {

        filteredTasks = tasks.filter(task => task.completed);

    }

    if (currentFilter === "pending") {

        filteredTasks = tasks.filter(task => !task.completed);

    }

    const keyword = searchTask.value.toLowerCase();

    filteredTasks = filteredTasks.filter(task =>

        task.title.toLowerCase().includes(keyword)

    );

    filteredTasks.forEach((task, index) => {

        const card = document.createElement("div");

        card.className = task.completed
            ? "task completed"
            : "task";

        card.innerHTML = `

        <div class="task-info">

            <h3>${task.title}</h3>

            <p>Due: ${task.date || "No Due Date"}</p>

            <span class="priority ${task.priority.toLowerCase()}">

                ${task.priority}

            </span>

        </div>

        <div class="task-actions">

            <button class="complete-btn"
            onclick="toggleComplete(${index})">

            ✓

            </button>

            <button class="edit-btn"
            onclick="editTask(${index})">

            ✎

            </button>

            <button class="delete-btn"
            onclick="deleteTask(${index})">

            🗑

            </button>

        </div>

        `;

        taskList.appendChild(card);

    });

    toggleEmptyState();

    updateStats();

}

/* ===========================
   ADD TASK
=========================== */

addTaskBtn.addEventListener("click", () => {

    const title = taskInput.value.trim();

    if (title === "") {

        alert("Please enter a task.");

        return;

    }

    const task = {

        title: title,

        date: taskDate.value,

        priority: taskPriority.value,

        completed: false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";

    taskDate.value = "";

    taskPriority.value = "High";

});

/* ===========================
   INITIAL LOAD
=========================== */

renderTasks();