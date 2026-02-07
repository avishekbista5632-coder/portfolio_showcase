// ===== CONFIG =====
const WEATHER_API_KEY = "7f7b992d873d67b38aa26f56f1167e38";
const CITY = "Kathmandu";

// ===== DAY / NIGHT =====
function updateDayNight() {
    const hour = new Date().getHours();
    const icon = (hour >= 6 && hour < 18) ? "☀️" : "🌙";
    const el = document.getElementById("dayNight");
    if (el) el.innerText = icon;
}
updateDayNight();

// ===== CLOCK =====
function updateClock() {
    const now = new Date();
    const clock = document.getElementById("clock");
    if (!clock) return;

    clock.innerText = now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });
}
updateClock();
setInterval(updateClock, 1000);

// ===== LOCATION =====
const locationEl = document.getElementById("location");
if (locationEl) {
    locationEl.innerText = "📍 Kathmandu, Nepal";
}

// ===== WEATHER =====
fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CITY}&units=metric&appid=${WEATHER_API_KEY}`)
    .then(res => {
        if (!res.ok) throw new Error("Weather fetch failed");
        return res.json();
    })
    .then(data => {
        const temp = Math.round(data.main.temp);
        const condition = data.weather[0].main;

        let icon = "🌤";
        if (condition.includes("Rain")) icon = "🌧";
        else if (condition.includes("Cloud")) icon = "☁️";
        else if (condition.includes("Clear")) icon = "☀️";
        else if (condition.includes("Snow")) icon = "❄️";
        else if (condition.includes("Thunder")) icon = "⛈";
        else if (condition.includes("Mist") || condition.includes("Fog")) icon = "🌫";

        const weatherEl = document.getElementById("weather");
        if (weatherEl) {
            weatherEl.innerText = `${icon} ${temp}°C`;
        }
    })
    .catch(() => {
        const weatherEl = document.getElementById("weather");
        if (weatherEl) {
            weatherEl.innerText = "🌤 --°C";
        }
    });
document.querySelectorAll(".horizontal-scroll-wrapper").forEach(wrapper => {
    const projects = wrapper.querySelector(".projects");
    const leftBtn = wrapper.querySelector(".scroll-btn.left");
    const rightBtn = wrapper.querySelector(".scroll-btn.right");

    leftBtn.addEventListener("click", () => {
        projects.scrollBy({ left: -300, behavior: "smooth" });
    });

    rightBtn.addEventListener("click", () => {
        projects.scrollBy({ left: 300, behavior: "smooth" });
    });
});

document.querySelectorAll(".toggle-btn").forEach(button => {

    button.addEventListener("click", () => {

        const content = button.nextElementSibling;

        document.querySelectorAll(".expand-content").forEach(el => {
            if (el !== content) el.classList.remove("active");
        });

        content.classList.toggle("active");

    });

});

