import React, { useEffect, useState } from "react";
import { fetchOrders } from "../api";

const OrdersPage = ({ setPage }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>All Orders</h2>
      {loading ? (
        <p style={{ textAlign: "center", padding: 40 }}>Loading...</p>
      ) : orders.length === 0 ? (
        <div style={{ textAlign: "center", padding: 60 }}>
          <p>No orders yet.</p>
          <button style={styles.btn} onClick={() => setPage("home")}>Start Shopping</button>
        </div>
      ) : (
        <div style={styles.list}>
          {[...orders].reverse().map(order => (
            <div key={order.id} style={styles.card}>
              <div style={styles.cardHeader}>
                <div>
                  <span style={styles.orderId}>#{order.id.slice(0, 8).toUpperCase()}</span>
                  <span style={styles.date}>{new Date(order.createdAt).toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "numeric" })}</span>
                </div>
                <span style={styles.status}>{order.status}</span>
              </div>
              <div style={styles.customer}>
                <strong>{order.customer.name}</strong> · {order.customer.email}
              </div>
              <div style={styles.items}>
                {order.items.map((item, i) => (
                  <span key={i} style={styles.itemTag}>{item.name} × {item.quantity}</span>
                ))}
              </div>
              <div style={styles.cardFooter}>
                <span>Delivery: {order.customer.address}</span>
                <span style={styles.total}>₹ ${order.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  page: { padding: "24px 32px", maxWidth: 800, margin: "0 auto" },
  heading: { marginBottom: 20, color: "#1a1a2e" },
  btn: { padding: "10px 24px", background: "#e94560", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 15 },
  list: { display: "flex", flexDirection: "column", gap: 16 },
  card: { background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 16 },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  orderId: { fontFamily: "monospace", fontWeight: "bold", color: "#1a1a2e", marginRight: 12 },
  date: { fontSize: 13, color: "#888" },
  status: { background: "#d5f5e3", color: "#1e8449", padding: "3px 10px", borderRadius: 12, fontSize: 12 },
  customer: { fontSize: 14, color: "#555", marginBottom: 8 },
  items: { display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 },
  itemTag: { background: "#f0f0f0", padding: "3px 10px", borderRadius: 12, fontSize: 12, color: "#333" },
  cardFooter: { display: "flex", justifyContent: "space-between", fontSize: 13, color: "#666", borderTop: "1px solid #eee", paddingTop: 10 },
  total: { fontWeight: "bold", color: "#e94560", fontSize: 16 },
};

export default OrdersPage;
