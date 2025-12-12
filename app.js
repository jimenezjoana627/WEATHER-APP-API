const API_KEY = "dbc58f7ea880d54cd2af92e36c04e7a7"; // Replace with your OpenWeatherMap API key
const BASE = "https://api.openweathermap.org/data/2.5/weather";

// Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const geoBtn = document.getElementById("geoBtn");
const statusEl = document.getElementById("status");
const weatherCard = document.getElementById("weatherCard");

const weatherIcon = document.getElementById("weatherIcon");
const tempEl = document.getElementById("temp");
const descEl = document.getElementById("description");
const feelsEl = document.getElementById("feels");
const humidityEl = document.getElementById("humidity");
const windEl = document.getElementById("wind");

const locNameEl = document.getElementById("locName");
const sunriseEl = document.getElementById("sunrise");
const sunsetEl = document.getElementById("sunset");
const pressureEl = document.getElementById("pressure");
const visibilityEl = document.getElementById("visibility");

function urlByCity(city) {
    return `${BASE}?q=${city}&units=metric&appid=${API_KEY}`;
}

function urlByCoords(lat, lon) {
    return `${BASE}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
}

// Fetch
async function fetchWeather(url) {
    try {
        statusEl.textContent = "Loading...";
        weatherCard.hidden = true;

        const res = await fetch(url);
        if (!res.ok) throw new Error("City not found or API error.");

        const data = await res.json();
        renderWeather(data);
    } catch (err) {
        statusEl.textContent = "Error: " + err.message;
    }
}

function renderWeather(data) {
    const w = data.weather[0];
    const m = data.main;
    const sys = data.sys;

    tempEl.textContent = Math.round(m.temp) + "°C";
    descEl.textContent = w.description;
    feelsEl.textContent = "Feels: " + Math.round(m.feels_like) + "°C";
    humidityEl.textContent = "Humidity: " + m.humidity + "%";
    windEl.textContent = "Wind: " + data.wind.speed + " m/s";

    weatherIcon.innerHTML =
        `<img src="https://openweathermap.org/img/wn/${w.icon}@2x.png" width="70">`;

    locNameEl.textContent = data.name + ", " + sys.country;
    sunriseEl.textContent = new Date(sys.sunrise * 1000).toLocaleTimeString();
    sunsetEl.textContent = new Date(sys.sunset * 1000).toLocaleTimeString();
    pressureEl.textContent = m.pressure + " hPa";
    visibilityEl.textContent = (data.visibility / 1000) + " km";

    weatherCard.hidden = false;
    statusEl.textContent = "Updated.";
}

// Events
searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (!city) {
        statusEl.textContent = "Enter a city name.";
        return;
    }
    fetchWeather(urlByCity(city));
});

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchBtn.click();
});

geoBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
        statusEl.textContent = "Geolocation not supported.";
        return;
    }

    statusEl.textContent = "Getting location...";
    navigator.geolocation.getCurrentPosition(
        pos => {
            const { latitude, longitude } = pos.coords;
            fetchWeather(urlByCoords(latitude, longitude));
        },
        err => {
            statusEl.textContent = "Location error: " + err.message;
        }
    );
});
