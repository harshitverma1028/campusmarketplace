import React, { useEffect, useState } from "react";
import axios from "axios";
const API = "http://localhost:5000/api";

export default function ListingList({ token, refreshKey }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    fetchListings();
  }, [refreshKey]);

  async function fetchListings() {
    setLoading(true);
    try {
      const res = await axios.get(API + "/listings");
      setItems(res.data);
    } catch (err) {
      alert("Error loading listings");
    }
    setLoading(false);
  }

  async function markAsSold(id) {
  const token = localStorage.getItem('token');
  if (!token) {
    alert('Login required');
    return;
  }
  if (!window.confirm('Mark this listing as SOLD?')) return;

  try {
    const headers = {
      'x-auth-token': token,
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };

    const res = await axios.put(`${API}/listings/mark-sold/${id}`, {}, { headers });
    alert(res.data?.msg || 'Marked as sold');
    fetchListings();
  } catch (err) {
    console.error('markAsSold err', err);
    const message = err.response?.data?.msg || err.message;
    alert(message);
  }
}


  async function deleteListing(id) {
    if (!token) return alert("Please login");
    if (!window.confirm("Do you really want to delete this listing?")) return;

    try {
      await axios.delete(`${API}/listings/${id}`, {
        headers: { "x-auth-token": token },
      });

      alert("Listing deleted");
      fetchListings();
    } catch (err) {
      alert("Error deleting");
    }
  }

  return (
    <div className="listings">
      {loading && <div>Loading...</div>}

      {items.length === 0 && !loading && (
        <div className="muted">No listings available</div>
      )}

      {items.map((it) => {
        const seller = it.seller;
        const isOwner =
          user && (user._id === seller?._id || user.id === seller?._id);

        return (
          <div key={it._id} className="listing-card fade-up">
            <img src={it.photo} className="listing-img" />

            <div className="listing-main">
              <h3 className="listing-title">
                {it.title}
                {!it.available && (
                  <span
                    style={{
                      marginLeft: 10,
                      padding: "2px 8px",
                      background: "#ffdddd",
                      color: "red",
                      borderRadius: "6px",
                      fontSize: "12px",
                    }}
                  >
                    SOLD
                  </span>
                )}
              </h3>

              <div className="listing-desc">{it.description}</div>
              <div className="listing-price">₹ {it.price}</div>

              <div style={{ marginTop: 8, fontSize: 14 }}>
                <strong>Seller:</strong> {seller?.name} <br />
                <strong>Phone:</strong> {seller?.phone}
              </div>

              <div
                className="listing-actions"
                style={{ marginTop: 12, display: "flex", gap: 10 }}
              >
                {!isOwner && it.available && (
                  <button className="btn">Contact Seller</button>
                )}

                {isOwner && it.available && (
                  <>
                    <button
                      className="btn-ghost"
                      onClick={() => markAsSold(it._id)}
                    >
                      Mark as Sold
                    </button>

                    <button
                      className="btn-ghost"
                      onClick={() => deleteListing(it._id)}
                    >
                      Delete
                    </button>
                  </>
                )}

                {!it.available && (
                  <button className="btn-ghost" disabled>
                    SOLD
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
