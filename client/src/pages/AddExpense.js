// Athari Al-Aghbari
import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";          
import { addExpense } from "../redux/expenseSlice";

export default function AddExpense() {
  const [form, setForm] = useState({
    category: ""
  });

  const navigate = useNavigate();
 const dispatch = useDispatch(); 

  const save = async () => {
    try {
      const res = await api.post("/expenses", form, {
        headers: {
          Authorization: localStorage.getItem("token")
        }
      });
 dispatch(addExpense(res.data));
      navigate("/home");
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Error saving expense");
    }
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h2>Add Expense 💰</h2>

        {/* NAME */}
        <input
          style={styles.input}
          placeholder="Expense Name"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        {/* PRICE */}
        <input
          style={styles.input}
          placeholder="Price"
          onChange={(e) =>
            setForm({ ...form, price: e.target.value })
          }
        />

        {/* CATEGORY */}
        <select
          style={styles.input}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        >
          <option value="">Choose Category</option>
          <option value="food">🍔 Food</option>
          <option value="transport">🚖 Transport</option>
          <option value="shopping">🛍 Shopping</option>
          <option value="entertainment">🎮 Entertainment</option>
          <option value="bills">💡 Bills</option>
        </select>

        {/* DATE */}
        <input
          style={styles.input}
          type="date"
          onChange={(e) =>
            setForm({ ...form, date: e.target.value })
          }
        />

        {/* BUTTON */}
        <button style={styles.button} onClick={save}>
          SAVE EXPENSE
        </button>

      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f6fa"
  },

  card: {
    width: 350,
    padding: 25,
    background: "white",
    borderRadius: 12,
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    textAlign: "center"
  },

  input: {
    width: "100%",
    padding: 12,
    marginTop: 12,
    border: "1px solid #ddd",
    borderRadius: 8
  },

  button: {
    width: "100%",
    padding: 12,
    marginTop: 20,
    background: "#2ecc71",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: "bold"
  }
};