// frontend/src/pages/LoginPage.jsx
import React from "react";
import Auth from "../components/Auth";

export default function LoginPage({ onLoginSuccess }) {
  return (
    <div 
      style={{ 
        minHeight: "70vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        background: "linear-gradient(135deg, #dfe9ff 0%, #f4f9ff 50%, #ffffff 100%)"
      }}
    >
     
      {/* Glass Card */}
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          padding: "30px 28px",
          borderRadius: 18,
          background: "linear-gradient(180deg, rgba(26, 164, 184, 0.72) 0%, #ffffff 100%)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.10)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          border: "1px solid rgba(255,255,255,0.25)"
        }}
      >
        <h2 style={{ textAlign: "center", marginTop: 0, marginBottom: 20 }}>
          Login / Register
        </h2>

        {/* Auth Component */}
        <Auth onLoginSuccess={onLoginSuccess} />
      </div>
    </div>
  );
}
