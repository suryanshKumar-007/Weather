import { styles } from "../styles/styles";
import { groupForecastByDay, getIcon } from "../utils/helpers";


export default function ForecastCard({ data, unit }) {
  const days       = groupForecastByDay(data.list);
  const unitSymbol = unit === "metric" ? "C" : "F";

  return (
    <div style={styles.forecastCard}>
      <div style={styles.forecastTitle}>5-Day Forecast</div>

      {days.map((d, i) => (
        <div
          key={i}
          style={{
            ...styles.forecastRow,
            
            ...(i === days.length - 1 ? { borderBottom: "none" } : {}),
          }}
        >
          <span style={styles.forecastDay}>{d.day}</span>
          <span style={styles.forecastIcon}>{getIcon(d.icon)}</span>
          <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)" }}>
            {d.description}
          </span>
          <div style={styles.forecastTemps}>
            <span style={styles.highTemp}>{d.high}°{unitSymbol}</span>
            <span style={styles.lowTemp}>{d.low}°{unitSymbol}</span>
          </div>
        </div>
      ))}
    </div>
  );
}