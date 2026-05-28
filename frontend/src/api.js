const BASE = "http://localhost:5000/api";

export const fetchProducts = (category, search) => {
  const params = new URLSearchParams();
  if (category && category !== "All") params.set("category", category);
  if (search) params.set("search", search);
  return fetch(`${BASE}/products?${params}`).then(r => r.json());
};

export const fetchProduct = (id) =>
  fetch(`${BASE}/products/${id}`).then(r => r.json());

export const fetchCategories = () =>
  fetch(`${BASE}/categories`).then(r => r.json());

export const placeOrder = (payload) =>
  fetch(`${BASE}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then(async r => {
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || "Order failed");
    return data;
  });

export const fetchOrders = () =>
  fetch(`${BASE}/orders`).then(r => r.json());
