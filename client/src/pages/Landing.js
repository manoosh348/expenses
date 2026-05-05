import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import expenseImage from "../assets/expenses.jpg";

export default function Landing() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    // Get user from localStorage
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // Fallback if user data is not available
  const userName = user?.name || "Guest";

  return (
    <div style={styles.page}>
      {/* HEADER */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <h1 style={styles.logo}>💰 ExpenseTracker</h1>
          <p style={styles.tagline}>Manage your finances efficiently</p>
        </div>

        <div style={isSearchFocused ? { ...styles.searchBox, ...styles.searchBoxFocused } : styles.searchBox}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search transactions..."
            style={styles.input}
            onFocus={() => setIsSearchFocused(true)}
            onBlur={() => setIsSearchFocused(false)}
          />
        </div>

        <div style={styles.headerRight}>
          <button style={styles.navBtn} onClick={() => navigate("/home")}>
            📊 Expenses
          </button>
          <button style={styles.navBtn} onClick={() => navigate("/reports")}>
            📈 Reports
          </button>

          <button style={styles.logoutBtn} onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main style={styles.mainContent}>
        <div style={styles.heroSection}>
          <div style={styles.heroText}>
            <h2 style={styles.heroTitle}>Welcome back, {userName}! 👋</h2>
            <p style={styles.heroDescription}>
              Track, analyze, and optimize your spending with ease. Take control of your financial future today.
            </p>
            <div style={styles.ctaButtons}>
              <button style={styles.primaryBtn} onClick={() => navigate("/add")}>
                ➕ Add New Expense
              </button>
              <button style={styles.secondaryBtn} onClick={() => navigate("/home")}>
                View All Expenses
              </button>
            </div>
          </div>

          <div style={styles.heroImage}>
            <img src={expenseImage} alt="Financial management" style={styles.image} />
          </div>
        </div>

        {/* QUICK FEATURES */}
        <section style={styles.featuresSection}>
          <h3 style={styles.sectionTitle}>Quick Actions</h3>
          <div style={styles.featuresGrid}>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>📝</div>
              <h4 style={styles.featureTitle}>Log Expense</h4>
              <p style={styles.featureDescription}>Quickly add new expenses to your tracker</p>
              <button style={styles.featureBtn} onClick={() => navigate("/add")}>
                Add Now
              </button>
            </div>

            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>📊</div>
              <h4 style={styles.featureTitle}>View Reports</h4>
              <p style={styles.featureDescription}>Analyze your spending patterns</p>
              <button style={styles.featureBtn} onClick={() => navigate("/reports")}>
                View Reports
              </button>
            </div>

            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>💳</div>
              <h4 style={styles.featureTitle}>All Expenses</h4>
              <p style={styles.featureDescription}>Browse all your recorded expenses</p>
              <button style={styles.featureBtn} onClick={() => navigate("/home")}>
                Browse
              </button>
            </div>
          </div>
        </section>
      </main>


      {/* FOOTER */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>© 2026 ExpenseTracker. All rights reserved.</p>
      </footer>
    </div>
  );
}

/* 🎨 PROFESSIONAL STYLES */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },

  header: {
    background: "white",
    padding: "16px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 12px rgba(0, 0, 0, 0.08)",
    borderBottom: "1px solid #e0e0e0",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },

  headerLeft: {
    flex: 1,
  },

  logo: {
    fontSize: 24,
    fontWeight: "700",
    margin: 0,
    color: "#2c3e50",
    letterSpacing: "-0.5px",
  },

  tagline: {
    fontSize: 12,
    color: "#95a5a6",
    margin: "4px 0 0 0",
    fontWeight: "500",
  },

  searchBox: {
    flex: 2,
    maxWidth: 400,
    margin: "0 32px",
    background: "#f8f9fa",
    border: "1.5px solid #e0e0e0",
    padding: "10px 16px",
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    gap: 12,
    transition: "all 0.3s ease",
  },

  searchBoxFocused: {
    background: "#ffffff",
    borderColor: "#3498db",
    boxShadow: "0 0 0 3px rgba(52, 152, 219, 0.1)",
  },

  searchIcon: {
    fontSize: 18,
    color: "#95a5a6",
  },

  input: {
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: 14,
    flex: 1,
    color: "#2c3e50",
    fontFamily: "inherit",
  },

  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    flex: 1,
    justifyContent: "flex-end",
  },

  navBtn: {
    background: "transparent",
    color: "#2c3e50",
    border: "1px solid #e0e0e0",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "600",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
  },

  userInfo: {
    background: "#ecf0f1",
    color: "#2c3e50",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "default",
    fontSize: 13,
    fontWeight: "600",
    fontFamily: "inherit",
  },

  logoutBtn: {
    background: "#e74c3c",
    color: "white",
    border: "none",
    padding: "8px 16px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 13,
    fontWeight: "600",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
  },

  mainContent: {
    flex: 1,
    padding: "40px 32px",
    maxWidth: 1400,
    margin: "0 auto",
    width: "100%",
  },

  heroSection: {
    display: "flex",
    alignItems: "center",
    gap: 48,
    marginBottom: 60,
    background: "white",
    borderRadius: 12,
    padding: "40px",
    boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
  },

  heroText: {
    flex: 1,
    minWidth: 300,
  },

  heroTitle: {
    fontSize: 32,
    fontWeight: "700",
    color: "#2c3e50",
    margin: "0 0 16px 0",
    lineHeight: 1.3,
  },

  heroDescription: {
    fontSize: 16,
    color: "#7f8c8d",
    margin: "0 0 24px 0",
    lineHeight: 1.6,
  },

  ctaButtons: {
    display: "flex",
    gap: 16,
    flexWrap: "wrap",
  },

  primaryBtn: {
    background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
    color: "white",
    border: "none",
    padding: "12px 24px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "600",
    transition: "all 0.3s ease",
    boxShadow: "0 4px 12px rgba(52, 152, 219, 0.3)",
    fontFamily: "inherit",
  },

  secondaryBtn: {
    background: "white",
    color: "#3498db",
    border: "2px solid #3498db",
    padding: "10px 24px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "600",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
  },

  heroImage: {
    flex: 1,
    minWidth: 300,
  },

  image: {
    width: "100%",
    height: "auto",
    borderRadius: 12,
    objectFit: "cover",
  },

  featuresSection: {
    marginBottom: 40,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2c3e50",
    margin: "0 0 24px 0",
  },

  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 24,
  },

  featureCard: {
    background: "white",
    padding: 24,
    borderRadius: 12,
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
    transition: "all 0.3s ease",
    textAlign: "center",
    border: "1px solid #f0f0f0",
  },

  featureIcon: {
    fontSize: 40,
    marginBottom: 16,
  },

  featureTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2c3e50",
    margin: "0 0 8px 0",
  },

  featureDescription: {
    fontSize: 14,
    color: "#7f8c8d",
    margin: "0 0 16px 0",
    lineHeight: 1.5,
  },

  featureBtn: {
    background: "#3498db",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 13,
    fontWeight: "600",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
  },

  fab: {
    position: "fixed",
    bottom: 32,
    right: 32,
    width: 56,
    height: 56,
    borderRadius: "50%",
    border: "none",
    background: "linear-gradient(135deg, #3498db 0%, #2980b9 100%)",
    color: "white",
    fontSize: 24,
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(52, 152, 219, 0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    transition: "all 0.3s ease",
    fontFamily: "inherit",
    zIndex: 50,
  },

  footer: {
    background: "white",
    padding: "20px 32px",
    textAlign: "center",
    borderTop: "1px solid #e0e0e0",
    marginTop: "auto",
  },

  footerText: {
    margin: 0,
    fontSize: 13,
    color: "#95a5a6",
  },
};