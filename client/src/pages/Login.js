import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

const login = async () => {
  try {
    const res = await api.post("/auth/login", { email, password });
    console.log("✅ Login response:", res.data);
    localStorage.setItem("token", res.data.token);
    navigate("/landing");
  } catch (err) {
    console.log("❌ Error status:", err.response?.status);
    console.log("❌ Error message:", err.response?.data);
    alert(err.response?.data?.message || "Login failed ❌");
  }
};

  return (
    <div style={styles.bg}>
      <div style={styles.card}>

        <h2 style={styles.title}>💰 Expense Tracker</h2>

        <input style={styles.input} placeholder="Email"
          onChange={(e) => setEmail(e.target.value)} />

        <input style={styles.input} type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)} />

        <button style={styles.btn} onClick={login}>
          Login
        </button>

        <p style={styles.link} onClick={() => navigate("/register")}>
          Don’t have account? Register
        </p>

      </div>
    </div>
  );
}

const styles = {
  bg: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)"
  },
  card: {
    width: 320,
    padding: 25,
    borderRadius: 15,
    background: "white",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center"
  },
  title: {
    marginBottom: 20,
    color: "#333"
  },
  input: {
    width: "100%",
    padding: 10,
    margin: "10px 0",
    borderRadius: 8,
    border: "1px solid #ccc"
  },
  btn: {
    width: "100%",
    padding: 10,
    background: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    marginTop: 10
  },
  link: {
    marginTop: 15,
    color: "#555",
    cursor: "pointer"
  }
};