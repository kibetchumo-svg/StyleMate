import React, { useState } from "react";

const empty = {
  name: "",
  type: "barber",
  services: "",
  priceRange: "",
  rating: "",
  discount: "",
  contacts: "",
  lat: "",
  lng: ""
};

function SuggestShopForm({ onCreate }) {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.lat || !form.lng) {
      alert("Please provide name, lat, lng");
      return;
    }
    setLoading(true);
    const newShop = {
      type: form.type,
      name: form.name,
      services: form.services ? form.services.split(",").map(s => s.trim()) : [],
      priceRange: form.priceRange || "—",
      rating: parseFloat(form.rating || 4) || 4,
      discount: form.discount || null,
      contacts: form.contacts || "—",
      coords: {
        lat: parseFloat(form.lat),
        lng: parseFloat(form.lng)
      }
    };
    try {
      await onCreate(newShop); 
      setForm(empty);
    } catch (err) {
      console.error(err);
      alert("Failed to add shop");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card p-3 mt-3">
      <h6>Suggest a New Shop</h6>
      <form onSubmit={handleSubmit} className="row g-2">
        <div className="col-6">
          <label className="form-label">Name</label>
          <input className="form-control" name="name" value={form.name} onChange={handleChange} />
        </div>
        <div className="col-6">
          <label className="form-label">Type</label>
          <select className="form-select" name="type" value={form.type} onChange={handleChange}>
            <option value="barber">Barber</option>
            <option value="salon">Salon</option>
          </select>
        </div>
        <div className="col-12">
          <label className="form-label">Services (comma-separated)</label>
          <input className="form-control" name="services" value={form.services} onChange={handleChange} placeholder="Fade, Braids, Makeup" />
        </div>
        <div className="col-6">
          <label className="form-label">Price Range</label>
          <input className="form-control" name="priceRange" value={form.priceRange} onChange={handleChange} placeholder="150 - 400 KES" />
        </div>
        <div className="col-6">
          <label className="form-label">Rating</label>
          <input className="form-control" name="rating" value={form.rating} onChange={handleChange} placeholder="4.5" />
        </div>
        <div className="col-6">
          <label className="form-label">Contacts</label>
          <input className="form-control" name="contacts" value={form.contacts} onChange={handleChange} placeholder="+2547..." />
        </div>
        <div className="col-3">
          <label className="form-label">Lat</label>
          <input className="form-control" name="lat" value={form.lat} onChange={handleChange} placeholder="-1.1025" />
        </div>
        <div className="col-3">
          <label className="form-label">Lng</label>
          <input className="form-control" name="lng" value={form.lng} onChange={handleChange} placeholder="37.0140" />
        </div>
        <div className="col-12">
          <label className="form-label">Discount (optional)</label>
          <input className="form-control" name="discount" value={form.discount} onChange={handleChange} placeholder="10% for students" />
        </div>

        <div className="col-12">
          <button disabled={loading} className="btn btn-primary">
            {loading ? "Saving..." : "Add Shop"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default SuggestShopForm;
