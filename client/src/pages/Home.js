// Manar Al-Khatri
import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setExpenses, removeExpense } from "../redux/expenseSlice";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const dispatch = useDispatch();
  const expenses = useSelector((state) => state.expense.list);
  const navigate = useNavigate();

  // ✅ FIX: Wrap load in useCallback to make it stable
  const load = useCallback(async () => {
    try {
      const res = await api.get("/expenses", {
        headers: { Authorization: localStorage.getItem("token") },
      });
      dispatch(setExpenses(res.data || []));
    } catch (err) {
      console.error("Error loading expenses:", err);
    }
  }, [dispatch]);

  // ✅ FIX: Add load to dependency array
  useEffect(() => {
    load();
  }, [load]);

  const deleteExpense = async (id) => {
    try {
      await api.delete(`/expenses/${id}`, {
        headers: { Authorization: localStorage.getItem("token") },
      });
      dispatch(removeExpense(id));
    } catch (err) {
      console.error("Error deleting expense:", err);
    }
  };

  const total = expenses.reduce((sum, e) => sum + Number(e.price), 0);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={styles.reportBtn} onClick={() => navigate("/reports")}>
            Reports 📊
          </button>
          <button
            style={styles.logoutBtn}
            onClick={() => {
              localStorage.clear();
              navigate("/");
            }}
          >
            Logout
          </button>
          <button style={styles.addBtn} onClick={() => navigate("/add")}>
            + Add Expense
          </button>
        </div>
      </div>

      <h3>Expenses:</h3>

      <div style={styles.grid}>
        {expenses && expenses.length > 0 ? (
          expenses.map((e) => (
            <div key={e._id} style={styles.card}>
              <h3>{e.name}</h3>
              <p>💰 {e.price} OMR</p>
              <p>📂 {e.category}</p>
              <p style={{ fontSize: "12px", color: "#7f8c8d" }}>
                📅 {new Date(e.date).toLocaleDateString()}
              </p>
              <div style={styles.actions}>
                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteExpense(e._id)}
                >
                  Delete
                </button>
                <button
                  style={styles.editBtn}
                  onClick={() => navigate(`/edit/${e._id}`)}
                >
                  Update
                </button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ gridColumn: "1/-1", textAlign: "center", color: "#7f8c8d" }}>
            No expenses yet. Add one to get started! 💸
          </p>
        )}
      </div>

      <div style={styles.totalContainer}>
        <h3>Total: {total.toFixed(2)} OMR</h3>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: 20,
    background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
    minHeight: "100vh",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "white",
    padding: 15,
    borderRadius: 12,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    marginBottom: 20,
  },
  addBtn: {
    background: "#4CAF50",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: "bold",
  },
  reportBtn: {
    background: "#9b59b6",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: "bold",
  },
  logoutBtn: {
    background: "#e74c3c",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: "bold",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: 15,
    marginTop: 15,
    marginBottom: 20,
  },
  card: {
    background: "white",
    padding: 15,
    borderRadius: 12,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
    transition: "transform 0.2s, boxShadow 0.2s",
  },
  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 10,
    gap: 8,
  },
  deleteBtn: {
    background: "#e74c3c",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
    flex: 1,
  },
  editBtn: {
    background: "#3498db",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
    flex: 1,
  },
  totalContainer: {
    background: "white",
    padding: 20,
    borderRadius: 12,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "right",
  },
};