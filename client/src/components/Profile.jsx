// Manar Al-Khatri
import React, { useState, useEffect } from "react";
import axios from "axios";

const Profile = () => {
  const [ip, setIp] = useState(null);
  const [country, setCountry] = useState(null);
  const [region, setRegion] = useState(null);
  const [loading, setLoading] = useState(true);

  const getGeoLocationData = async () => {
    try {
      const response = await axios.get("http://ip-api.com/json/");
      setIp(response.data.query || "Not available");
      setCountry(response.data.country || "Not available");
      setRegion(response.data.regionName || "Not available");
    } catch (error) {
      console.error("❌ Error:", error.message);
      setIp("Not available");
      setCountry("Not available");
      setRegion("Not available");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getGeoLocationData();
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.avatar}>👤</div>
          <h2 style={styles.title}>My Profile</h2>
          <p style={styles.subtitle}>Location Information</p>
        </div>

        {/* Info Section */}
        {loading ? (
          <div style={styles.loading}>⏳ Fetching location...</div>
        ) : (
          <div style={styles.infoContainer}>

            <div style={styles.infoRow}>
              <span style={styles.icon}>🌐</span>
              <div>
                <p style={styles.label}>IP Address</p>
                <p style={styles.value}>{ip}</p>
              </div>
            </div>

            <div style={styles.divider} />

            <div style={styles.infoRow}>
              <span style={styles.icon}>🏳️</span>
              <div>
                <p style={styles.label}>Country</p>
                <p style={styles.value}>{country}</p>
              </div>
            </div>

            <div style={styles.divider} />

            <div style={styles.infoRow}>
              <span style={styles.icon}>📍</span>
              <div>
                <p style={styles.label}>Region</p>
                <p style={styles.value}>{region}</p>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    background: "white",
    borderRadius: 20,
    padding: 40,
    width: "100%",
    maxWidth: 400,
    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
  },
  header: {
    textAlign: "center",
    marginBottom: 30,
  },
  avatar: {
    fontSize: 60,
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2c3e50",
    margin: 0,
  },
  subtitle: {
    color: "#7f8c8d",
    fontSize: 14,
    marginTop: 5,
  },
  loading: {
    textAlign: "center",
    color: "#7f8c8d",
    fontSize: 16,
    padding: 20,
  },
  infoContainer: {
    background: "#f8f9fa",
    borderRadius: 12,
    padding: 20,
  },
  infoRow: {
    display: "flex",
    alignItems: "center",
    gap: 15,
    padding: "10px 0",
  },
  icon: {
    fontSize: 28,
  },
  label: {
    margin: 0,
    fontSize: 12,
    color: "#7f8c8d",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  value: {
    margin: 0,
    fontSize: 16,
    fontWeight: "bold",
    color: "#2c3e50",
    marginTop: 2,
  },
  divider: {
    height: 1,
    background: "#e0e0e0",
    margin: "5px 0",
  },
};

export default Profile;