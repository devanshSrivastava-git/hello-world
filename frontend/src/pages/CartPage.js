import React from "react";
import { useCart } from "../context/CartContext";

const CartPage = ({ setPage }) => {
  const { cart, removeItem, updateQty, total } = useCart();

  if (cart.length === 0) {
    return (
      <div style={styles.empty}>
        <h2>Your cart is empty</h2>
        <button style={styles.shopBtn} onClick={() => setPage("home")}>Start Shopping</button>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>Shopping Cart</h2>
      <div style={styles.layout}>
        <div style={styles.items}>
          {cart.map(item => (
            <div key={item.productId} style={styles.item}>
              <img src={item.image} alt={item.name} style={styles.img} />
              <div style={styles.itemInfo}>
                <span style={styles.itemName}>{item.name}</span>
                <span style={styles.itemPrice}>${item.price.toFixed(2)} each</span>
              </div>
              <div style={styles.qty}>
                <button style={styles.qtyBtn} onClick={() => updateQty(item.productId, item.quantity - 1)}>−</button>
                <span style={styles.qtyNum}>{item.quantity}</span>
                <button style={styles.qtyBtn} onClick={() => updateQty(item.productId, item.quantity + 1)}>+</button>
              </div>
              <span style={styles.subtotal}>${(item.price * item.quantity).toFixed(2)}</span>
              <button style={styles.removeBtn} onClick={() => removeItem(item.productId)}>✕</button>
            </div>
          ))}
        </div>
        <div style={styles.summary}>
          <h3 style={{ marginTop: 0 }}>Order Summary</h3>
          {cart.map(item => (
            <div key={item.productId} style={styles.summaryRow}>
              <span>{item.name} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <hr />
          <div style={{ ...styles.summaryRow, fontWeight: "bold", fontSize: 18 }}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button style={styles.checkoutBtn} onClick={() => setPage("checkout")}>
            Proceed to Checkout
          </button>
          <button style={styles.continueBtn} onClick={() => setPage("home")}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  empty: { textAlign: "center", padding: 60 },
  shopBtn: { padding: "10px 24px", background: "#e94560", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 15 },
  page: { padding: "24px 32px", maxWidth: 1000, margin: "0 auto" },
  heading: { marginBottom: 20, color: "#1a1a2e" },
  layout: { display: "flex", gap: 24, flexWrap: "wrap" },
  items: { flex: 1, minWidth: 300, display: "flex", flexDirection: "column", gap: 12 },
  item: { display: "flex", alignItems: "center", gap: 12, background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 12 },
  img: { width: 70, height: 60, objectFit: "cover", borderRadius: 4 },
  itemInfo: { flex: 1, display: "flex", flexDirection: "column", gap: 4 },
  itemName: { fontWeight: "500", color: "#1a1a2e" },
  itemPrice: { fontSize: 13, color: "#888" },
  qty: { display: "flex", alignItems: "center", gap: 8 },
  qtyBtn: { width: 28, height: 28, border: "1px solid #ccc", background: "#f5f5f5", cursor: "pointer", borderRadius: 4, fontSize: 16 },
  qtyNum: { width: 24, textAlign: "center", fontWeight: "bold" },
  subtotal: { fontWeight: "bold", width: 64, textAlign: "right", color: "#e94560" },
  removeBtn: { background: "none", border: "none", cursor: "pointer", color: "#aaa", fontSize: 16 },
  summary: { width: 280, background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 20, height: "fit-content" },
  summaryRow: { display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 },
  checkoutBtn: { width: "100%", padding: "12px 0", background: "#e94560", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 15, marginTop: 16 },
  continueBtn: { width: "100%", padding: "10px 0", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 14, marginTop: 8 },
};

export default CartPage;
