const BASE = process.env.REACT_APP_API_URL || "http://localhost:3005";

export async function getShops() {
  const res = await fetch(`${BASE}/shops`);
  if (!res.ok) throw new Error("Failed to fetch shops");
  return res.json();
}

export async function createShop(shop) {
  const res = await fetch(`${BASE}/shops`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(shop)
  });
  if (!res.ok) throw new Error("Failed to create shop");
  return res.json();
}
