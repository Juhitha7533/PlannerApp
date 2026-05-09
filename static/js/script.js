window.onload = function () {
    loadTasks();
};

function addTask() {

    let taskInput = document.getElementById("taskInput");

    let priority = document.getElementById("prioritySelect").value;

    let taskText = taskInput.value;

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    createTaskElement(taskText, priority, false);

    saveTask(taskText, priority, false);

    taskInput.value = "";

    updateStats();
}

function createTaskElement(taskText, priority, completed) {

    let li = document.createElement("li");

    li.classList.add(priority.toLowerCase());

    if (completed) {
        li.classList.add("completed");
    }

    li.innerHTML = `
        <span onclick="toggleComplete(this)">
            ${taskText} (${priority})
        </span>

        <button onclick="deleteTask(this)" class="delete-btn">
            Delete
        </button>
    `;

    document.getElementById("taskList").appendChild(li);
}

function toggleComplete(span) {

    let li = span.parentElement;

    li.classList.toggle("completed");

    updateLocalStorage();

    updateStats();
}

function deleteTask(button) {

    button.parentElement.remove();

    updateLocalStorage();

    updateStats();
}

function saveTask(task, priority, completed) {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push({
        text: task,
        priority: priority,
        completed: completed
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        createTaskElement(task.text, task.priority, task.completed);
    });

    updateStats();
}

function updateLocalStorage() {

    let tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {

        let text = li.querySelector("span").textContent;

        let parts = text.split("(");

        let taskText = parts[0].trim();

        let priority = parts[1].replace(")", "").trim();

        tasks.push({
            text: taskText,
            priority: priority,
            completed: li.classList.contains("completed")
        });

    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {

    let total = document.querySelectorAll("#taskList li").length;

    let completed = document.querySelectorAll(".completed").length;

    let percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent =
        `Total Tasks: ${total}`;

    document.getElementById("completedTasks").textContent =
        `Completed Tasks: ${completed}`;

    document.getElementById("progressPercentage").textContent =
        `Progress: ${percentage}%`;

    let burnoutMessage = document.getElementById("burnoutMessage");

    let productivityMessage = document.getElementById("productivityMessage");

    let aiSuggestion = document.getElementById("aiSuggestion");

    if (total >= 5 && percentage < 50) {

        burnoutMessage.textContent =
            "⚠️ You may be overloaded. Consider reducing your workload.";

    }
    else {

        burnoutMessage.textContent = "";

    }

    if (percentage === 100 && total > 0) {

        productivityMessage.textContent =
            "🔥 Excellent productivity today!";

    }
    else if (percentage >= 70) {

        productivityMessage.textContent =
            "✅ Great progress! Keep going.";

    }
    else if (percentage >= 40) {

        productivityMessage.textContent =
            "📘 You're making decent progress.";

    }
    else {

        productivityMessage.textContent =
            "⏳ Try completing a few more tasks.";

    }

    let highPriorityIncomplete = 0;

    document.querySelectorAll("#taskList li").forEach(li => {

        if (
            li.classList.contains("high") &&
            !li.classList.contains("completed")
        ) {
            highPriorityIncomplete++;
        }

    });

    if (highPriorityIncomplete >= 3) {

        aiSuggestion.textContent =
            "🤖 AI Suggestion: Focus only on HIGH priority tasks today.";

    }
    else if (percentage < 40 && total >= 5) {

        aiSuggestion.textContent =
            "🤖 AI Suggestion: Reduce workload and take short breaks.";

    }
    else if (percentage >= 80) {

        aiSuggestion.textContent =
            "🤖 AI Suggestion: Excellent consistency! Maintain this rhythm.";

    }
    else {

        aiSuggestion.textContent =
            "🤖 AI Suggestion: Maintain steady progress.";

    }
}