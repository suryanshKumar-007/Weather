import { useWeather } from "./hooks/useWeather";
import { styles } from "./styles/styles";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import SearchHistory from "./components/SearchHistory";

export default function App() {
  // Saari logic hook se aa rahi hai — yahan sirf UI hai
  const {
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
  } = useWeather();

  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:wght@300;400;600&display=swap"
        rel="stylesheet"
      />

      {/* Dynamic background — weather ke hisaab se badlta hai */}
      <div style={{ ...styles.app, background }}>
        <div style={styles.noise} />

        <div style={styles.container}>
          {/* Header */}
          <div style={styles.header}>
            <p style={styles.appTitle}>Weather</p>
          </div>

          {/* Search + GPS + Unit Toggle */}
          <SearchBar
            onSearch={handleSearch}
            onGPS={handleGPS}
            unit={unit}
            onToggleUnit={toggleUnit}
            loading={loading}
          />

          {/* Error Message */}
          {error && <div style={styles.error}>⚠️ {error}</div>}

          {/* Loading */}
          {loading && (
            <div style={styles.loading}>Fetching weather data…</div>
          )}

          {/* Weather Card */}
          {!loading && weather && <WeatherCard data={weather} unit={unit} />}

          {/* Forecast Card */}
          {!loading && forecast && <ForecastCard data={forecast} unit={unit} />}

          {/* Placeholder — jab koi search nahi hua */}
          {!loading && !weather && !error && (
            <div style={styles.placeholder}>
              <div style={styles.placeholderIcon}>🌤️</div>
              <p style={styles.placeholderText}>
                Search for a city or use your
                <br />
                location to get started
              </p>
            </div>
          )}

          {/* Search History */}
          <SearchHistory
            history={history}
            onSelect={handleSearch}
            onClear={clearHistory}
          />
        </div>
      </div>
    </>
  );
}