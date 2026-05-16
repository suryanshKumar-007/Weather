import { WEATHER_GRADIENTS, DAYS, WEATHER_ICONS } from "../constants/weather";

// Unix timestamp → "06:30 AM" format
export const formatTime = (unix) =>
  new Date(unix * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

// Weather condition → matching gradient background
export const getGradient = (condition) =>
  WEATHER_GRADIENTS[condition] || WEATHER_GRADIENTS.default;

// Weather icon code → emoji
export const getIcon = (iconCode) =>
  WEATHER_ICONS[iconCode] || "🌡️";

// OpenWeatherMap forecast list → group by day → 5 day summary
export const groupForecastByDay = (list) => {
  const days = {};

  list.forEach((item) => {
    const date = new Date(item.dt * 1000);
    const key = date.toDateString(); // e.g. "Mon May 19 2025"
    if (!days[key]) days[key] = [];
    days[key].push(item);
  });

  // Skip today (index 0), take next 5 days
  return Object.entries(days)
    .slice(1, 6)
    .map(([key, items]) => {
      const temps = items.map((i) => i.main.temp);
      const mid = items[Math.floor(items.length / 2)]; // middle item of the day

      return {
        day: DAYS[new Date(key).getDay()],
        high: Math.round(Math.max(...temps)),
        low: Math.round(Math.min(...temps)),
        icon: mid.weather[0].icon,
        description: mid.weather[0].main,
      };
    });
};