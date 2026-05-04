// frontend/src/App.jsx
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import NavBar from "./components/NavBar";
import HomePage from "./pages/HomePage";
import ListingsPage from "./pages/ListingsPage";
import CreateListingPage from "./pages/CreateListingPage";
import MyListingsPage from "./pages/MyListingsPage";
import LoginPage from "./pages/LoginPage";
import "./styles.css";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"));
  const [refreshKey, setRefreshKey] = useState(0);

  function onLoginSuccess(tokenValue, userObj) {
    setToken(tokenValue);
    setUser(userObj || JSON.parse(localStorage.getItem("user") || "null"));
    localStorage.setItem("token", tokenValue);
    if (userObj) localStorage.setItem("user", JSON.stringify(userObj));
    try {
      const axios = require("axios");
      axios.defaults.headers.common["x-auth-token"] = tokenValue;
      axios.defaults.headers.common["Authorization"] = `Bearer ${tokenValue}`;
    } catch (e) {}
    setRefreshKey(k => k + 1);
  }

  function onLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    setRefreshKey(k => k + 1);
  }

  return (
    <BrowserRouter>
      <div className="app-root">
        <NavBar user={user} onLogout={onLogout} />

        <main className="container" >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/listings" element={<ListingsPage token={token} refreshKey={refreshKey} />} />
            <Route path="/create" element={ token ? <CreateListingPage token={token} onCreated={() => setRefreshKey(k=>k+1)} /> : <Navigate to="/login" replace />} />
            <Route path="/my" element={ token ? <MyListingsPage token={token} /> : <Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage onLoginSuccess={onLoginSuccess} />} />
            <Route path="*" element={<Navigate to={token ? "/listings" : "/"} replace />} />
          </Routes>
        </main>
        <footer className="app-footer" style={{backgroundColor: "rgba(26, 164, 184, 1)", padding:"10px",margin:"10px", borderRadius:"10px"}} ><center>© {new Date().getFullYear()} Campus Marketplace   <br />/Privacy/Terms of Use/Cookie preferences/Do not sell my personal information/
</center> </footer>
         
        
      </div>
    </BrowserRouter>
  );
}
