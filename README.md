# Weather App

Single-page client that fetches current conditions from OpenWeatherMap by city or browser geolocation.

## Features
- Search by city name or use browser geolocation to auto-detect coordinates.
- Displays icon, temperature, feels-like, description, humidity, wind, pressure, visibility, sunrise, and sunset.
- Shows loading/error states and hides the card until data arrives.

## Files
- `index.html` – UI layout and controls.
- `style.css` – styling.
- `app.js` – API calls and rendering logic.

## Installation / Setup
1) Get a free API key from https://openweathermap.org/api.
2) Download/clone the `APP WEATHER API` folder.
3) Open `app.js` and replace `API_KEY` with your key.
4) Optional: run a static server (`npx serve .`) to avoid any browser CORS quirks; `file://` generally works.

## Quick Start
1) Open `index.html` in a modern browser.  
2) Enter a city and click `Search`, or click `Use My Location` to fetch via geolocation.

## Notes
- Geolocation prompts the browser permission dialog; if denied, an error is shown.
- Results are returned in metric units (°C, m/s, km). Adjust the URL in `app.js` if you want imperial units.

