
// Music Play and Pause

const music = document.getElementById("cafeMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", function() {

    if (music.paused) {
        music.play();
        musicBtn.innerHTML = "⏸ Pause Music";
    } else {
        music.pause();
        musicBtn.innerHTML = "▶ Play Music";
    }

});

// Table Booking

const form = document.getElementById("bookingForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const date = document.getElementById("date").value;
    const guests = document.getElementById("guests").value;

    message.innerHTML =
        "🎉 Thank you " + name +
        "! Your booking request for " +
        guests + " guests on " + date +
        " has been received.";

    form.reset();

});
