import React from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import barberIconUrl from "../Assets/barber.png";
import salonIconUrl from "../Assets/salon.png";

const barberIcon = new L.Icon({
  iconUrl: barberIconUrl,
  iconSize: [34, 34],
  iconAnchor: [17, 34],
  popupAnchor: [0, -28],
});

const salonIcon = new L.Icon({
  iconUrl: salonIconUrl,
  iconSize: [34, 34],
  iconAnchor: [17, 34],
  popupAnchor: [0, -28],
});

// Smooth fly-to helper
function FlyTo({ position, zoom = 17 }) {
  const map = useMap();
  React.useEffect(() => {
    if (position && position[0] != null && position[1] != null) {
      map.flyTo(position, zoom, { animate: true, duration: 1.5 });
    }
  }, [position, zoom, map]);
  return null;
}

function MapView({ shops, focus }) {
  const [selected, setSelected] = React.useState(focus);

  // only use lat/lng if valid numbers, otherwise fallback center
  const center =
    selected && selected.lat != null && selected.lng != null
      ? [selected.lat, selected.lng]
      : [-1.1025, 37.014];

  // handle URL lat/lng updates (e.g., /app?lat=-1.11&lng=37.01)
  React.useEffect(() => {
    const handleLocationChange = () => {
      const params = new URLSearchParams(window.location.search);
      const lat = parseFloat(params.get("lat"));
      const lng = parseFloat(params.get("lng"));
      const z = parseInt(params.get("z")) || 17;

      if (!isNaN(lat) && !isNaN(lng)) {
        setSelected({ lat, lng, zoom: z });
      }
    };

    // run once
    handleLocationChange();

    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  return (
    <div className="map-container" style={{ height: "100%", minHeight: 420 }}>
      <MapContainer
        center={center}
        zoom={15}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {selected &&
          selected.lat != null &&
          selected.lng != null && (
            <FlyTo
              position={[selected.lat, selected.lng]}
              zoom={selected.zoom}
            />
          )}

        {shops.map((s) => {
          const lat = s?.coords?.lat;
          const lng = s?.coords?.lng;
          if (lat == null || lng == null) return null;

          const icon = s.type === "barber" ? barberIcon : salonIcon;

          return (
            <Marker key={s.id} position={[lat, lng]} icon={icon}>
              <Popup>
                <b>{s.name}</b>
                <br />
                {s.type} • {s.priceRange}
                <br />
                ⭐ {s.rating}
                {s.discount ? ` • ${s.discount}` : ""}
                <div className="mt-1">{s.contacts}</div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}

export default MapView;
