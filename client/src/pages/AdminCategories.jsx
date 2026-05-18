// Athari Al-Aghbari
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function AdminCategories() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [search, setSearch] = useState("");

  const loadCategories = async () => {
    try {
      setPageLoading(true);
      const res = await api.get("/categories");
      setCategories(res.data || []);
    } catch (err) {
      console.log("Error loading categories:", err);
    } finally {
      setPageLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const addCategory = async () => {
    if (!name.trim()) return;
    setLoading(true);
    try {
      await api.post("/categories", { name: name.trim() });
      setName("");
      loadCategories();
    } catch (err) {
      alert("Error: " + (err.response?.data?.message || "Try again"));
    } finally {
      setLoading(false);
    }
  };

  const deleteCategory = async (id, catName) => {
    if (!window.confirm(`Delete "${catName}"? This cannot be undone.`)) return;
    try {
      await api.delete(`/categories/${id}`);
      loadCategories();
    } catch (err) {
      alert("Error deleting category");
    }
  };

  const addDefaultCategories = async () => {
    const defaults = [
      { name: "Food", icon: "🍔" },
      { name: "Transport", icon: "🚗" },
      { name: "Entertainment", icon: "🎮" },
      { name: "Shopping", icon: "🛍️" },
      { name: "Bills", icon: "💡" },
      { name: "Health", icon: "💊" },
      { name: "Other", icon: "📦" },
    ];

    setLoading(true);
    let added = 0;
    for (const cat of defaults) {
      try {
        await api.post("/categories", { name: cat.name });
        added++;
      } catch (err) {
        // skip duplicates
      }
    }
    setLoading(false);
    loadCategories();
    alert(`✅ Added ${added} default categories!`);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const CATEGORY_ICONS = {
    food: "🍔", transport: "🚗", entertainment: "🎮",
    shopping: "🛍️", bills: "💡", health: "💊",
    salary: "💵", groceries: "🛒", rent: "🏠", other: "📦",
  };

  const getIcon = (catName) => {
    const key = catName.toLowerCase();
    return CATEGORY_ICONS[key] || "📁";
  };

  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>

      {/* NAVBAR */}
      <div style={styles.navbar}>
        <div style={styles.navLogo}>⚙️ Manage Categories</div>
        <div style={styles.navRight}>
          <button style={styles.navBtn} onClick={() => navigate("/admin")}>
            Dashboard
          </button>
          <button style={styles.navBtn} onClick={() => navigate("/admin/report")}>
            Reports
          </button>
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div style={styles.container}>


        {/* ADD CATEGORY CARD */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>➕ Add New Category</h3>
          <p style={styles.cardSub}>
            Categories added here will be available for users when adding expenses
          </p>

          <div style={styles.inputRow}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Groceries, Rent, Salary..."
              style={styles.input}
              disabled={loading}
              onKeyDown={(e) => e.key === "Enter" && addCategory()}
            />
            <button
              onClick={addCategory}
              style={styles.addBtn}
              disabled={loading || !name.trim()}
            >
              {loading ? "Adding..." : "➕ Add"}
            </button>
          </div>

          <button onClick={addDefaultCategories} style={styles.defaultBtn} disabled={loading}>
            🚀 Add 7 Default Categories
          </button>
        </div>

        {/* SEARCH */}
        <div style={styles.searchBox}>
          <input
            placeholder="🔍 Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.searchInput}
          />
        </div>

        {/* CATEGORIES LIST */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>📋 All Categories</h3>

          {pageLoading ? (
            <div style={styles.loadingText}>🔄 Loading categories...</div>
          ) : filtered.length === 0 ? (
            <div style={styles.empty}>
              <div style={styles.emptyIcon}>📭</div>
              <p>{search ? "No categories match your search" : "No categories yet. Add some above!"}</p>
            </div>
          ) : (
            <div style={styles.categoryGrid}>
              {filtered.map((c) => (
                <div key={c._id} style={styles.categoryCard}>
                  <div style={styles.catLeft}>
                    <span style={styles.catIcon}>{getIcon(c.name)}</span>
                    <div>
                      <div style={styles.catName}>{c.name}</div>
                      <div style={styles.catId}>ID: #{c._id.slice(-6)}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => deleteCategory(c._id, c.name)}
                    style={styles.deleteBtn}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}

          {categories.length > 0 && (
            <div style={styles.footer}>
              {categories.length} categories total
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f1f5f9",
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#1e293b",
    color: "white",
  },
  navLogo: { fontSize: 20, fontWeight: "bold", color: "#f8fafc" },
  navRight: { display: "flex", gap: 10 },
  navBtn: {
    padding: "8px 16px",
    background: "#334155",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
  },
  logoutBtn: {
    padding: "8px 16px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
  },
  container: { padding: 30, maxWidth: 800, margin: "0 auto" },
  statsBar: {
    display: "flex",
    gap: 20,
    marginBottom: 25,
  },
  statItem: {
    background: "white",
    borderRadius: 12,
    padding: "15px 25px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    flex: 1,
  },
  statNum: { fontSize: 28, fontWeight: "bold", color: "#1e293b" },
  statLabel: { fontSize: 13, color: "#64748b", marginTop: 4 },
  card: {
    background: "white",
    borderRadius: 16,
    padding: 25,
    marginBottom: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
  },
  cardTitle: { margin: "0 0 8px 0", color: "#1e293b", fontSize: 18 },
  cardSub: { margin: "0 0 20px 0", color: "#64748b", fontSize: 14 },
  inputRow: { display: "flex", gap: 12, marginBottom: 12 },
  input: {
    flex: 1,
    padding: 14,
    border: "2px solid #e2e8f0",
    borderRadius: 12,
    fontSize: 16,
    outline: "none",
  },
  addBtn: {
    padding: "14px 24px",
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: 12,
    fontSize: 16,
    fontWeight: 600,
    cursor: "pointer",
  },
  defaultBtn: {
    width: "100%",
    padding: 14,
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: 12,
    cursor: "pointer",
    fontSize: 15,
    fontWeight: 500,
  },
  searchBox: { marginBottom: 20 },
  searchInput: {
    width: "100%",
    padding: 14,
    border: "2px solid #e2e8f0",
    borderRadius: 12,
    fontSize: 16,
    boxSizing: "border-box",
    outline: "none",
  },
  categoryGrid: { display: "flex", flexDirection: "column", gap: 10 },
  categoryCard: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 16px",
    background: "#f8fafc",
    borderRadius: 12,
    border: "1px solid #e2e8f0",
  },
  catLeft: { display: "flex", alignItems: "center", gap: 14 },
  catIcon: { fontSize: 28 },
  catName: { fontSize: 16, fontWeight: 600, color: "#1e293b" },
  catId: { fontSize: 12, color: "#94a3b8", marginTop: 2 },
  deleteBtn: {
    background: "#fee2e2",
    color: "#ef4444",
    border: "none",
    padding: "8px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 16,
  },
  loadingText: { textAlign: "center", padding: 40, color: "#64748b" },
  empty: { textAlign: "center", padding: 40, color: "#64748b" },
  emptyIcon: { fontSize: 48, marginBottom: 10 },
  footer: {
    textAlign: "center",
    color: "#94a3b8",
    fontSize: 13,
    paddingTop: 15,
    borderTop: "1px solid #f1f5f9",
    marginTop: 10,
  },
};