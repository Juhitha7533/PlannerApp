let subjects = [];

let selectedSubject = "";

let timer;

let totalSeconds = 0;

let todayMinutes = 0;

let isRunning = false;

function addSubject() {

    let subjectInput =
        document.getElementById("subjectInput");

    let subject =
        subjectInput.value.trim();

    if (subject === "") {

        alert("Enter Subject Name");

        return;
    }

    subjects.push(subject);

    renderSubjects();

    subjectInput.value = "";
}

function renderSubjects() {

    let container =
        document.getElementById("subjectsContainer");

    container.innerHTML = "";

    subjects.forEach(subject => {

        let subjectCard =
            document.createElement("div");

        subjectCard.classList.add("subject-card");

        subjectCard.innerHTML = `

            <h3>${subject}</h3>

            <button onclick="selectSubject('${subject}')">
                Open
            </button>

        `;

        container.appendChild(subjectCard);
    });
}

function selectSubject(subject) {

    selectedSubject = subject;

    document.getElementById("currentSubject")
    .innerText =
        "Currently Studying: " + subject;

    resetTimer();
}

function startTimer() {

    if (selectedSubject === "") {

        alert("Please Select Subject");

        return;
    }

    if (!isRunning) {

        isRunning = true;

        timer = setInterval(updateTimer, 1000);
    }
}

function pauseTimer() {

    clearInterval(timer);

    isRunning = false;
}

function resetTimer() {

    clearInterval(timer);

    isRunning = false;

    totalSeconds = 0;

    document.getElementById("timerDisplay")
    .innerText = "00:00:00";
}

function updateTimer() {

    totalSeconds++;

    let hours =
        Math.floor(totalSeconds / 3600);

    let minutes =
        Math.floor((totalSeconds % 3600) / 60);

    let seconds =
        totalSeconds % 60;

    document.getElementById("timerDisplay")
    .innerText =

        String(hours).padStart(2, '0')
        + ":"

        + String(minutes).padStart(2, '0')

        + ":"

        + String(seconds).padStart(2, '0');

    updateProgress(minutes);

    todayMinutes = minutes;

    document.getElementById("todayStudy")
    .innerText =

        "Today's Study Time: "
        + todayMinutes
        + " Minutes";
}

function updateProgress(minutes) {

    let selectedMinutes =

        document.getElementById("focusMode").value;

    document.getElementById("progressText")
    .innerText =

        "Session Progress: "
        + minutes
        + " / "
        + selectedMinutes
        + " Minutes";
}