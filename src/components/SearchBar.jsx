import { useState } from "react";
import { styles } from "../styles/styles";


export default function SearchBar({ onSearch, onGPS, unit, onToggleUnit, loading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // page reload rokta hai
    if (query.trim()) onSearch(query.trim());
  };

  return (
    <div>
      {/* Search Input */}
      <form onSubmit={handleSubmit} style={styles.searchWrapper}>
        <input
          style={styles.searchInput}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search city..."
          disabled={loading}
        />
        <button type="submit" style={styles.searchBtn} disabled={loading}>
          🔍
        </button>
      </form>

      {/* GPS + Unit Toggle */}
      <div style={styles.btnRow}>
        <button style={styles.gpsBtn} onClick={onGPS} disabled={loading}>
           Use My Location
        </button>
        <button style={styles.unitToggle} onClick={onToggleUnit}>
          °{unit === "metric" ? "C" : "F"}
        </button>
      </div>
    </div>
  );
}