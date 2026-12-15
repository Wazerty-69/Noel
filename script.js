// Music toggle
const music = document.getElementById("music");
const btn = document.getElementById("musicToggle");

btn.addEventListener("click", () => {
    if (music.paused) {
        music.play();
        btn.textContent = "♪ Musique";
    } else {
        music.pause();
        btn.textContent = "✕ Musique";
    }
});

// Countdown to the next Dec 24, 7:00 pm
const countdown = document.getElementById("countdown");

function nextChristmas() {
    const now = new Date();
    let target = new Date(now.getFullYear(), 11, 24, 19, 0, 0);
    if (target - now <= 0) {
        target = new Date(now.getFullYear() + 1, 11, 24, 19, 0, 0);
    }
    return target;
}

function updateCountdown() {
    const now = new Date();
    const target = nextChristmas();
    const diff = target - now;

    const sameDay =
        now.getMonth() === 11 &&
        now.getDate() === 24 &&
        now.getHours() < 19;

    if (sameDay) {
        countdown.innerHTML = '<p class="tonight">C\u2019est ce soir \u2014 joyeux réveillon !</p>';
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);

    countdown.innerHTML =
        '<div class="units">' +
        unit(days, days > 1 ? "jours" : "jour") +
        unit(hours, "heures") +
        unit(minutes, "minutes") +
        "</div>";
}

function unit(value, label) {
    return (
        '<div class="unit">' +
        '<span class="value">' + value + "</span>" +
        '<span class="label">' + label + "</span>" +
        "</div>"
    );
}

updateCountdown();
setInterval(updateCountdown, 30000);
