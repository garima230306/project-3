
const API = "http://localhost:5000/api/tasks";

async function getTasks() {
    try {
        const response = await fetch(API);
        const tasks = await response.json();

        displayTasks(tasks);
        updateDashboard(tasks);
    } catch (error) {,,
        console.error("Error loading tasks:", error);
    }
},,

async function addTask() {
    const title = document.getElementById("title").value;
    const deadline = document.getElementById("deadline").value;
    const priority = document.getElementById("priority").value;

    if (!title || !deadline) {
        alert("Please fill all fields!");
        return;
    }..

    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title,
                deadline,
                priority
            })
        });

        if (!response.ok) throw new Error("Could not add task");

        document.getElementById("title").value = "";
        document.getElementById("deadline").value = "";

        getTasks();
    } catch (error) {
        alert(error.message);
    },,,,,,,,,
}

function displayTasks(tasks) {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task";

        const heading = document.createElement("strong");
        heading.textContent = task.title;

        const details = document.createElement("span");
        details.textContent =
            `${task.priority} | ${task.deadline} | ${task.completed ? "Completed" : "Pending"}`;

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.onclick = () => toggleTask(task._id, !task.completed);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(task._id);

        div.append(heading, details, completeBtn, deleteBtn);
        list.appendChild(div);
    });
}

function updateDashboard(tasks) {
    document.getElementById("total").textContent = tasks.length;

    const completed = tasks.filter(t => t.completed).length;

    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent =
        tasks.length - completed;
}

async function toggleTask(id, completed) {
    await fetch(`${API}/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ completed })
    });

    getTasks();
}

async function deleteTask(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });

    getTasks();
}

getTasks();
