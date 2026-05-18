// Athari Al-Aghbari
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [users, setUsers] = useState([]);
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [catLoading, setCatLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("expenses");

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const res = await api.get("/expenses");
      setExpenses(res.data || []);
    } catch (err) {
      console.log("Error loading expenses:", err);
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      const res = await api.get("/auth/users");
      setUsers(res.data || []);
    } catch (err) {
      console.log("Error loading users:", err);
    }
  };

  useEffect(() => {
    loadExpenses();
    loadUsers();
  }, []);

  const deleteExpense = async (id) => {
    if (!window.confirm("Delete this expense permanently?")) return;
    try {
      await api.delete(`/expenses/${id}`);
      loadExpenses();
    } catch (err) {
      alert("Error deleting expense");
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user permanently?")) return;
    try {
      await api.delete(`/auth/users/${id}`);
      loadUsers();
    } catch (err) {
      alert("Error deleting user");
    }
  };

  const addCategory = async () => {
    if (!category.trim()) return;
    setCatLoading(true);
    try {
      await api.post("/categories", { name: category.trim() });
      setCategory("");
      alert("✅ Category added!");
    } catch (err) {
      alert("❌ " + (err.response?.data?.message || "Try again"));
    } finally {
      setCatLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const totalAmount = expenses.reduce((sum, e) => sum + parseFloat(e.price || 0), 0);

  if (loading) return <div style={styles.loading}>🔄 Loading...</div>;

  return (
    <div style={styles.page}>

      {/* TOP NAV */}
      <div style={styles.navbar}>
        <div style={styles.navLeft}>
          <span style={styles.navLogo}>Admin Dashboard</span>
        </div>
        <div style={styles.navRight}>
          <button style={styles.navBtn} onClick={() => navigate("/admin/report")}>Reports</button>
          <button style={styles.navBtn} onClick={() => navigate("/admin/categories")}>Categories</button>
          <button style={styles.logoutBtn} onClick={handleLogout}> Logout</button>
        </div>
      </div>

      <div style={styles.container}>

        {/* STATS CARDS */}
        <div style={styles.statsGrid}>
          <div style={{ ...styles.statCard, borderTop: "4px solid #3b82f6" }}>
            <div style={styles.statIcon}>📊</div>
            <div style={styles.statValue}>{expenses.length}</div>
            <div style={styles.statLabel}>Total Expenses</div>
          </div>
          <div style={{ ...styles.statCard, borderTop: "4px solid #10b981" }}>
            <div style={styles.statIcon}>💰</div>
            <div style={styles.statValue}>{totalAmount.toFixed(2)} OMR</div>
            <div style={styles.statLabel}>Total Amount</div>
          </div>
          <div style={{ ...styles.statCard, borderTop: "4px solid #f59e0b" }}>
            <div style={styles.statIcon}>👥</div>
            <div style={styles.statValue}>{users.length}</div>
            <div style={styles.statLabel}>Total Users</div>
          </div>
          <div style={{ ...styles.statCard, borderTop: "4px solid #8b5cf6" }}>
            <div style={styles.statIcon}>📅</div>
            <div style={styles.statValue}>{new Date().toLocaleDateString()}</div>
            <div style={styles.statLabel}>Today's Date</div>
          </div>
        </div>

        {/* QUICK ADD CATEGORY */}
        <div style={styles.quickAdd}>
          <h3 style={styles.quickTitle}>➕ Quick Add Category</h3>
          <div style={styles.inputRow}>
            <input
              placeholder="e.g. Groceries, Rent..."
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={styles.input}
              onKeyDown={(e) => e.key === "Enter" && addCategory()}
            />
            <button onClick={addCategory} disabled={!category.trim() || catLoading} style={styles.quickBtn}>
              {catLoading ? "Adding..." : "Add"}
            </button>
            <button onClick={() => navigate("/admin/categories")} style={styles.manageBtn}>
              ⚙️ Manage All
            </button>
          </div>
        </div>

        {/* TABS */}
        <div style={styles.tabs}>
          <button
            style={{ ...styles.tab, ...(activeTab === "expenses" ? styles.activeTab : {}) }}
            onClick={() => setActiveTab("expenses")}
          >
            📊 Expenses ({expenses.length})
          </button>
          <button
            style={{ ...styles.tab, ...(activeTab === "users" ? styles.activeTab : {}) }}
            onClick={() => setActiveTab("users")}
          >
            👥 Users ({users.length})
          </button>
        </div>

        {/* EXPENSES TAB */}
        {activeTab === "expenses" && (
          <div>
            {expenses.length === 0 ? (
              <div style={styles.empty}>
                <div style={styles.emptyIcon}>📭</div>
                <h3>No expenses yet</h3>
                <p>Users haven't added any expenses</p>
              </div>
            ) : (
              <div style={styles.grid}>
                {expenses.map((e) => (
                  <div key={e._id} style={styles.card}>
                    <div style={styles.cardHeader}>
                      <h4 style={styles.cardTitle}>{e.name || "No title"}</h4>
                      <span style={styles.categoryBadge}>{e.category}</span>
                    </div>
                    <div style={styles.price}>{parseFloat(e.price || 0).toFixed(2)} OMR</div>
                    <div style={styles.meta}>📅 {e.date}</div>
                    <button onClick={() => deleteExpense(e._id)} style={styles.deleteBtn}>
                      🗑️ Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* USERS TAB */}
        {activeTab === "users" && (
          <div>
            {users.length === 0 ? (
              <div style={styles.empty}>
                <div style={styles.emptyIcon}>👥</div>
                <h3>No users yet</h3>
              </div>
            ) : (
              <div style={styles.grid}>
                {users.map((u) => (
                  <div key={u._id} style={styles.card}>
                    <div style={styles.cardHeader}>
                      <h4 style={styles.cardTitle}>👤 {u.name}</h4>
                      <span style={{
                        ...styles.categoryBadge,
                        background: u.role === "admin" ? "#9b59b6" : "#3498db"
                      }}>
                        {u.role === "admin" ? "👑 Admin" : "👤 User"}
                      </span>
                    </div>
                    <div style={styles.meta}>📧 {u.email}</div>
                    <div style={styles.meta}>⚧ {u.gender || "N/A"}</div>
                    {u.role !== "admin" && (
                      <button onClick={() => deleteUser(u._id)} style={styles.deleteBtn}>
                        🗑️ Delete User
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f1f5f9" },
  navbar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 30px", background: "#1e293b", color: "white" },
  navLeft: {},
  navLogo: { fontSize: 20, fontWeight: "bold", color: "#f8fafc" },
  navRight: { display: "flex", gap: 10 },
  navBtn: { padding: "8px 16px", background: "#334155", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 },
  logoutBtn: { padding: "8px 16px", background: "#ef4444", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 },
  container: { padding: 30, maxWidth: 1200, margin: "0 auto" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, marginBottom: 30 },
  statCard: { background: "white", borderRadius: 16, padding: 25, textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" },
  statIcon: { fontSize: 32, marginBottom: 10 },
  statValue: { fontSize: 24, fontWeight: "bold", color: "#1e293b", marginBottom: 5 },
  statLabel: { color: "#64748b", fontSize: 14 },
  quickAdd: { background: "white", padding: 25, borderRadius: 16, marginBottom: 30, boxShadow: "0 4px 20px rgba(0,0,0,0.05)" },
  quickTitle: { margin: "0 0 15px 0", color: "#1e293b" },
  inputRow: { display: "flex", gap: 12 },
  input: { flex: 1, padding: 14, border: "2px solid #e2e8f0", borderRadius: 12, fontSize: 16 },
  quickBtn: { padding: "14px 24px", background: "#10b981", color: "white", border: "none", borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: "pointer" },
  manageBtn: { padding: "14px 24px", background: "#3b82f6", color: "white", border: "none", borderRadius: 12, fontSize: 16, fontWeight: 600, cursor: "pointer" },
  tabs: { display: "flex", gap: 5, marginBottom: 25, background: "white", padding: 5, borderRadius: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" },
  tab: { flex: 1, padding: "12px 20px", border: "none", borderRadius: 10, cursor: "pointer", fontSize: 15, background: "transparent", color: "#64748b" },
  activeTab: { background: "#1e293b", color: "white", fontWeight: "bold" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 },
  card: { background: "white", borderRadius: 16, padding: 24, boxShadow: "0 4px 12px rgba(0,0,0,0.05)" },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  cardTitle: { margin: 0, color: "#1e293b", fontSize: 16 },
  categoryBadge: { background: "#10b981", color: "white", padding: "4px 10px", borderRadius: 20, fontSize: 12 },
  price: { fontSize: 22, fontWeight: "bold", color: "#059669", margin: "10px 0" },
  meta: { color: "#64748b", fontSize: 14, marginBottom: 6 },
  deleteBtn: { width: "100%", padding: 12, background: "#ef4444", color: "white", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 600, marginTop: 10 },
  empty: { textAlign: "center", padding: 60, color: "#64748b", background: "white", borderRadius: 16 },
  emptyIcon: { fontSize: 64, marginBottom: 20 },
  loading: { padding: 100, textAlign: "center", fontSize: 24 },
};