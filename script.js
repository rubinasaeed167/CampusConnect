
const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const studentName = document.getElementById("studentName").value;
    const eventName = document.getElementById("eventName").value;

    alert("Thank you, " + studentName +
    "! Your registration for " + eventName +
    " has been submitted successfully.");

    registrationForm.reset();

});
// Event Search and Category Filters

const eventSearch = document.getElementById("eventSearch");
const eventCards = document.querySelectorAll(".event-card");

let selectedCategory = "all";

function filterEvents(category) {
    selectedCategory = category;
    updateEventDisplay();
}

function updateEventDisplay() {
    const searchText = eventSearch.value.toLowerCase();

    eventCards.forEach(function(card) {
        const title = card.querySelector("h3").textContent.toLowerCase();
        const category = card.dataset.category;

        const matchesSearch = title.includes(searchText);
        const matchesCategory =
            selectedCategory === "all" || category === selectedCategory;

        card.style.display =
            matchesSearch && matchesCategory ? "block" : "none";
    });
}

eventSearch.addEventListener("input", updateEventDisplay);
// Event Details Function

function showEventDetails(eventName) {

    const eventDetails = {
        "Tech Innovation Expo":
            "Date: 10 January 2027\nVenue: University Auditorium",

        "Programming Competition":
            "Date: 15 January 2027\nVenue: Computer Lab",

        "Annual Sports Gala":
            "Date: 20 January 2027\nVenue: University Ground",

        "Cultural Fest":
            "Date: 25 January 2027\nVenue: Main Campus"
    };

    alert(eventName + "\n\n" + eventDetails[eventName]);
}
// Dark Mode Function

function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("themeToggle");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "☀️ Light Mode";
    } else {
        button.textContent = "🌙 Dark Mode";
    }
}
// Event Countdown Timer

function updateCountdowns() {
    const countdowns = document.querySelectorAll(".event-countdown");

    countdowns.forEach(function(item) {
        const eventDate = new Date(item.dataset.date).getTime();
        const now = new Date().getTime();
        const difference = eventDate - now;

        if (difference <= 0) {
            item.textContent = "Event has started!";
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        item.textContent =
            "⏳ " + days + " Days " + hours + " Hours " +
            minutes + " Minutes " + seconds + " Seconds Left";
    });
}

updateCountdowns();
setInterval(updateCountdowns, 1000);