// Manar Al-Khatri
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function AdminReport() {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/expenses");
        setExpenses(res.data || []);
      } catch (err) {
        console.log("Error:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // ── Compute all stats from raw expenses (userId never displayed) ──
  const total = expenses.length;
  const totalAmount = expenses.reduce((s, e) => s + parseFloat(e.price || 0), 0);
  const avgAmount = total ? totalAmount / total : 0;

  // By category
  const byCategory = expenses.reduce((acc, e) => {
    const cat = e.category || "Other";
    if (!acc[cat]) acc[cat] = { count: 0, amount: 0 };
    acc[cat].count++;
    acc[cat].amount += parseFloat(e.price || 0);
    return acc;
  }, {});

  // By month
  const byMonth = expenses.reduce((acc, e) => {
    const d = new Date(e.date);
    if (isNaN(d)) return acc;
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    if (!acc[key]) acc[key] = { count: 0, amount: 0 };
    acc[key].count++;
    acc[key].amount += parseFloat(e.price || 0);
    return acc;
  }, {});

  const sortedMonths = Object.entries(byMonth).sort(([a], [b]) => a.localeCompare(b));
  const sortedCats = Object.entries(byCategory).sort(([, a], [, b]) => b.amount - a.amount);

  const COLORS = [
    "#6366f1", "#10b981", "#f59e0b", "#ef4444",
    "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6",
  ];

  const maxCatAmount = sortedCats[0]?.[1].amount || 1;
  const maxMonthAmount = Math.max(...sortedMonths.map(([, v]) => v.amount), 1);

  const handleLogout = () => { localStorage.clear(); navigate("/login"); };

  if (loading) return <div style={s.loading}>🔄 Loading report...</div>;

  return (
    <div style={s.page}>

      {/* NAV */}
      <div style={s.navbar}>
        <span style={s.navLogo}>📊 App Report</span>
        <div style={s.navRight}>
          <button style={s.navBtn} onClick={() => navigate("/admin")}>Dashboard</button>
          <button style={s.navBtn} onClick={() => navigate("/admin/categories")}> Categories</button>
          <button style={s.logoutBtn} onClick={handleLogout}> Logout</button>
        </div>
      </div>

      {/* PRIVACY NOTICE */}
      <div style={s.privacyBanner}>
        🔒 Privacy protected — this report shows aggregated data only. Individual user identities are never revealed.
      </div>

      <div style={s.container}>

        {/* SUMMARY CARDS */}
        <div style={s.statsGrid}>
          {[
            { icon: "📊", label: "Total Expenses", value: total, color: "#6366f1" },
            { icon: "💰", label: "Total Spending", value: `${totalAmount.toFixed(2)} OMR`, color: "#10b981" },
            { icon: "📈", label: "Average per Expense", value: `${avgAmount.toFixed(2)} OMR`, color: "#f59e0b" },
            { icon: "🗂️", label: "Categories Used", value: sortedCats.length, color: "#8b5cf6" },
          ].map(({ icon, label, value, color }) => (
            <div key={label} style={{ ...s.statCard, borderTop: `4px solid ${color}` }}>
              <div style={s.statIcon}>{icon}</div>
              <div style={{ ...s.statValue, color }}>{value}</div>
              <div style={s.statLabel}>{label}</div>
            </div>
          ))}
        </div>

        {/* SPENDING BY CATEGORY */}
        <div style={s.card}>
          <h3 style={s.cardTitle}>🗂️ Spending by Category</h3>
          <p style={s.cardSub}>Aggregated totals — no individual breakdown</p>

          {sortedCats.length === 0 ? (
            <p style={s.empty}>No data yet</p>
          ) : (
            <div style={s.barList}>
              {sortedCats.map(([cat, data], i) => {
                const pct = (data.amount / maxCatAmount) * 100;
                const color = COLORS[i % COLORS.length];
                return (
                  <div key={cat} style={s.barRow}>
                    <div style={s.barLabel}>
                      <span style={s.catName}>{cat}</span>
                      <span style={s.catStats}>
                        {data.count} expense{data.count !== 1 ? "s" : ""} · {data.amount.toFixed(2)} OMR
                      </span>
                    </div>
                    <div style={s.barTrack}>
                      <div style={{ ...s.barFill, width: `${pct}%`, background: color }} />
                    </div>
                    <span style={{ ...s.pct, color }}>{((data.amount / totalAmount) * 100).toFixed(1)}%</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* MONTHLY TREND */}
        <div style={s.card}>
          <h3 style={s.cardTitle}>📅 Monthly Spending Trend</h3>
          <p style={s.cardSub}>All users combined — anonymised</p>

          {sortedMonths.length === 0 ? (
            <p style={s.empty}>No data yet</p>
          ) : (
            <>
              {/* mini bar chart */}
              <div style={s.chartArea}>
                {sortedMonths.map(([month, data], i) => {
                  const heightPct = (data.amount / maxMonthAmount) * 140;
                  const color = COLORS[i % COLORS.length];
                  const [yr, mo] = month.split("-");
                  const label = new Date(yr, mo - 1).toLocaleString("default", { month: "short", year: "2-digit" });
                  return (
                    <div key={month} style={s.chartCol}>
                      <div style={s.barTop}>{data.amount.toFixed(0)}</div>
                      <div style={{ ...s.chartBar, height: heightPct, background: color }} title={`${month}: ${data.amount.toFixed(2)} OMR`} />
                      <div style={s.chartLabel}>{label}</div>
                    </div>
                  );
                })}
              </div>

              {/* table */}
              <table style={s.table}>
                <thead>
                  <tr>
                    {["Month", "Expenses", "Total (OMR)", "Avg (OMR)"].map((h) => (
                      <th key={h} style={s.th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sortedMonths.map(([month, data]) => {
                    const [yr, mo] = month.split("-");
                    const label = new Date(yr, mo - 1).toLocaleString("default", { month: "long", year: "numeric" });
                    return (
                      <tr key={month} style={s.tr}>
                        <td style={s.td}>{label}</td>
                        <td style={s.td}>{data.count}</td>
                        <td style={{ ...s.td, fontWeight: 700 }}>{data.amount.toFixed(2)}</td>
                        <td style={s.td}>{(data.amount / data.count).toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          )}
        </div>

        {/* TOP EXPENSES (no user info) */}
        <div style={s.card}>
          <h3 style={s.cardTitle}>🏆 Top 10 Largest Expenses</h3>
          <p style={s.cardSub}>Amounts only — submitter identity hidden</p>
          <table style={s.table}>
            <thead>
              <tr>
                {["#", "Title", "Category", "Date", "Amount (OMR)"].map((h) => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...expenses]
                .sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
                .slice(0, 10)
                .map((e, i) => (
                  <tr key={e._id} style={s.tr}>
                    <td style={s.td}>{i + 1}</td>
                    <td style={s.td}>{e.name || "—"}</td>
                    <td style={s.td}>
                      <span style={{ ...s.badge, background: COLORS[i % COLORS.length] + "22", color: COLORS[i % COLORS.length] }}>
                        {e.category}
                      </span>
                    </td>
                    <td style={s.td}>{e.date}</td>
                    <td style={{ ...s.td, fontWeight: 700, color: "#10b981" }}>{parseFloat(e.price || 0).toFixed(2)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}

const s = {
  page: { minHeight: "100vh", background: "#f1f5f9", fontFamily: "system-ui, sans-serif" },
  loading: { padding: 100, textAlign: "center", fontSize: 22 },
  navbar: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px 30px", background: "#1e293b", color: "white" },
  navLogo: { fontSize: 20, fontWeight: "bold", color: "#f8fafc" },
  navRight: { display: "flex", gap: 10 },
  navBtn: { padding: "8px 16px", background: "#334155", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 },
  logoutBtn: { padding: "8px 16px", background: "#ef4444", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14 },
  privacyBanner: { background: "#1e3a5f", color: "#93c5fd", padding: "10px 30px", fontSize: 13, fontWeight: 500 },
  container: { padding: 30, maxWidth: 1100, margin: "0 auto" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20, marginBottom: 28 },
  statCard: { background: "white", borderRadius: 14, padding: 24, textAlign: "center", boxShadow: "0 4px 12px rgba(0,0,0,.06)" },
  statIcon: { fontSize: 30, marginBottom: 10 },
  statValue: { fontSize: 24, fontWeight: 800, marginBottom: 4 },
  statLabel: { color: "#64748b", fontSize: 13 },
  card: { background: "white", borderRadius: 16, padding: 28, marginBottom: 24, boxShadow: "0 4px 12px rgba(0,0,0,.06)" },
  cardTitle: { margin: "0 0 4px", color: "#1e293b", fontSize: 18 },
  cardSub: { margin: "0 0 22px", color: "#94a3b8", fontSize: 13 },
  empty: { color: "#94a3b8", textAlign: "center", padding: 30 },
  barList: { display: "flex", flexDirection: "column", gap: 16 },
  barRow: { display: "grid", gridTemplateColumns: "1fr 2fr auto", alignItems: "center", gap: 14 },
  barLabel: { display: "flex", flexDirection: "column" },
  catName: { fontWeight: 600, color: "#1e293b", fontSize: 14 },
  catStats: { color: "#94a3b8", fontSize: 12, marginTop: 2 },
  barTrack: { background: "#f1f5f9", borderRadius: 99, height: 10, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: 99, transition: "width .4s" },
  pct: { fontWeight: 700, fontSize: 13, minWidth: 44, textAlign: "right" },
  chartArea: { display: "flex", alignItems: "flex-end", gap: 12, height: 180, padding: "0 0 8px", overflowX: "auto", marginBottom: 24 },
  chartCol: { display: "flex", flexDirection: "column", alignItems: "center", minWidth: 52 },
  barTop: { fontSize: 10, color: "#94a3b8", marginBottom: 4 },
  chartBar: { width: 36, borderRadius: "6px 6px 0 0", minHeight: 4, transition: "height .4s" },
  chartLabel: { fontSize: 11, color: "#64748b", marginTop: 6, textAlign: "center" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: { padding: "10px 14px", textAlign: "left", color: "#94a3b8", fontWeight: 600, borderBottom: "2px solid #f1f5f9" },
  tr: { borderBottom: "1px solid #f8fafc" },
  td: { padding: "12px 14px", color: "#334155" },
  badge: { padding: "3px 10px", borderRadius: 99, fontSize: 12, fontWeight: 600 },
};