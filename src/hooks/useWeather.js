import { useState, useCallback, useEffect } from "react";
import { API_KEY, BASE_URL } from "../constants/weather";
import { getGradient } from "../utils/helpers";
import { WEATHER_GRADIENTS } from "../constants/weather";


export function useWeather() {
  const [weather, setWeather]     = useState(null);
  const [forecast, setForecast]   = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState("");
  const [unit, setUnit]           = useState("metric");
  const [background, setBackground] = useState(WEATHER_GRADIENTS.default);

  
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("weatherHistory") || "[]");
    } catch {
      return [];
    }
  });

  
  const saveHistory = useCallback((city) => {
    setHistory((prev) => {
      const updated = [
        city,
        ...prev.filter((c) => c.toLowerCase() !== city.toLowerCase()),
      ].slice(0, 6); // max 6 cities
      localStorage.setItem("weatherHistory", JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    localStorage.removeItem("weatherHistory");
  }, []);

  
  const fetchWeather = useCallback(
    async (params) => {
      setLoading(true);
      setError("");

      try {
        const qStr = new URLSearchParams({
          ...params,
          units: unit,
          appid: API_KEY,
        }).toString();

        
        const [wRes, fRes] = await Promise.all([
          fetch(`${BASE_URL}/weather?${qStr}`),
          fetch(`${BASE_URL}/forecast?${qStr}`),
        ]);

        if (!wRes.ok) {
          const err = await wRes.json();
          throw new Error(err.message || "City not found");
        }

        const [wData, fData] = await Promise.all([wRes.json(), fRes.json()]);

        setWeather(wData);
        setForecast(fData);
        setBackground(getGradient(wData.weather[0].main));
        saveHistory(wData.name);
      } catch (e) {
        setError(e.message || "Something went wrong. Please try again.");
        setWeather(null);
        setForecast(null);
      } finally {
        setLoading(false); // hamesha band karo spinner
      }
    },
    [unit, saveHistory]
  );

  
  const handleSearch = useCallback(
    (city) => fetchWeather({ q: city }),
    [fetchWeather]
  );

  
  const handleGPS = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        fetchWeather({ lat: coords.latitude, lon: coords.longitude }),
      () => {
        setLoading(false);
        setError("Location access denied. Please enable location permissions.");
      }
    );
  }, [fetchWeather]);

  
  const toggleUnit = useCallback(() => {
    setUnit((u) => (u === "metric" ? "imperial" : "metric"));
  }, []);

  useEffect(() => {
    if (weather) fetchWeather({ q: weather.name });
    
  }, [unit]);

  
  return {
    weather,
    forecast,
    loading,
    error,
    unit,
    background,
    history,
    handleSearch,
    handleGPS,
    toggleUnit,
    clearHistory,
  };
}