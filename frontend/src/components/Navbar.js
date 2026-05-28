import React from "react";
import { useCart } from "../context/CartContext";

const Navbar = ({ page, setPage }) => {
  const { count } = useCart();
  return (
    <nav style={styles.nav}>
      <span style={styles.logo} onClick={() => setPage("home")}>🛒 ShopEasy</span>
      <div style={styles.links}>
        <button style={styles.link} onClick={() => setPage("home")}>Products</button>
        <button style={styles.link} onClick={() => setPage("orders")}>My Orders</button>
        <button style={{ ...styles.link, ...styles.cartBtn }} onClick={() => setPage("cart")}>
          Cart {count > 0 && <span style={styles.badge}>{count}</span>}
        </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 24px", background: "#1a1a2e", color: "#fff" },
  logo: { fontSize: 20, fontWeight: "bold", cursor: "pointer" },
  links: { display: "flex", gap: 12 },
  link: { background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: 15, padding: "6px 12px", borderRadius: 4 },
  cartBtn: { background: "#e94560", fontWeight: "bold" },
  badge: { background: "#fff", color: "#e94560", borderRadius: "50%", padding: "1px 6px", marginLeft: 6, fontSize: 12 },
};

export default Navbar;
