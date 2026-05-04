import React, { useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

export default function CreateListing({ token, onCreated }) {
  const [data, setData] = useState({
    title: "",
    description: "",
    price: "",
    category: "Books",
    condition: "used",
    lat: "",
    lng: "",
    photo: ""
  });
  const [fileName, setFileName] = useState("");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const categories = [
    "Calculator",
    "Books",
    "Notes",
    "Lab Equipment",
    "Electronics",
    "Stationery",
    "Other"
  ];

  function onChange(e) {
    const { name, value } = e.target;
    setData(d => ({ ...d, [name]: value }));
  }

  function handleImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      setData(d => ({ ...d, photo: result }));
      setPreview(result);
    };
    reader.readAsDataURL(file);
  }

  function useMyLocation() {
    if (!navigator.geolocation) return alert("Geolocation not supported");
    navigator.geolocation.getCurrentPosition(
      pos => {
        setData(d => ({ ...d, lat: pos.coords.latitude.toString(), lng: pos.coords.longitude.toString() }));
      },
      err => alert("Unable to get location: " + err.message)
    );
  }

  async function submit() {
    if (!token) return alert("Please login to create a listing");
    if (!data.title.trim() || !data.price) return alert("Please provide title and price");
    if (!data.lat || !data.lng) return alert("Please provide location (use 'Use my location')");
    setLoading(true);
    try {
      // send create listing
      const payload = {
        title: data.title,
        description: data.description,
        price: Number(data.price),
        condition: data.condition,
        category: data.category,
        photo: data.photo,
        lat: data.lat,
        lng: data.lng
      };
      const res = await axios.post(API + "/listings", payload, {
        headers: { "x-auth-token": token, "Content-Type": "application/json" }
      });
      alert("Listing created");
      // reset small parts
      setData({
        title: "",
        description: "",
        price: "",
        category: "Books",
        condition: "used",
        lat: "",
        lng: "",
        photo: ""
      });
      setFileName("");
      setPreview(null);
      if (onCreated) onCreated();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || "Error creating listing");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card">
      <h3 className="card-title">Create Listing</h3>

      <div className="card" style={{ padding: 12 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <input name="title" value={data.title} onChange={onChange} placeholder="title" />
          <input name="price" value={data.price} onChange={onChange} placeholder="price" type="number" />

          <input name="description" value={data.description} onChange={onChange} placeholder="description" />
          <input name="category" value={data.category} onChange={onChange} list="categories" placeholder="category" />

          <datalist id="categories">
            {categories.map(c => (<option key={c} value={c} />))}
          </datalist>

          <select name="condition" value={data.condition} onChange={onChange} style={{ padding: 10 }}>
            <option value="new">new</option>
            <option value="like new">like new</option>
            <option value="used">used</option>
            <option value="heavily used">heavily used</option>
          </select>
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 12, alignItems: "center" }}>
          <input name="lat" value={data.lat} onChange={onChange} placeholder="lat" />
          <input name="lng" value={data.lng} onChange={onChange} placeholder="lng" />
          <button type="button" className="small-btn" onClick={useMyLocation}>Use my location</button>
        </div>

        <div style={{ marginTop: 12 }}>
          <label className="file-input-container">
            <input type="file" accept="image/*" onChange={handleImage} />
            <span className="file-input-label">Choose Image</span>
            <span className="file-input-name">{fileName || "No file chosen"}</span>
          </label>

          {preview && (
            <div style={{ marginTop: 10 }}>
              <img src={preview} alt="preview" className="image-preview" />
            </div>
          )}
        </div>

        <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
          <button className="btn" onClick={submit} disabled={loading}>{loading ? "Posting..." : "Post Listing"}</button>
          <button className="btn-ghost" onClick={() => {
            setData({
              title: "",
              description: "",
              price: "",
              category: "Books",
              condition: "used",
              lat: "",
              lng: "",
              photo: ""
            });
            setFileName("");
            setPreview(null);
          }}>Clear</button>
        </div>
      </div>
    </div>
  );
}
