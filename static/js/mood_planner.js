function selectMood(mood) {

    document.getElementById("selectedMood")
    .innerText =
        "Current Mood: " + mood;

    let suggestion = "";

    if (mood === "Focused") {

        suggestion =
        "🔥 Great focus detected. This is a good time for difficult subjects.";

    }

    else if (mood === "Tired") {

        suggestion =
        "😴 You seem tired. Focus only on important tasks today.";

    }

    else if (mood === "Stressed") {

        suggestion =
        "⚠️ Stress detected. Reduce workload and take breaks.";

    }

    else if (mood === "Energetic") {

        suggestion =
        "⚡ High energy detected. Complete high-priority tasks now.";

    }

    else if (mood === "Relaxed") {

        suggestion =
        "😌 Calm state detected. Good time for revision sessions.";

    }

    document.getElementById("moodSuggestion")
    .innerText = suggestion;
}