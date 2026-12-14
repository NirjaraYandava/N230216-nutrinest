// Get current time
let now = new Date();
let currentTime = now.getHours() * 60 + now.getMinutes();

// Meal timings
let breakfastStart = 6 * 60;
let breakfastEnd = 10 * 60 + 30;

let lunchStart = 11 * 60;
let lunchEnd = 15 * 60 + 30;

let dinnerStart = 18 * 60;
let dinnerEnd = 24 * 60;

// Check meal availability
let message = "";

if (currentTime >= breakfastStart &&
    currentTime <= breakfastEnd) {

    message = "Breakfast is Available Now!";

} else if (currentTime >= lunchStart &&
           currentTime <= lunchEnd) {

    message = "Lunch is Available Now!";

} else if (currentTime >= dinnerStart &&
           currentTime < dinnerEnd) {

    message = "Dinner is Available Now!";

} else {

    message = "Currently, No Meal Time is Available.";
}

// Display message
let menuSection = document.getElementById("menu");

let notice = document.createElement("p");
notice.textContent = message;
notice.style.textAlign = "center";
notice.style.fontWeight = "bold";
notice.style.margin = "15px";
notice.style.color = "#800020";

menuSection.insertBefore(notice, menuSection.children[1]);