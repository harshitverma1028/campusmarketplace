// frontend/src/pages/ListingsPage.jsx
import React from "react";
import ListingList from "../components/ListingList";

export default function ListingsPage({ token, refreshKey }) {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      <div style={{ flex: 1 }}>
        <ListingList token={token} refreshKey={refreshKey} />
      </div>
    </div>
  );
}
