import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const API = "http://localhost:5000/api";

export default function Auth({ onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    college: ""
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // if a route redirected the user here it can set location.state.from
  const from = location.state?.from?.pathname || "/";

  function updateField(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  }

  async function submit() {
    try {
      setLoading(true);
      const url = API + (isLogin ? "/auth/login" : "/auth/register");
      const payload = isLogin
        ? { email: form.email, password: form.password }
        : {
            name: form.name,
            email: form.email,
            password: form.password,
            phone: form.phone,
            college: form.college
          };

      const res = await axios.post(url, payload);

      const token = res.data?.token;
      const user = res.data?.user || res.data?.user;

      if (token) {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user || {}));

        axios.defaults.headers.common["x-auth-token"] = token;
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        if (typeof onLoginSuccess === "function") onLoginSuccess(token, user);

        alert(isLogin ? "Logged in" : "Registered and logged in");

        // redirect to original page (if any) or home
        navigate(from, { replace: true });
      } else {
        alert("Unexpected response: " + JSON.stringify(res.data));
      }
    } catch (err) {
      console.error("Auth submit error:", err);
      alert(err.response?.data?.msg || err.message || "Error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ border: "1px solid #e6edf7", padding: 14, borderRadius: 10, background: "#fff" }}>
      <h2 style={{ marginTop: 0 }}>{isLogin ? "Login" : "Register"}</h2>

      {!isLogin && (
        <input
          name="name"
          value={form.name}
          onChange={updateField}
          placeholder="name"
          style={{ marginBottom: 8 }}
        />
      )}

      <input
        name="email"
        value={form.email}
        onChange={updateField}
        placeholder="email"
        style={{ marginBottom: 8 }}
      />

      <input
        name="password"
        type="password"
        value={form.password}
        onChange={updateField}
        placeholder="password"
        style={{ marginBottom: 8 }}
      />

      {!isLogin && (
        <>
          <input
            name="phone"
            value={form.phone}
            onChange={updateField}
            placeholder="phone"
            style={{ marginBottom: 8 }}
          />
          <input
            name="college"
            value={form.college}
            onChange={updateField}
            placeholder="college"
            style={{ marginBottom: 8 }}
          />
        </>
      )}

      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button onClick={submit} disabled={loading} className="btn">
          {loading ? (isLogin ? "Logging in..." : "Registering...") : (isLogin ? "Login" : "Register")}
        </button>

        <button
          onClick={() => setIsLogin(!isLogin)}
          style={{ background: "transparent", border: "1px solid rgba(0,0,0,0.06)", padding: "8px 12px", borderRadius: 8 }}
        >
          {isLogin ? "Switch to Register" : "Switch to Login"}
        </button>
      </div>
    </div>
  );
}
