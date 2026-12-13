
const buttons = document.querySelectorAll(".activity-card button");
const tripList = document.getElementById("trip-list");
const clearButton = document.getElementById("clear-trip");

// Save Nassau's trip
function saveTrip() {
    localStorage.setItem("nassauTrip", tripList.innerHTML);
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
    localStorage.removeItem("nassauTrip");
});


// Restore saved activities
const savedTrip = localStorage.getItem("nassauTrip");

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

// Filter Nassau activities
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
    });
}


// Print My Trip
const printTripButton = document.getElementById("print-trip");

printTripButton.addEventListener("click", function() {
    window.print();
});
