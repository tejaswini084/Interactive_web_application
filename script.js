function showWelcome() {
    showToast("Welcome to the Interactive Web App! 👋");
}


function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}



function showToast(message) {

    const toast = document.getElementById("toast");
    const toastMessage = document.getElementById("toastMessage");

    toastMessage.textContent = message;

    toast.classList.add("show");

    setTimeout(function () {
        toast.classList.remove("show");
    }, 3000);
}




const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.textContent = "☀️";
        showToast("Dark mode enabled 🌙");

    } else {

        themeBtn.textContent = "🌙";
        showToast("Light mode enabled ☀️");
    }
});




let counter = 0;

const counterValue = document.getElementById("counterValue");
const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const resetBtn = document.getElementById("resetBtn");

increase.addEventListener("click", function () {

    counter++;

    counterValue.textContent = counter;

    showToast("Counter increased!");
});


decrease.addEventListener("click", function () {

    counter--;

    counterValue.textContent = counter;

    showToast("Counter decreased!");
});


resetBtn.addEventListener("click", function () {

    counter = 0;

    counterValue.textContent = counter;

    showToast("Counter has been reset!");
});




const userForm = document.getElementById("userForm");

userForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const formResult = document.getElementById("formResult");

    formResult.innerHTML = `
        <div class="result-icon">✅</div>

        <h3>Thank You, ${name}!</h3>

        <p>
            Your form has been submitted successfully.
        </p>

        <p>
            <strong>Email:</strong> ${email}
        </p>

        <p>
            <strong>Message:</strong> ${message}
        </p>
    `;

    showToast("Your form was submitted successfully! ✅");

    userForm.reset();
});




const updateChartBtn = document.getElementById("updateChartBtn");

updateChartBtn.addEventListener("click", function () {

    const bars = document.querySelectorAll(".chart-bar");

    bars.forEach(function (bar) {

        const randomHeight =
            Math.floor(Math.random() * 70) + 25;

        bar.style.height = randomHeight + "%";
    });

    showToast("Chart data updated successfully! 📊");
});




const users = document.getElementById("users");
const visits = document.getElementById("visits");
const performance = document.getElementById("performance");
const liveNumber = document.getElementById("liveNumber");

setInterval(function () {

    let currentUsers =
        parseInt(users.textContent.replace(",", ""));

    let currentVisits =
        parseInt(visits.textContent.replace(",", ""));

    let currentPerformance =
        parseInt(performance.textContent);

    let currentLive =
        parseInt(liveNumber.textContent);

    currentUsers += Math.floor(Math.random() * 5);

    currentVisits += Math.floor(Math.random() * 10);

    currentPerformance =
        Math.floor(Math.random() * 8) + 90;

    currentLive =
        Math.floor(Math.random() * 15) + 80;

    users.textContent =
        currentUsers.toLocaleString();

    visits.textContent =
        currentVisits.toLocaleString();

    performance.textContent =
        currentPerformance + "%";

    liveNumber.textContent =
        currentLive + "%";

}, 3000);




function updateClock() {

    const now = new Date();

    let hours = String(now.getHours()).padStart(2, "0");
    let minutes = String(now.getMinutes()).padStart(2, "0");
    let seconds = String(now.getSeconds()).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds}`;
}

setInterval(updateClock, 1000);

updateClock();




const activities = [
    "New user joined the application",
    "Dashboard data updated",
    "New feedback received",
    "User completed a task",
    "New activity detected"
];

setInterval(function () {

    const activityList =
        document.getElementById("activityList");

    const randomActivity =
        activities[Math.floor(Math.random() * activities.length)];

    const newActivity =
        document.createElement("div");

    newActivity.className = "activity";

    newActivity.innerHTML = `
        <span>🟢</span>

        <div>
            <strong>${randomActivity}</strong>
            <small>Just now</small>
        </div>
    `;

    activityList.prepend(newActivity);

    // Keep only latest 5 activities
    if (activityList.children.length > 5) {
        activityList.removeChild(
            activityList.lastElementChild
        );
    }

}, 5000);