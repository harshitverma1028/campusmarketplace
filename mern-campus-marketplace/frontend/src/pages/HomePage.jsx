// frontend/src/pages/HomePage.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section style={{ padding: 20 }}>
      <div className="card form-card" style={{ padding: 34 }}>
        <h1 style={{ margin: 0 }}>Campus Marketplace</h1>
        <p className="muted" style={{ fontSize: 16 }}>
          Buy & sell college accessories around you. Quickly list calculators, notes,
          lab kits and stationery — only students nearby. Use the Create Listing page
          to upload items with photos and location; contact sellers directly by phone.
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
          <Link to="/listings" className="btn" style={{textDecoration:"none"}}>Browse Listings</Link>
          <Link to="/create" className="btn-ghost" style={{textDecoration:"none"}}>Create a Listing</Link>
        </div>
      </div>




       <div style={{
        marginTop: 30,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: 20
      }}>
        {/* Card 1 */}
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <img 
            src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800"
            alt="Accessories"
            style={{ width: "100%", height: 160, objectFit: "cover",
}}
          />
          <div style={{ padding: 16 }}>
            <h3>Buy College Accessories</h3>
            <p className="muted">Find calculators, lab kits, notes, books, and affordable essentials from nearby students.</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <img 
            src="https://media.istockphoto.com/id/182060333/photo/large-assortment-of-office-supplies-on-white-backdrop.webp?a=1&b=1&s=612x612&w=0&k=20&c=ObRlrLuVvvE3ask-T_TL_LrzjQGqg2xINFEKmKtRLvU="
            alt="Sell Items"
            style={{ width: "100%", height: 160, objectFit: "cover" }}
          />
          <div style={{ padding: 16 }}>
            <h3>Sell Your Items</h3>
            <p className="muted">List unused items in seconds — upload photos, set a price, and connect instantly.</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="card" style={{ padding: 0, overflow: "hidden" }}>
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
            alt="Secure Deals"
            style={{ width: "100%", height: 160, objectFit: "cover" }}
          />
          <div style={{ padding: 16 }}>
            <h3>Fast & Secure Deals</h3>
            <p className="muted">Contact sellers directly using phone/UPI and complete your deals safely on campus.</p>
          </div>
        </div>
      </div>     




      <div style={{ marginTop: 20 }}>
        <div className="card">
          <div className="card-title">How it works</div>
          <ul>
            <li>Register and create a listing with title, price, photo and UPI/phone.</li>
            <li>Buyers contact the seller directly (via phone / UPI).</li>
            <li>Sellers mark the listing as sold once the transaction completes.</li>
          </ul>
        </div>
      </div>
    </section>
  );
} 