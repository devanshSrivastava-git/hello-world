import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../api";

const CheckoutPage = ({ setPage, setOrderId }) => {
  const { cart, total, clearCart } = useCart();
  const [form, setForm] = useState({ name: "", email: "", address: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.address) {
      setError("Please fill in all fields.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const order = await placeOrder({
        customer: form,
        items: cart.map(i => ({ productId: i.productId, quantity: i.quantity })),
      });
      clearCart();
      setOrderId(order.id);
      setPage("confirmation");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: 60 }}>
        <h2>No items to checkout</h2>
        <button style={styles.btn} onClick={() => setPage("home")}>Go Shopping</button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <button style={styles.back} onClick={() => setPage("cart")}>← Back to Cart</button>
      <h2 style={styles.heading}>Checkout</h2>
      <div style={styles.layout}>
        <div style={styles.form}>
          <h3>Shipping Details</h3>
          {error && <div style={styles.error}>{error}</div>}
          <label style={styles.label}>Full Name</label>
          <input style={styles.input} name="name" value={form.name} onChange={handleChange} placeholder="John Doe" />
          <label style={styles.label}>Email</label>
          <input style={styles.input} name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
          <label style={styles.label}>Delivery Address</label>
          <textarea style={{ ...styles.input, height: 80, resize: "vertical" }} name="address" value={form.address} onChange={handleChange} placeholder="123 Main St, City, Country" />
          <button style={styles.btn} onClick={handleSubmit} disabled={loading}>
            {loading ? "Placing Order..." : `Place Order — $${total.toFixed(2)}`}
          </button>
        </div>
        <div style={styles.summary}>
          <h3 style={{ marginTop: 0 }}>Order Summary</h3>
          {cart.map(item => (
            <div key={item.productId} style={styles.row}>
              <span>{item.name} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr />
          <div style={{ ...styles.row, fontWeight: "bold", fontSize: 16 }}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { padding: "24px 32px", maxWidth: 900, margin: "0 auto" },
  back: { background: "none", border: "none", cursor: "pointer", color: "#e94560", fontSize: 15, marginBottom: 16, padding: 0 },
  heading: { marginBottom: 20, color: "#1a1a2e" },
  layout: { display: "flex", gap: 24, flexWrap: "wrap" },
  form: { flex: 1, minWidth: 280, display: "flex", flexDirection: "column", gap: 8 },
  label: { fontSize: 13, color: "#555", fontWeight: "500" },
  input: { padding: "10px 12px", border: "1px solid #ccc", borderRadius: 4, fontSize: 14, outline: "none" },
  error: { background: "#ffe0e0", color: "#c0392b", padding: "8px 12px", borderRadius: 4, fontSize: 13 },
  btn: { padding: "12px 0", background: "#e94560", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 15, marginTop: 8 },
  summary: { width: 260, background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 20, height: "fit-content" },
  row: { display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 },
};

export default CheckoutPage;
