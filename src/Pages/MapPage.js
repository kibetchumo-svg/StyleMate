import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MapView from "../components/MapView";
import { getShops, createShop } from "../Api/api";
import useLocalStorage from "../Hooks/UseLocalStorage";
import SuggestShopForm from "../components/SuggestShopForm";

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

function MapPage() {
  const [shops, setShops] = useState([]);
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const [service, setService] = useState("all");
  const [favs, setFavs] = useLocalStorage("kc_favs", []);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  //  Get logged-in user info
  const user = JSON.parse(localStorage.getItem("user"));
  const userName = user?.name || user?.email?.split("@")[0] || "Guest";

  const query = useQuery();
  const focus = {
    lat: query.get("lat") ? parseFloat(query.get("lat")) : null,
    lng: query.get("lng") ? parseFloat(query.get("lng")) : null,
    z: query.get("z") ? parseInt(query.get("z")) : 16,
  };

  useEffect(() => {
    if (!user) {
      
      navigate("/");
      return;
    }

    (async () => {
      try {
        const data = await getShops();
        setShops(data);
      } catch (e) {
        console.error(e);
        setError("Failed to load shops. Is json-server running?");
      }
    })();
  }, [user, navigate]);

  const allServices = useMemo(() => {
    const s = new Set();
    shops.forEach((x) => (x.services || []).forEach((sv) => s.add(sv)));
    return ["all", ...Array.from(s)];
  }, [shops]);

  function toggleFav(id) {
    setFavs((curr) =>
      curr.includes(id) ? curr.filter((x) => x !== id) : [...curr, id]
    );
  }

  function clearFavs() {
    if (window.confirm("Clear favorites?")) setFavs([]);
  }

  function applyFilters() {
    let arr = [...shops];
    if (type !== "all") arr = arr.filter((s) => s.type === type);
    if (service !== "all")
      arr = arr.filter((s) =>
        (s.services || []).some(
          (v) => v.toLowerCase() === service.toLowerCase()
        )
      );
    if (q.trim()) {
      const x = q.toLowerCase();
      arr = arr.filter(
        (s) =>
          s.name.toLowerCase().includes(x) ||
          (s.services || []).some((v) => v.toLowerCase().includes(x))
      );
    }
    return arr;
  }

  const filtered = applyFilters();
  const favShops = shops.filter((s) => favs.includes(s.id));

  async function handleCreate(newShop) {
    const created = await createShop(newShop);
    setShops((prev) => [...prev, created]);
  }

  return (
    <div className="container-fluid py-3">
      {}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>👋 Hi {userName}!</h5>
        <button
          className="btn btn-outline-danger btn-sm"
          onClick={() => {
            localStorage.removeItem("user");
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>

      {}
      <div className="d-flex gap-2 align-items-center mb-3">
        <input
          className="form-control"
          placeholder="Search shop/service"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select
          className="form-select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="all">All</option>
          <option value="barber">Barbers</option>
          <option value="salon">Salons</option>
        </select>
        <select
          className="form-select"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {allServices.map((sv) => (
            <option key={sv} value={sv}>
              {sv}
            </option>
          ))}
        </select>
        <button
          className="btn btn-warning"
          onClick={() => {
            setQ("");
            setType("all");
            setService("all");
          }}
        >
          Reset
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        <div className="col-md-8" style={{ height: 500 }}>
          <MapView shops={filtered} focus={focus} />
        </div>

        <div className="col-md-4">
          <div className="card p-2 mb-3">
            <h6>
              <strong>Nearby Shops</strong>
            </h6>
            <div
              className="list-group"
              style={{ maxHeight: 220, overflowY: "auto" }}
            >
              {filtered.map((s) => (
                <div
                  key={s.id}
                  className="list-group-item d-flex justify-content-between align-items-start"
                >
                  <div>
                    <div className="fw-bold">{s.name}</div>
                    <div className="text-muted small">
                      {s.type} • {s.priceRange}
                    </div>
                    <div className="small">⭐ {s.rating}</div>
                  </div>
                  <div>
                    <button
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() =>
                        (window.location.href = `/app?lat=${s.coords.lat}&lng=${s.coords.lng}&z=17`)
                      }
                    >
                      view
                    </button>
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => toggleFav(s.id)}
                    >
                      {favs.includes(s.id) ? "added" : "add to favorites"}
                    </button>
                  </div>
                </div>
              ))}
              {!filtered.length && (
                <div className="small text-muted p-2">
                  No shops match filters.
                </div>
              )}
            </div>
          </div>

          <div className="card p-2">
            <h6>Favorites</h6>
            <div
              className="list-group"
              style={{ maxHeight: 160, overflowY: "auto" }}
            >
              {!favShops.length && (
                <div className="small text-muted p-2">No favorites yet</div>
              )}
              {favShops.map((s) => (
                <div
                  key={s.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <div className="fw-bold">{s.name}</div>
                    <div className="text-muted small">
                      {s.type} • {s.priceRange}
                    </div>
                  </div>
                  <div>
                    <button
                      className="btn btn-sm btn-outline-secondary me-2"
                      onClick={() =>
                        (window.location.href = `/app?lat=${s.coords.lat}&lng=${s.coords.lng}&z=17`)
                      }
                    >
                      view
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => toggleFav(s.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="d-flex justify-content-between mt-2">
              <button className="btn btn-sm btn-danger" onClick={clearFavs}>
                Clear
              </button>
              <a href="/compare" className="btn btn-sm btn-primary">
                compare
              </a>
            </div>
          </div>

          <SuggestShopForm onCreate={handleCreate} />
        </div>
      </div>
    </div>
  );
}

export default MapPage;
