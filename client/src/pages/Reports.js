import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import api from "../api";
import { useDispatch } from "react-redux";
import { setExpenses } from "../redux/expenseSlice";

const CATEGORY_ICONS = {
  food: "🍔",
  transport: "🚖",
  shopping: "🛍",
  entertainment: "🎮",
  bills: "💡",
  other: "📦",
};

export default function Reports() {
  const dispatch = useDispatch();
  const expenses = useSelector((state) => state.expense.list); // ✅ from store

  const [filtered, setFiltered] = useState([]);
  const [filterType, setFilterType] = useState("month");
  const [selectedMonth, setSelectedMonth] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    applyFilter();
  }, [expenses, filterType, selectedMonth, selectedYear]);

  const load = async () => {
    const res = await api.get("/expenses", {
      headers: { Authorization: localStorage.getItem("token") },
    });
    dispatch(setExpenses(res.data || [])); // ✅ sync to store
  };

  const applyFilter = () => {
    let data = [...expenses];

    if (filterType === "month" && selectedMonth !== "") {
      data = data.filter((e) => {
        const d = new Date(e.date);
        return d.getMonth() === Number(selectedMonth);
      });
    }

    if (filterType === "year" && selectedYear) {
      data = data.filter((e) => {
        const d = new Date(e.date);
        return d.getFullYear() === Number(selectedYear);
      });
    }

    setFiltered(data);
  };

  // ✅ Dynamically build category totals from actual data
  const categoryTotals = filtered.reduce((acc, e) => {
    const cat = e.category || "other";
    acc[cat] = (acc[cat] || 0) + Number(e.price);
    return acc;
  }, {});

  const total = Object.values(categoryTotals).reduce((a, b) => a + b, 0);

  return (
    <div style={styles.page}>
      <h2 style={styles.title}>📊 Reports Dashboard</h2>

      {/* FILTER SECTION */}
      <div style={styles.filterBox}>
        <label style={styles.label}>Filter Type:</label>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          style={styles.select}
        >
          <option value="month">Monthly</option>
          <option value="year">Yearly</option>
        </select>

        {filterType === "month" && (
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            style={styles.select}
          >
            <option value="">Select Month</option>
            <option value="0">Jan</option>
            <option value="1">Feb</option>
            <option value="2">Mar</option>
            <option value="3">Apr</option>
            <option value="4">May</option>
            <option value="5">Jun</option>
            <option value="6">Jul</option>
            <option value="7">Aug</option>
            <option value="8">Sep</option>
            <option value="9">Oct</option>
            <option value="10">Nov</option>
            <option value="11">Dec</option>
          </select>
        )}

        {filterType === "year" && (
          <input
            type="number"
            placeholder="Enter year (e.g. 2026)"
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            style={styles.input}
          />
        )}
      </div>

      {/* ✅ DYNAMIC CATEGORY CARDS */}
      <div style={styles.cardsContainer}>
        {Object.keys(categoryTotals).length === 0 ? (
          <p style={{ color: "#888" }}>No expenses found for this period.</p>
        ) : (
          Object.entries(categoryTotals).map(([cat, amount]) => (
            <div
              key={cat}
              style={styles.card}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              <h3>{CATEGORY_ICONS[cat] || "📦"} {cat.charAt(0).toUpperCase() + cat.slice(1)}</h3>
              <p style={styles.amount}>{amount} OMR</p>
            </div>
          ))
        )}
      </div>

      {/* TOTAL */}
      <div style={styles.totalBox}>
        💰 Total: {total} OMR
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: 30,
    background: "linear-gradient(135deg, #eef2f3, #dfe9f3)"
  },
  title: {
    textAlign: "center",
    marginBottom: 30,
    color: "#2c3e50"
  },
  filterBox: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    background: "white",
    padding: 15,
    borderRadius: 12,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    marginBottom: 30
  },
  label: { fontWeight: "bold" },
  select: {
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ccc",
    cursor: "pointer"
  },
  input: {
    padding: 10,
    borderRadius: 8,
    border: "1px solid #ccc"
  },
  cardsContainer: {
    display: "flex",
    justifyContent: "center",
    gap: 20,
    flexWrap: "wrap"
  },
  card: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    width: 200,
    textAlign: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    transition: "0.3s"
  },
  amount: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#27ae60"
  },
  totalBox: {
    marginTop: 30,
    textAlign: "center",
    padding: 20,
    background: "#2ecc71",
    color: "white",
    borderRadius: 12,
    fontSize: 20,
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
  }
};