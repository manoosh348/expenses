// Manar Al-Khatri
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const update = (field, value) => {
    if (field === "email") setEmail(value);
    if (field === "password") setPassword(value);
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Invalid email format";
    }
    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    return newErrors;
  };

  const login = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/landing");
      }

    } catch (err) {
      // ✅ show server errors as inline field errors
      const message = err.response?.data?.message || "Login failed";

      if (message.toLowerCase().includes("user not found") ||
          message.toLowerCase().includes("email")) {
        setErrors({ email: "No account found with this email" });
      } else if (message.toLowerCase().includes("password") ||
                 message.toLowerCase().includes("wrong")) {
        setErrors({ password: "Incorrect password" });
      } else {
        setErrors({ general: message });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.bg}>
      <div style={styles.card}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconCircle}>💰</div>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Login to your account</p>
        </div>

        {/* General error */}
        {errors.general && (
          <div style={styles.generalError}>
            ⚠ {errors.general}
          </div>
        )}

        {/* Email */}
        <div style={styles.field}>
          <label style={styles.label}>Email Address</label>
          <input
            style={{
              ...styles.input,
              ...(errors.email ? styles.inputError : {})
            }}
            placeholder="Enter your email"
            value={email}
            onChange={(e) => update("email", e.target.value)}
          />
          {errors.email && (
            <span style={styles.error}>⚠ {errors.email}</span>
          )}
        </div>

        {/* Password */}
        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input
            style={{
              ...styles.input,
              ...(errors.password ? styles.inputError : {})
            }}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => update("password", e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && login()}
          />
          {errors.password && (
            <span style={styles.error}>⚠ {errors.password}</span>
          )}
        </div>

        {/* Submit */}
        <button
          style={{ ...styles.btn, ...(loading ? styles.btnDisabled : {}) }}
          onClick={login}
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p style={styles.link} onClick={() => navigate("/register")}>
          Don't have an account?{" "}
          <span style={styles.linkSpan}>Register</span>
        </p>

      </div>
    </div>
  );
}

const styles = {
  bg: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
    padding: 20,
  },
  card: {
    width: "100%",
    maxWidth: 380,
    padding: 30,
    borderRadius: 20,
    background: "white",
    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
  },
  header: {
    textAlign: "center",
    marginBottom: 25,
  },
  iconCircle: {
    fontSize: 40,
    marginBottom: 8,
  },
  title: {
    margin: "0 0 5px 0",
    fontSize: 22,
    color: "#2c3e50",
    fontWeight: "bold",
  },
  subtitle: {
    margin: 0,
    fontSize: 14,
    color: "#7f8c8d",
  },
  generalError: {
    background: "#fff5f5",
    border: "1px solid #e74c3c",
    color: "#e74c3c",
    borderRadius: 8,
    padding: "10px 14px",
    fontSize: 13,
    marginBottom: 16,
    textAlign: "center",
  },
  field: {
    marginBottom: 16,
    textAlign: "left",
  },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: "bold",
    color: "#2c3e50",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  input: {
    width: "100%",
    padding: "11px 14px",
    borderRadius: 10,
    border: "1.5px solid #dce1e7",
    fontSize: 15,
    boxSizing: "border-box",
    outline: "none",
  },
  inputError: {
    border: "1.5px solid #e74c3c",
    background: "#fff5f5",
  },
  error: {
    display: "block",
    marginTop: 5,
    fontSize: 12,
    color: "#e74c3c",
  },
  btn: {
    width: "100%",
    padding: 13,
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
    color: "white",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
    marginBottom: 15,
  },
  btnDisabled: {
    opacity: 0.7,
    cursor: "not-allowed",
  },
  link: {
    textAlign: "center",
    fontSize: 14,
    color: "#7f8c8d",
    cursor: "pointer",
    margin: 0,
  },
  linkSpan: {
    color: "#3498db",
    fontWeight: "bold",
  },
};