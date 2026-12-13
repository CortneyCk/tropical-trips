// Find all the activity buttons
const buttons = document.querySelectorAll(".activity-card button");

// Find the trip list
const tripList = document.getElementById("trip-list");

// Go through each button
buttons.forEach(function(button) {

    // Listen for a click
    button.addEventListener("click", function() {

        // Find the activity name
        const activityName = button.parentElement.querySelector("h3").textContent;

        // Check if the activity is already in the list
        if (tripList.textContent.includes(activityName)) {
        alert("This activity is already in your trip!");
        return;
        }

        // Create a new list item
        const newActivity = document.createElement("li");

        // Add the activity name
        newActivity.textContent = activityName;

        // Create a remove button
        const removeButton = document.createElement("button");

        // Give the button its text
        removeButton.textContent = "Remove";

        // Add a click event to the remove button
        removeButton.addEventListener("click", function() {
        tripList.removeChild(newActivity);
        localStorage.setItem("miamiTrip", tripList.innerHTML);
});

// Add the remove button to the activity
newActivity.appendChild(removeButton);

// Put the activity in My Trip
tripList.appendChild(newActivity);
// Save the trip to localStorage
localStorage.setItem("miamiTrip", tripList.innerHTML);

    });

});

// Find the Clear My Trip button
const clearButton = document.getElementById("clear-trip");

// Listen for a click
clearButton.addEventListener("click", function() {

    // Remove all activities from the list
    tripList.innerHTML = "";
    localStorage.removeItem("miamiTrip");

});

// Restore saved activities
const savedTrip = localStorage.getItem("miamiTrip");

if (savedTrip) {
    tripList.innerHTML = savedTrip;

    const removeButtons = tripList.querySelectorAll("button");

    removeButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            const activity = button.parentElement;
            tripList.removeChild(activity);
            saveTrip();
        });
    });
}

function filterActivities(category) {
    const activities = document.querySelectorAll(".activity-card");

    activities.forEach(function(activity) {
        if (category === "all") {
            activity.style.display = "block";
        } else if (activity.dataset.category === category) {
            activity.style.display = "block";
        } else {
            activity.style.display = "none";
        }
    });''
}



// Print My Trip
const printTripButton = document.getElementById("print-trip");

printTripButton.addEventListener("click", function() {
    window.print();
});