
// Find all the activity buttons
const buttons = document.querySelectorAll(".activity-card button");

// Find the trip list
const tripList = document.getElementById("trip-list");

// Find the Clear My Trip button
const clearButton = document.getElementById("clear-trip");

// Save Maui's trip
function saveTrip() {
    localStorage.setItem("mauiTrip", tripList.innerHTML);
}

// Add activities to My Trip
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const activityName = button.parentElement.querySelector("h3").textContent;

        if (tripList.textContent.includes(activityName)) {
            alert("This activity is already in your trip!");
            return;
        }

        const newActivity = document.createElement("li");
        newActivity.textContent = activityName;

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            tripList.removeChild(newActivity);
            saveTrip();
        });

        newActivity.appendChild(removeButton);
        tripList.appendChild(newActivity);

        saveTrip();

    });

});

// Clear My Trip
clearButton.addEventListener("click", function() {
    tripList.innerHTML = "";
    localStorage.removeItem("mauiTrip");
});

// Restore saved activities
const savedTrip = localStorage.getItem("mauiTrip");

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


// Filter Maui activities
function filterActivities(category) {

    // Find all activity cards
    const activities = document.querySelectorAll(".activity-card");

    // Check each activity card
    activities.forEach(function(activity) {

        // Show all activities
        if (category === "all") {
            activity.style.display = "block";
        }

        // Show activities matching the selected category
        else if (activity.dataset.category === category) {
            activity.style.display = "block";
        }

        // Hide activities that don't match
        else {
            activity.style.display = "none";
        }

    });

}


// Print My Trip
const printTripButton = document.getElementById("print-trip");

printTripButton.addEventListener("click", function() {
    window.print();
});