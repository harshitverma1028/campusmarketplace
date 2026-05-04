// frontend/src/pages/MyListingsPage.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

export default function MyListingsPage({ token }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);

  async function fetchMy() {
    setLoading(true);
    try {
      const res = await axios.get(API + "/listings/my", {
        headers: { "x-auth-token": localStorage.getItem("token") || token || "" }
      });
      setListings(res.data || []);
    } catch (err) {
      console.error("fetchMy err", err);
      alert(err.response?.data?.msg || "Error fetching your listings");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token || localStorage.getItem("token")) fetchMy();
    // eslint-disable-next-line
  }, [token]);

  async function markAsSold(id) {
    if (!window.confirm("Mark this listing as SOLD?")) return;
    try {
      await axios.put(`${API}/listings/mark-sold/${id}`, {}, {
        headers: { "x-auth-token": localStorage.getItem("token") || token || "" }
      });
      fetchMy();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error marking as sold");
    }
  }

  async function deleteListing(id) {
    if (!window.confirm("Delete this listing permanently?")) return;
    try {
      await axios.delete(`${API}/listings/${id}`, {
        headers: { "x-auth-token": localStorage.getItem("token") || token || "" }
      });
      fetchMy();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error deleting");
    }
  }

  return (
    <section>
      <div className="card form-card" style={{ padding: 18 }}>
        <h2 style={{ marginTop: 0 }}>My Listings</h2>
        <p className="muted">Manage all items you posted. Mark sold or delete when needed.</p>

        {loading && <div>Loading...</div>}
        {!loading && listings.length === 0 && <div className="muted">You have no listings yet.</div>}

        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 12 }}>
          {listings.map(it => (
            <div key={it._id} className="listing-card">
              <img src={it.photo || ""} className="listing-img" alt={it.title} />
              <div className="listing-main">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <h3 className="listing-title" style={{ margin: 0 }}>{it.title} { !it.available && <span style={{marginLeft:8,background:'#ffeded',padding:'2px 8px',color:'#b11',borderRadius:6,fontSize:12}}>SOLD</span> }</h3>
                    <div className="muted" style={{ marginTop: 6 }}>{it.description}</div>
                    <div style={{ marginTop: 8 }}><strong>Price:</strong> ₹ {it.price}</div>
                    <div style={{ marginTop: 6 }}><strong>Phone:</strong> {it.sellerPhone || it.seller?.phone || '-'}</div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {it.available ? (
                      <button className="btn-ghost" onClick={() => markAsSold(it._id)}>Mark as Sold</button>
                    ) : (
                      <button className="btn-ghost" disabled>SOLD</button>
                    )}
                    <button className="btn-ghost" onClick={() => deleteListing(it._id)}>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
