window.onload = function () {
    loadTasks();
};

function addNewTask() {

    let title =
        document.getElementById("taskTitle").value;

    let subject =
        document.getElementById("taskSubject").value;

    let deadline =
        document.getElementById("taskDeadline").value;

    let priority =
        document.getElementById("taskPriority").value;

    if (
        title === "" ||
        subject === "" ||
        deadline === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    let task = {
        title,
        subject,
        deadline,
        priority
    };

    saveTask(task);

    displayTask(task);

    clearInputs();
}

function saveTask(task) {

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function loadTasks() {

    let tasks =
        JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {
        displayTask(task);
    });
}

function displayTask(task) {

    let taskContainer =
        document.getElementById("taskContainer");

    let card =
        document.createElement("div");

    card.classList.add("task-card");

    if (task.priority === "High") {
        card.classList.add("high-task");
    }

    else if (task.priority === "Medium") {
        card.classList.add("medium-task");
    }

    else {
        card.classList.add("low-task");
    }

    card.innerHTML = `

        <h2>${task.title}</h2>

        <p><strong>Subject:</strong>
        ${task.subject}</p>

        <p><strong>Deadline:</strong>
        ${task.deadline}</p>

        <p><strong>Priority:</strong>
        ${task.priority}</p>

    `;

    taskContainer.appendChild(card);
}

function clearInputs() {

    document.getElementById("taskTitle").value = "";

    document.getElementById("taskSubject").value = "";

    document.getElementById("taskDeadline").value = "";
}