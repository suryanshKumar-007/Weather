import { styles } from "../styles/styles";


export default function SearchHistory({ history, onSelect, onClear }) {
  
  if (!history.length) return null;

  return (
    <div style={styles.historyCard}>
      <div style={styles.historyHeader}>
        <span style={styles.historyTitle}>Recent Searches</span>
        <button style={styles.clearBtn} onClick={onClear}>
          Clear all
        </button>
      </div>

      <div style={styles.historyList}>
        {history.map((city, i) => (
          <button
            key={i}
            style={styles.historyChip}
            onClick={() => onSelect(city)}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}