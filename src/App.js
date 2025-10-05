import React, { useState } from "react";

export default function App() {
  const [city, setCity] = useState("New York");
  const [year, setYear] = useState(2020);
  const [healthScore, setHealthScore] = useState(null);

  const calculateScore = () => {
    // Simple demo formula (pretend NASA data is being used)
    const score = Math.round(50 + Math.random() * 50 - (2025 - year) * 0.5);
    setHealthScore(score);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🌍 CityScapeAI Demo</h1>
      <p style={styles.subtitle}>Smarter cities from space — powered by NASA Earth data</p>

      <div style={styles.card}>
        <label>
          <b>City:</b>{" "}
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            style={styles.input}
          />
        </label>

        <label>
          <b>Year:</b>{" "}
          <input
            type="range"
            min="2000"
            max="2025"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />{" "}
          {year}
        </label>

        <button onClick={calculateScore} style={styles.button}>
          Get Urban Health Score
        </button>

        {healthScore !== null && (
          <div style={styles.result}>
            <h3>
              🏙️ {city} — Health Score:{" "}
              <span style={{ color: scoreColor(healthScore) }}>{healthScore}</span>
            </h3>
            <p>
              {healthScore > 75
                ? "Excellent sustainability!"
                : healthScore > 50
                ? "Moderate — could improve green cover."
                : "Poor — high heat or low vegetation detected."}
            </p>
          </div>
        )}
      </div>

      <p style={{ marginTop: 40, color: "#666" }}>
        (Demo uses random data — imagine this powered by NASA MODIS, Landsat, and VIIRS.)
      </p>
    </div>
  );
}

function scoreColor(score) {
  if (score >= 75) return "green";
  if (score >= 50) return "orange";
  return "red";
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    padding: "2rem",
    backgroundColor: "#f7fafc",
    minHeight: "100vh",
  },
  title: {
    fontSize: "2rem",
    color: "#1e3a8a",
  },
  subtitle: {
    color: "#555",
    marginBottom: "2rem",
  },
  card: {
    backgroundColor: "white",
    display: "inline-block",
    padding: "2rem",
    borderRadius: "1rem",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  input: {
    margin: "0.5rem",
    padding: "0.3rem",
  },
  button: {
    marginTop: "1rem",
    backgroundColor: "#2563eb",
    color: "white",
    padding: "0.5rem 1rem",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  result: {
    marginTop: "1rem",
  },
};

