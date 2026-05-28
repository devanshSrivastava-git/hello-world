import React, { useEffect, useState } from "react";
import { fetchOrders } from "../api";

const ConfirmationPage = ({ orderId, setPage }) => {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetchOrders().then(orders => {
      const found = orders.find(o => o.id === orderId);
      setOrder(found);
    });
  }, [orderId]);

  if (!order) return <p style={{ padding: 40, textAlign: "center" }}>Loading order details...</p>;

  return (
    <div style={styles.page}>
      <div style={styles.box}>
        <div style={styles.icon}>✓</div>
        <h2 style={{ color: "#27ae60", marginTop: 8 }}>Order Confirmed!</h2>
        <p style={{ color: "#555" }}>Thank you, <strong>{order.customer.name}</strong>! Your order has been placed.</p>
        <div style={styles.details}>
          <div style={styles.detailRow}><span>Order ID</span><span style={styles.mono}>{order.id.slice(0, 8)}...</span></div>
          <div style={styles.detailRow}><span>Email</span><span>{order.customer.email}</span></div>
          <div style={styles.detailRow}><span>Delivery to</span><span>{order.customer.address}</span></div>
          <div style={styles.detailRow}><span>Status</span><span style={styles.status}>{order.status}</span></div>
        </div>
        <h4 style={{ marginBottom: 8 }}>Items Ordered</h4>
        {order.items.map((item, i) => (
          <div key={i} style={styles.itemRow}>
            <span>{item.name} × {item.quantity}</span>
            <span>${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div style={styles.total}>Total: ${order.total.toFixed(2)}</div>
        <div style={styles.actions}>
          <button style={styles.btn} onClick={() => setPage("home")}>Continue Shopping</button>
          <button style={styles.btnOutline} onClick={() => setPage("orders")}>View All Orders</button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { padding: 40, display: "flex", justifyContent: "center" },
  box: { background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 32, maxWidth: 520, width: "100%", textAlign: "center" },
  icon: { width: 60, height: 60, background: "#27ae60", color: "#fff", borderRadius: "50%", fontSize: 28, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto" },
  details: { background: "#f9f9f9", borderRadius: 6, padding: 16, marginBottom: 20, textAlign: "left" },
  detailRow: { display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 },
  mono: { fontFamily: "monospace", fontSize: 12 },
  status: { background: "#d5f5e3", color: "#1e8449", padding: "2px 8px", borderRadius: 4, fontSize: 12 },
  itemRow: { display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #eee", fontSize: 14 },
  total: { fontWeight: "bold", fontSize: 18, textAlign: "right", marginTop: 12, color: "#e94560" },
  actions: { display: "flex", gap: 12, marginTop: 24, justifyContent: "center" },
  btn: { padding: "10px 20px", background: "#e94560", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 14 },
  btnOutline: { padding: "10px 20px", background: "#fff", color: "#1a1a2e", border: "1px solid #1a1a2e", borderRadius: 4, cursor: "pointer", fontSize: 14 },
};

export default ConfirmationPage;
