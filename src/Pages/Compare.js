import React, { useEffect, useState } from "react";
import { getShops } from "../Api/api";

function Compare() {
  const [shops, setShops] = useState([]);
  const favIds = JSON.parse(localStorage.getItem("kc_favs") || "[]");

  useEffect(() => {
    (async () => {
      const data = await getShops();
      setShops(data.filter((s) => favIds.includes(s.id)));
    })();
  }, [favIds]);

  function removeOne(id) {
    const current = JSON.parse(localStorage.getItem("kc_favs") || "[]");
    const updated = current.filter((x) => x !== id);
    localStorage.setItem("kc_favs", JSON.stringify(updated));
    setShops((prev) => prev.filter((s) => s.id !== id));
  }

  function clearAll() {
    if (!window.confirm("Clear all favorites?")) return;
    localStorage.removeItem("kc_favs");
    setShops([]);
  }

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Compare Selected Shops</h3>
        <div>
          <a href="/app" className="btn btn-secondary me-2">Back to Map</a>
          <button className="btn btn-danger" onClick={clearAll}>Clear All</button>
        </div>
      </div>

      {!shops.length ? (
        <div className="alert alert-info">No favorites saved. Add shops from the map.</div>
      ) : (
        <div className="row g-3">
          {shops.map((s) => (
            <div key={s.id} className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">{s.name}</h5>
                  <p className="card-text">
                    <strong>Type:</strong> {s.type}<br />
                    <strong>Services:</strong> {(s.services || []).join(", ")}<br />
                    <strong>Price:</strong> {s.priceRange}<br />
                    <strong>Rating:</strong> ⭐ {s.rating}<br />
                    <strong>Discount:</strong> {s.discount || "—"}<br />
                    <strong>Contact:</strong> {s.contacts}
                  </p>
                </div>
                <div className="card-footer d-flex justify-content-between">
                  <button className="btn btn-sm btn-danger" onClick={() => removeOne(s.id)}>Remove</button>
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => window.open(`/app?lat=${s.coords.lat}&lng=${s.coords.lng}&z=18`, "_blank")}
                  >
                    View on Map
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Compare;
