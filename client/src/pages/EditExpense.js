// Athari Al-Aghbari
import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

export default function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    date: ""
  });

  // ✅ FIX: Wrap loadExpense in useCallback to make it stable
  const loadExpense = useCallback(async () => {
    try {
      const res = await api.get(`/expenses/${id}`, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });

      setForm(res.data);

    } catch (err) {
      alert("Error loading expense");
      navigate("/home");
    }
  }, [id, navigate]);

  // ✅ FIX: Now loadExpense is stable, add it to dependency array
  useEffect(() => {
    loadExpense();
  }, [loadExpense]);

  // تحديث البيانات
  const updateExpense = async () => {
    try {
      await api.put(`/expenses/${id}`, form, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });

      navigate("/home");

    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div style={styles.page}>

      <div style={styles.card}>

        <h2>✏️ Edit Expense</h2>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Price"
          value={form.price}
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        <select
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        >
          <option>Choose category</option>
          <option>food</option>
          <option>transport</option>
          <option>shopping</option>
          <option>other</option>
        </select>

        <input
          type="date"
          value={form.date?.slice(0, 10)}
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
        />

        <button onClick={updateExpense} style={styles.btn}>
          Update
        </button>

      </div>

    </div>
  );
}

/* 🎨 Styles */
const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#eef2f7"
  },

  card: {
    width: 320,
    padding: 20,
    background: "white",
    borderRadius: 12,
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: 10
  },

  btn: {
    background: "#3498db",
    color: "white",
    border: "none",
    padding: 10,
    borderRadius: 8,
    cursor: "pointer"
  }
};