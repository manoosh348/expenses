// Athari Al-Aghbari
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import expenseImage from "../assets/expenses.jpg";

export default function Landing() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try { setUser(JSON.parse(storedUser)); }
      catch (e) { console.error("Error parsing user:", e); }
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const userName = user?.name || "Guest";
  const isAdmin = user?.role === "admin";

  return (
    <div style={styles.page}>

      {/* ─── HEADER ─── */}
      <header style={styles.header}>
        <div style={styles.headerLeft}>
          <h1 style={styles.logo}>💰 ExpenseTracker</h1>
          <p style={styles.tagline}>Manage your finances efficiently</p>
        </div>

        <div style={isSearchFocused
          ? { ...styles.searchBox, ...styles.searchBoxFocused }
          : styles.searchBox}
        >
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
          {!isAdmin ? (
            // USER navigation
            <>
              <button style={styles.navBtn} onClick={() => navigate("/home")}>
                📊 Expenses
              </button>
              <button style={styles.navBtn} onClick={() => navigate("/reports")}>
                📈 Reports
              </button>
              <button style={styles.navBtn} onClick={() => navigate("/profile")}>
                👤 Profile
              </button>
            </>
          ) : (
            // ADMIN navigation
            <>
              <button style={styles.adminNavBtn} onClick={() => navigate("/admin")}>
                👑 Dashboard
              </button>
              <button style={styles.adminNavBtn} onClick={() => navigate("/admin/categories")}>
                ⚙️ Categories
              </button>
              <button style={styles.adminNavBtn} onClick={() => navigate("/admin/report")}>
                📊 App Report
              </button>
            </>
          )}
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </header>

      {/* ─── ROLE BANNER ─── */}
      {isAdmin && (
        <div style={styles.adminBanner}>
          👑 Admin mode — you have full control over the system
        </div>
      )}

      {/* ─── MAIN ─── */}
      <main style={styles.mainContent}>

        {/* HERO */}
        <div style={styles.heroSection}>
          <div style={styles.heroText}>

            {/* Role badge */}
            <div style={styles.roleBadge}>
              {isAdmin
                ? <span style={styles.adminBadge}>👑 Administrator</span>
                : <span style={styles.userBadge}>👤 User</span>
              }
            </div>

            <h2 style={styles.heroTitle}>
              Welcome back, {userName}! 👋
            </h2>

            <p style={styles.heroDescription}>
              {isAdmin
                ? "Manage users, categories, and view anonymous spending reports across the app."
                : "Track, analyze, and optimize your spending with ease. Take control of your financial future today."
              }
            </p>

            {/* CTA buttons — different per role */}
            <div style={styles.ctaButtons}>
              {!isAdmin ? (
                <>
                  <button style={styles.primaryBtn} onClick={() => navigate("/add")}>
                    ➕ Add New Expense
                  </button>
                  <button style={styles.secondaryBtn} onClick={() => navigate("/home")}>
                    View All Expenses
                  </button>
                </>
              ) : (
                <>
                  <button style={styles.adminBtn} onClick={() => navigate("/admin")}>
                    👑 Open Admin Dashboard
                  </button>
                  <button style={styles.adminOutlineBtn} onClick={() => navigate("/admin/report")}>
                    📊 View App Report
                  </button>
                </>
              )}
            </div>
          </div>

          <div style={styles.heroImage}>
            <img
              src={expenseImage}
              alt="Financial management"
              style={styles.image}
            />
          </div>
        </div>

        {/* QUICK ACTIONS — different cards per role */}
        <section style={styles.featuresSection}>
          <h3 style={styles.sectionTitle}>
            {isAdmin ? "Admin Controls" : "Quick Actions"}
          </h3>

          {!isAdmin ? (
            // ── USER cards ──
            <div style={styles.featuresGrid}>
              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>📝</div>
                <h4 style={styles.featureTitle}>Log Expense</h4>
                <p style={styles.featureDescription}>
                  Quickly add new expenses to your tracker
                </p>
                <button style={styles.featureBtn} onClick={() => navigate("/add")}>
                  Add Now
                </button>
              </div>

              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>📊</div>
                <h4 style={styles.featureTitle}>View Reports</h4>
                <p style={styles.featureDescription}>
                  Analyze your personal spending patterns
                </p>
                <button style={styles.featureBtn} onClick={() => navigate("/reports")}>
                  View Reports
                </button>
              </div>

              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>💳</div>
                <h4 style={styles.featureTitle}>All Expenses</h4>
                <p style={styles.featureDescription}>
                  Browse all your recorded expenses
                </p>
                <button style={styles.featureBtn} onClick={() => navigate("/home")}>
                  Browse
                </button>
              </div>

              <div style={styles.featureCard}>
                <div style={styles.featureIcon}>👤</div>
                <h4 style={styles.featureTitle}>My Profile</h4>
                <p style={styles.featureDescription}>
                  View your location and account info
                </p>
                <button style={styles.featureBtn} onClick={() => navigate("/profile")}>
                  View Profile
                </button>
              </div>
            </div>
          ) : (
            // ── ADMIN cards ──
            <div style={styles.featuresGrid}>
              <div style={{ ...styles.featureCard, ...styles.adminCard }}>
                <div style={styles.featureIcon}>👑</div>
                <h4 style={styles.featureTitle}>Admin Dashboard</h4>
                <p style={styles.featureDescription}>
                  View and manage all users and their expenses
                </p>
                <button
                  style={styles.adminFeatureBtn}
                  onClick={() => navigate("/admin")}
                >
                  Open Dashboard
                </button>
              </div>

              <div style={{ ...styles.featureCard, ...styles.adminCard }}>
                <div style={styles.featureIcon}>⚙️</div>
                <h4 style={styles.featureTitle}>Manage Categories</h4>
                <p style={styles.featureDescription}>
                  Add or delete expense categories for all users
                </p>
                <button
                  style={styles.adminFeatureBtn}
                  onClick={() => navigate("/admin/categories")}
                >
                  Manage
                </button>
              </div>

              <div style={{ ...styles.featureCard, ...styles.adminCard }}>
                <div style={styles.featureIcon}>📊</div>
                <h4 style={styles.featureTitle}>App Report</h4>
                <p style={styles.featureDescription}>
                  Anonymous spending summary across all users
                </p>
                <button
                  style={styles.adminFeatureBtn}
                  onClick={() => navigate("/admin/report")}
                >
                  View Report
                </button>
              </div>

              <div style={{ ...styles.featureCard, ...styles.adminCard }}>
                <div style={styles.featureIcon}>👥</div>
                <h4 style={styles.featureTitle}>Manage Users</h4>
                <p style={styles.featureDescription}>
                  View and delete registered user accounts
                </p>
                <button
                  style={styles.adminFeatureBtn}
                  onClick={() => navigate("/admin")}
                >
                  View Users
                </button>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* ─── FOOTER ─── */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>
          © 2026 ExpenseTracker. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
    display: "flex",
    flexDirection: "column",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },

  // ── Header ──
  header: {
    background: "white",
    padding: "16px 32px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
    borderBottom: "1px solid #e0e0e0",
    position: "sticky",
    top: 0,
    zIndex: 100,
    flexWrap: "wrap",
    gap: 10,
  },
  headerLeft: { flex: 1, minWidth: 150 },
  logo: {
    fontSize: 22,
    fontWeight: "700",
    margin: 0,
    color: "#2c3e50",
  },
  tagline: {
    fontSize: 12,
    color: "#95a5a6",
    margin: "4px 0 0 0",
  },
  searchBox: {
    flex: 2,
    maxWidth: 380,
    margin: "0 20px",
    background: "#f8f9fa",
    border: "1.5px solid #e0e0e0",
    padding: "10px 16px",
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    gap: 10,
    transition: "all 0.2s",
  },
  searchBoxFocused: {
    background: "#fff",
    borderColor: "#3498db",
    boxShadow: "0 0 0 3px rgba(52,152,219,0.1)",
  },
  searchIcon: { fontSize: 16, color: "#95a5a6" },
  input: {
    border: "none",
    outline: "none",
    background: "transparent",
    fontSize: 14,
    flex: 1,
    color: "#2c3e50",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    flex: 1,
    justifyContent: "flex-end",
    flexWrap: "wrap",
  },
  navBtn: {
    background: "transparent",
    color: "#2c3e50",
    border: "1px solid #e0e0e0",
    padding: "8px 13px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 13,
    fontWeight: "600",
  },
  adminNavBtn: {
    background: "#f3e8ff",
    color: "#7e22ce",
    border: "1px solid #d8b4fe",
    padding: "8px 13px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 13,
    fontWeight: "600",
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
  },

  // ── Banner ──
  adminBanner: {
    background: "#7e22ce",
    color: "white",
    textAlign: "center",
    padding: "10px 20px",
    fontSize: 14,
    fontWeight: "600",
  },

  // ── Main ──
  mainContent: {
    flex: 1,
    padding: "40px 32px",
    maxWidth: 1400,
    margin: "0 auto",
    width: "100%",
    boxSizing: "border-box",
  },

  // ── Hero ──
  heroSection: {
    display: "flex",
    alignItems: "center",
    gap: 48,
    marginBottom: 50,
    background: "white",
    borderRadius: 16,
    padding: 40,
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
    flexWrap: "wrap",
  },
  heroText: { flex: 1, minWidth: 280 },
  roleBadge: { marginBottom: 14 },
  adminBadge: {
    background: "#f3e8ff",
    color: "#7e22ce",
    padding: "5px 14px",
    borderRadius: 20,
    fontSize: 13,
    fontWeight: "600",
    border: "1px solid #d8b4fe",
  },
  userBadge: {
    background: "#e0f2fe",
    color: "#0369a1",
    padding: "5px 14px",
    borderRadius: 20,
    fontSize: 13,
    fontWeight: "600",
    border: "1px solid #bae6fd",
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "700",
    color: "#2c3e50",
    margin: "0 0 12px 0",
    lineHeight: 1.3,
  },
  heroDescription: {
    fontSize: 15,
    color: "#7f8c8d",
    margin: "0 0 22px 0",
    lineHeight: 1.6,
  },
  ctaButtons: { display: "flex", gap: 12, flexWrap: "wrap" },
  primaryBtn: {
    background: "#3498db",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "600",
  },
  secondaryBtn: {
    background: "white",
    color: "#3498db",
    border: "2px solid #3498db",
    padding: "10px 22px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "600",
  },
  adminBtn: {
    background: "#7e22ce",
    color: "white",
    border: "none",
    padding: "12px 22px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "600",
  },
  adminOutlineBtn: {
    background: "white",
    color: "#7e22ce",
    border: "2px solid #7e22ce",
    padding: "10px 22px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: "600",
  },
  heroImage: { flex: 1, minWidth: 260 },
  image: {
    width: "100%",
    height: "auto",
    borderRadius: 12,
    objectFit: "cover",
  },

  // ── Feature cards ──
  featuresSection: { marginBottom: 40 },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#2c3e50",
    margin: "0 0 20px 0",
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 20,
  },
  featureCard: {
    background: "white",
    padding: 24,
    borderRadius: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    textAlign: "center",
    border: "1px solid #f0f0f0",
  },
  adminCard: {
    border: "1px solid #d8b4fe",
    background: "#faf5ff",
  },
  featureIcon: { fontSize: 36, marginBottom: 12 },
  featureTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#2c3e50",
    margin: "0 0 8px 0",
  },
  featureDescription: {
    fontSize: 13,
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
  },
  adminFeatureBtn: {
    background: "#7e22ce",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 13,
    fontWeight: "600",
  },

  // ── Footer ──
  footer: {
    background: "white",
    padding: "20px 32px",
    textAlign: "center",
    borderTop: "1px solid #e0e0e0",
    marginTop: "auto",
  },
  footerText: { margin: 0, fontSize: 13, color: "#95a5a6" },
};