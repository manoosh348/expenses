import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setExpenses, removeExpense } from "../redux/expenseSlice"; // ✅ correct path
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const dispatch = useDispatch();
  const expenses = useSelector((state) => state.expense.list); // ✅ expense.list not expenses.items
  const navigate = useNavigate();

  const load = async () => {
    const res = await api.get("/expenses", {
      headers: { Authorization: localStorage.getItem("token") },
    });
    dispatch(setExpenses(res.data || []));
  };

  useEffect(() => {
    load();
  }, []);

  const deleteExpense = async (id) => {
    await api.delete(`/expenses/${id}`, {
      headers: { Authorization: localStorage.getItem("token") },
    });
    dispatch(removeExpense(id));
  };

  const total = expenses.reduce((sum, e) => sum + Number(e.price), 0);

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={styles.reportBtn} onClick={() => navigate("/reports")}>
            Reports 📊
          </button>
          <button style={styles.logoutBtn} onClick={() => { localStorage.clear(); navigate("/"); }}>
            Logout
          </button>
          <button style={styles.addBtn} onClick={() => navigate("/add")}>
            + Add Expense
          </button>
        </div>
      </div>

      <h3>Expenses:</h3>

      <div style={styles.grid}>
        {expenses.map((e) => (
          <div key={e._id} style={styles.card}>
            <h3>{e.name}</h3>
            <p>💰 {e.price} OMR</p>
            <p>📂 {e.category}</p>
            <div style={styles.actions}>
              <button style={styles.deleteBtn} onClick={() => deleteExpense(e._id)}>
                Delete
              </button>
              <button style={styles.editBtn} onClick={() => navigate(`/edit/${e._id}`)}>
                Update
              </button>
            </div>
          </div>
        ))}
      </div>

      <h3>Total: {total} OMR</h3>
    </div>
  );
}

const styles = {
  page: { padding: 20, background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", background: "white", padding: 15, borderRadius: 12, boxShadow: "0 4px 10px rgba(0,0,0,0.1)" },
  addBtn: { background: "#4CAF50", color: "white", border: "none", padding: "10px 15px", borderRadius: 8, cursor: "pointer" },
  reportBtn: { background: "#9b59b6", color: "white", border: "none", padding: "10px 15px", borderRadius: 8, cursor: "pointer" },
  logoutBtn: { background: "#e74c3c", color: "white", border: "none", padding: "10px 15px", borderRadius: 8, cursor: "pointer" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 15, marginTop: 15 },
  card: { background: "white", padding: 15, borderRadius: 12, boxShadow: "0 4px 10px rgba(0,0,0,0.08)" },
  actions: { display: "flex", justifyContent: "space-between", marginTop: 10 },
  deleteBtn: { background: "#e74c3c", color: "white", border: "none", padding: 6, borderRadius: 6, cursor: "pointer" },
  editBtn: { background: "#3498db", color: "white", border: "none", padding: 6, borderRadius: 6, cursor: "pointer" },
};