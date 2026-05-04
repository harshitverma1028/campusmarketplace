// frontend/src/components/NavBar.jsx
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

export default function NavBar({ user, onLogout }) {
  const navigate = useNavigate();

  function logout() {
    if (typeof onLogout === "function") onLogout();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <header className="app-header" style={{ marginBottom: 18 , backgroundColor: "rgba(26, 164, 184, 1)" }}>
      <div className="brand" style={{ gap: 12 }}>
        <div>
          <h1 className="title" style={{ marginBottom: 2 }}>🎒 Campus Marketplace</h1>
          <div className="subtitle"><h3>Buy &amp; sell college accessories around you</h3></div>
        </div>
      </div>

      <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
        

        {user ? (
          <>
          <NavLink to="/" style={{ color: "white" }}  className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
            <NavLink to="/listings" style={{ color: "white" }} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Listings</NavLink>
            <NavLink to="/create" style={{ color: "white" }} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Create Listing</NavLink>
            <NavLink to="/my" style={{ color: "white" }} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>My Listings</NavLink>
          </>
        ) : null}

        <div style={{ width: 1, height: 28, background: "rgba(0,0,0,0.05)", marginLeft: 12 }} />

        {user ? (
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{ color: "white" }}>Hi, <strong>{user.name}</strong></div>
            <button className="btn-ghost" onClick={logout}>Logout</button>
          </div>
        ) : (
          <div style={{ display: "flex", gap: 10 }}>
            <NavLink to="/login" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Login</NavLink>
          </div>
        )}
      </nav>
    </header>
  );
}
