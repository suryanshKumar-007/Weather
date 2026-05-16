# 🌤️ Wheather — Weather App

A clean, responsive weather app built with React. Search any city or use your current location to get real-time weather data and a 5-day forecast.

## ✨ Features

- 🔍 Search weather by city name
- 📍 GPS-based current location detection
- 🌡️ Toggle between Celsius and Fahrenheit
- 📅 5-day weather forecast
- 🕐 Search history (saved locally)
- 🎨 Dynamic backgrounds based on weather condition
- 📱 Fully responsive design

## 🛠️ Tech Stack

- **React** — UI library
- **Vite** — Build tool
- **OpenWeatherMap API** — Weather data
- **LocalStorage** — Persistent search history

## 📁 Project Structure

```
src/
├── App.jsx
├── components/
│   ├── SearchBar.jsx
│   ├── WeatherCard.jsx
│   ├── ForecastCard.jsx
│   └── SearchHistory.jsx
├── hooks/
│   └── useWeather.js
├── utils/
│   └── helpers.js
├── constants/
│   └── weather.js
└── styles/
    └── styles.js
```

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/your-username/wheather.git
cd wheather
```

### 2. Install dependencies
```bash
npm install
```

### 3. Add your API key

Create a `.env` file in the root directory:
```
VITE_API_KEY=your_openweathermap_api_key
```

Get your free API key at [openweathermap.org](https://openweathermap.org/api)

### 4. Run locally
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
```

## 🌐 Live Demo

[View Live →](https://your-render-link.onrender.com)

## 📸 Screenshot

> Add a screenshot of your app here

## 📄 License

MIT License
