# SkyCast - Real-Time Weather Forecast & Climate Telemetry App

Search any city in the world and get live weather: temperature, conditions with dynamic icons, humidity, wind,
pressure, UV index, sunrise/sunset and a 5-day forecast. The background gradient and animation change with the weather
(sunny, cloudy, rain, snow, thunderstorm, fog) and with day or night.

## Features
- City search with live suggestions while you type (and "City, Country" to pick the right one)
- 📍 "Use my location" button and recent searches (saved in the browser)
- °C / °F switch (also switches km/h and mph)
- Loading spinner, 10 second timeout, and friendly errors: unknown city, empty search, no internet, location denied
- Animated backgrounds: sun glow, rain, snow, lightning, drifting clouds, twinkling stars at night
- Mobile responsive layout (CSS Flexbox + Grid)

## Technologies
HTML5, CSS3 (Flexbox, Grid, animations), JavaScript ES6+ (Fetch API, async/await, try/catch, Array.map()).
Data: [Open-Meteo](https://open-meteo.com/) - free, no API key, no sign-up.

## About the 📍 location button
Exact location needs `https` or `localhost` (not a plain file), browser permission, and device location services turned on.
If exact location fails, the app falls back to an approximate location from your internet connection (via ipwho.is).

## Run
Double-click `index.html` (internet connection needed), or use the VS Code "Live Server" extension.

## Deploy (for the deliverable)
1. Create a GitHub repository and upload these files (`index.html`, `style.css`, `script.js`, `README.md`).
2. Repository Settings -> Pages -> Deploy from branch `main` / root. Your live URL appears after a minute.
   (Vercel or Netlify also work: import the repository, no build settings needed.)

## Using OpenWeatherMap or WeatherAPI instead
The task suggests OpenWeatherMap. This project uses Open-Meteo so it works without a key. To use OpenWeatherMap:
get a free key, then change the two URLs and the `render()` field names in `script.js`. Never publish a secret key
in a public repository (a free OpenWeatherMap key in a student project is common, but keep it limited).

## Files
- `index.html` - page structure
- `style.css` - themes, glass cards, animations, responsive rules
- `script.js` - API calls, error handling, rendering, effects
