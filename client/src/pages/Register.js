import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const register = async () => {
    await api.post("/auth/register", form);
    navigate("/");
  };

  return (
    <div style={styles.bg}>
      <div style={styles.card}>
        <h2>Create Account</h2>

        <input style={styles.input} placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input style={styles.input} placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
   
        <input style={styles.input} type="password" placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
    
        <div>
          <label>
            <input type="radio" name="gender" value="male"
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
            /> Male
          </label>

          <label style={{ marginLeft: 10 }}>
            <input type="radio" name="gender" value="female"
              onChange={(e) => setForm({ ...form, gender: e.target.value })}
            /> Female
          </label>
        </div>

        <button style={styles.btn} onClick={register}>
          Register
        </button>

        <p onClick={() => navigate("/")} style={styles.link}>
          Already have account? Login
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
    background: "#f5f6fa"
  },
  card: {
    padding: 30,
    width: 320,
    background: "white",
    borderRadius: 10,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  input: {
    width: "100%",
    padding: 10,
    margin: "8px 0"
  },
  btn: {
    width: "100%",
    padding: 10,
    background: "#3498db",
    color: "white",
    border: "none",
    cursor: "pointer"
  },
  link: {
    marginTop: 10,
    color: "blue",
    cursor: "pointer"
  }
};