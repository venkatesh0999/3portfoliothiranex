const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.classList.add("task-item");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span class="task-text">${task.text}</span>
            <div class="task-actions">
                <button class="complete-btn" data-action="toggle" data-id="${task.id}">✓</button>
                <button class="edit-btn" data-action="edit" data-id="${task.id}">Edit</button>
                <button class="delete-btn" data-action="delete" data-id="${task.id}">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

taskList.addEventListener("click", function (e) {
    const action = e.target.dataset.action;
    const id = Number(e.target.dataset.id);

    if (!action) return;

    const task = tasks.find(t => t.id === id);

    if (action === "toggle") {
        task.completed = !task.completed;
    }

    if (action === "edit") {
        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText && updatedText.trim() !== "") {
            task.text = updatedText.trim();
        }
    }

    if (action === "delete") {
        tasks = tasks.filter(t => t.id !== id);
    }

    saveTasks();
    renderTasks();
});

filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");
        currentFilter = this.dataset.filter;
        renderTasks();
    });
});

renderTasks();