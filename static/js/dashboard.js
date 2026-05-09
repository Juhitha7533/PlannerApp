window.onload = function () {

    showNotifications();
};

function showNotifications() {

    setTimeout(() => {

        alert(
            "⚠️ Overdue Alert:\\n\\n"
            +
            "DBMS Assignment is overdue."
        );

    }, 1000);

    setTimeout(() => {

        alert(
            "🤖 AI Suggestion:\\n\\n"
            +
            "Your focus consistency dropped slightly this week."
        );

    }, 3000);

    setTimeout(() => {

        alert(
            "🔥 Burnout Warning:\\n\\n"
            +
            "Too many pending tasks detected. Take short breaks."
        );

    }, 5000);

    setTimeout(() => {

        alert(
            "🚀 Motivation:\\n\\n"
            +
            "Small daily progress creates massive success."
        );

    }, 7000);
}