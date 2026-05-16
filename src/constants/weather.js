
export const API_KEY = import.meta.env.VITE_API_KEY;
export const BASE_URL = "https://api.openweathermap.org/data/2.5";


export const WEATHER_GRADIENTS = {
  Clear:        "linear-gradient(135deg, #f7931e 0%, #ff6b35 40%, #c0392b 100%)",
  Clouds:       "linear-gradient(135deg, #636e72 0%, #74b9ff 60%, #a29bfe 100%)",
  Rain:         "linear-gradient(135deg, #2d3436 0%, #0984e3 50%, #74b9ff 100%)",
  Drizzle:      "linear-gradient(135deg, #2d3436 0%, #6c5ce7 50%, #a29bfe 100%)",
  Thunderstorm: "linear-gradient(135deg, #0d0d0d 0%, #2d3436 50%, #6c5ce7 100%)",
  Snow:         "linear-gradient(135deg, #dfe6e9 0%, #b2bec3 40%, #74b9ff 100%)",
  Mist:         "linear-gradient(135deg, #b2bec3 0%, #dfe6e9 50%, #a29bfe 100%)",
  default:      "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
};


export const WEATHER_ICONS = {
  "01d": "☀️",  "01n": "🌙",
  "02d": "⛅",  "02n": "🌤️",
  "03d": "☁️",  "03n": "☁️",
  "04d": "☁️",  "04n": "☁️",
  "09d": "🌧️", "09n": "🌧️",
  "10d": "🌦️", "10n": "🌧️",
  "11d": "⛈️", "11n": "⛈️",
  "13d": "❄️",  "13n": "❄️",
  "50d": "🌫️", "50n": "🌫️",
};


export const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];