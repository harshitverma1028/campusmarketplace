// frontend/src/pages/CreateListingPage.jsx
import React from "react";
import CreateListing from "../components/CreateListing";

export default function CreateListingPage({ token, onCreated }) {
  return (
    <div style={{ maxWidth: 920 }}>
      <CreateListing token={token} onCreated={onCreated} />
    </div>
  );
}
