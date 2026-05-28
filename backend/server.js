const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

// --- In-memory data ---

let products = [
  { id: "1", name: "Wireless Headphones", price: 79.99, category: "Electronics", stock: 15, image: "https://placehold.co/300x200?text=Headphones", description: "High-quality wireless headphones with noise cancellation." },
  { id: "2", name: "Running Shoes", price: 59.99, category: "Footwear", stock: 8, image: "https://placehold.co/300x200?text=Shoes", description: "Lightweight running shoes for everyday training." },
  { id: "3", name: "Coffee Mug", price: 14.99, category: "Kitchen", stock: 30, image: "https://placehold.co/300x200?text=Mug", description: "Ceramic mug, holds 12oz, dishwasher safe." },
  { id: "4", name: "Desk Lamp", price: 34.99, category: "Home", stock: 12, image: "https://placehold.co/300x200?text=Lamp", description: "LED desk lamp with adjustable brightness." },
  { id: "5", name: "Notebook", price: 9.99, category: "Stationery", stock: 50, image: "https://placehold.co/300x200?text=Notebook", description: "A5 lined notebook, 200 pages." },
  { id: "6", name: "Water Bottle", price: 24.99, category: "Kitchen", stock: 20, image: "https://placehold.co/300x200?text=Bottle", description: "Insulated stainless steel water bottle, 1L." },
  { id: "7", name: "Backpack", price: 49.99, category: "Accessories", stock: 7, image: "https://placehold.co/300x200?text=Backpack", description: "Durable 30L backpack with laptop compartment." },
  { id: "8", name: "Sunglasses", price: 29.99, category: "Accessories", stock: 18, image: "https://placehold.co/300x200?text=Sunglasses", description: "UV400 polarized sunglasses." },
];

let orders = [];

// --- Products ---

// GET all products (with optional category filter & search)
app.get("/api/products", (req, res) => {
  let result = [...products];
  const { category, search } = req.query;
  if (category && category !== "All") {
    result = result.filter(p => p.category === category);
  }
  if (search) {
    result = result.filter(p =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }
  res.json(result);
});

// GET single product
app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json(product);
});

// GET categories
app.get("/api/categories", (req, res) => {
  const cats = ["All", ...new Set(products.map(p => p.category))];
  res.json(cats);
});

// --- Orders ---

// POST create order
app.post("/api/orders", (req, res) => {
  const { items, customer } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ error: "Order must have items" });
  }
  if (!customer || !customer.name || !customer.email || !customer.address) {
    return res.status(400).json({ error: "Customer details required" });
  }

  // Validate stock & compute total
  let total = 0;
  const enrichedItems = [];
  for (const item of items) {
    const product = products.find(p => p.id === item.productId);
    if (!product) return res.status(400).json({ error: `Product ${item.productId} not found` });
    if (product.stock < item.quantity) {
      return res.status(400).json({ error: `Not enough stock for ${product.name}` });
    }
    total += product.price * item.quantity;
    enrichedItems.push({ ...item, name: product.name, price: product.price });
  }

  // Deduct stock
  for (const item of items) {
    const product = products.find(p => p.id === item.productId);
    product.stock -= item.quantity;
  }

  const order = {
    id: uuidv4(),
    customer,
    items: enrichedItems,
    total: parseFloat(total.toFixed(2)),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
  orders.push(order);
  res.status(201).json(order);
});

// GET all orders (simple admin view)
app.get("/api/orders", (req, res) => {
  res.json(orders);
});

// GET single order
app.get("/api/orders/:id", (req, res) => {
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
