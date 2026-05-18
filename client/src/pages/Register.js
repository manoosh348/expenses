// Athari Al-Aghbari
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirmPassword: "", gender: ""
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email format";
    if (!form.password) newErrors.password = "Password is required";
    else if (form.password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (!form.confirmPassword) newErrors.confirmPassword = "Please confirm your password";
    else if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    if (!form.gender) newErrors.gender = "Please select your gender";
    return newErrors;
  };

  const register = async () => {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    try {
      await api.post("/auth/register", {
        name: form.name,
        email: form.email,
        password: form.password,
        gender: form.gender,
      });
      alert("✅ Account created! Please login.");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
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
          <h2 style={styles.title}>Create Account</h2>
          <p style={styles.subtitle}>Join Expense Tracker today</p>
        </div>

        {/* Name */}
        <div style={styles.field}>
          <label style={styles.label}>Full Name</label>
          <input
            style={{ ...styles.input, ...(errors.name ? styles.inputError : {}) }}
            placeholder="Enter your name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
          {errors.name && <span style={styles.error}>⚠ {errors.name}</span>}
        </div>

        {/* Email */}
        <div style={styles.field}>
          <label style={styles.label}>Email Address</label>
          <input
            style={{ ...styles.input, ...(errors.email ? styles.inputError : {}) }}
            placeholder="Enter your email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
          />
          {errors.email && <span style={styles.error}>⚠ {errors.email}</span>}
        </div>

        {/* Password */}
        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input
            style={{ ...styles.input, ...(errors.password ? styles.inputError : {}) }}
            type="password"
            placeholder="At least 6 characters"
            value={form.password}
            onChange={(e) => update("password", e.target.value)}
          />
          {errors.password && <span style={styles.error}>⚠ {errors.password}</span>}
        </div>

        {/* Confirm Password */}
        <div style={styles.field}>
          <label style={styles.label}>Confirm Password</label>
          <input
            style={{ ...styles.input, ...(errors.confirmPassword ? styles.inputError : {}) }}
            type="password"
            placeholder="Repeat your password"
            value={form.confirmPassword}
            onChange={(e) => update("confirmPassword", e.target.value)}
          />
          {errors.confirmPassword && <span style={styles.error}>⚠ {errors.confirmPassword}</span>}
        </div>

        {/* Gender */}
        <div style={styles.field}>
          <label style={styles.label}>Gender</label>
          <div style={styles.genderRow}>
            {["male", "female"].map((g) => (
              <div
                key={g}
                style={{
                  ...styles.genderCard,
                  ...(form.gender === g ? styles.genderSelected : {}),
                }}
                onClick={() => update("gender", g)}
              >
                <span style={styles.genderIcon}>{g === "male" ? "👨" : "👩"}</span>
                <span style={styles.genderLabel}>
                  {g.charAt(0).toUpperCase() + g.slice(1)}
                </span>
              </div>
            ))}
          </div>
          {errors.gender && <span style={styles.error}>⚠ {errors.gender}</span>}
        </div>

        {/* Submit */}
        <button
          style={{ ...styles.btn, ...(loading ? styles.btnDisabled : {}) }}
          onClick={register}
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Create Account"}
        </button>

        <p style={styles.link} onClick={() => navigate("/login")}>
          Already have an account? <span style={styles.linkSpan}>Login</span>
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
    transition: "border 0.2s",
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
  genderRow: {
    display: "flex",
    gap: 12,
  },
  genderCard: {
    flex: 1,
    padding: "12px 10px",
    border: "1.5px solid #dce1e7",
    borderRadius: 10,
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  genderSelected: {
    border: "1.5px solid #3498db",
    background: "#ebf5fb",
  },
  genderIcon: {
    display: "block",
    fontSize: 24,
    marginBottom: 4,
  },
  genderLabel: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#2c3e50",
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