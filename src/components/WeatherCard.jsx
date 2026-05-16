import { styles } from "../styles/styles";
import { formatTime, getIcon } from "../utils/helpers";


export default function WeatherCard({ data, unit }) {
  const temp       = Math.round(data.main.temp);
  const feels      = Math.round(data.main.feels_like);
  const icon       = getIcon(data.weather[0].icon);
  const unitSymbol = unit === "metric" ? "C" : "F";
  const windUnit   = unit === "metric" ? "m/s" : "mph";

  return (
    <div style={styles.card}>
      {/* City Name + Country */}
      <h2 style={styles.cityName}>{data.name}</h2>
      <span style={styles.countryBadge}>{data.sys.country}</span>

      {/* Temperature + Icon */}
      <div style={styles.tempRow}>
        <div>
          <div style={styles.tempMain}>
            {temp}
            <span style={styles.tempUnit}>°{unitSymbol}</span>
          </div>
          <div style={styles.description}>{data.weather[0].description}</div>
          <div style={styles.feelsLike}>
            Feels like {feels}°{unitSymbol}
          </div>
        </div>
        <div style={styles.weatherIcon}>{icon}</div>
      </div>

      {/* Stats Grid: Humidity, Wind, Pressure */}
      <div style={styles.statsGrid}>
        <div style={styles.statBox}>
          <div style={styles.statLabel}>Humidity</div>
          <div style={styles.statValue}>{data.main.humidity}%</div>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statLabel}>Wind</div>
          <div style={styles.statValue}>{data.wind.speed} {windUnit}</div>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statLabel}>Pressure</div>
          <div style={styles.statValue}>{data.main.pressure}hPa</div>
        </div>
      </div>

      
      <div style={styles.sunRow}>
        <div style={styles.sunItem}>🌅 {formatTime(data.sys.sunrise)}</div>
        <div style={styles.sunItem}>🌇 {formatTime(data.sys.sunset)}</div>
        <div style={styles.sunItem}>👁️ {(data.visibility / 1000).toFixed(1)}km</div>
      </div>
    </div>
  );
}