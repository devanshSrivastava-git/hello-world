import React from "react";
import { useCart } from "../context/CartContext";

const ProductCard = ({ product, onClick }) => {
  const { addItem, cart } = useCart();
  const inCart = cart.find(i => i.productId === product.id);

  return (
    <div style={styles.card}>
      <img src={product.image} alt={product.name} style={styles.img} onClick={() => onClick(product.id)} />
      <div style={styles.body}>
        <span style={styles.category}>{product.category}</span>
        <h3 style={styles.name} onClick={() => onClick(product.id)}>{product.name}</h3>
        <p style={styles.desc}>{product.description}</p>
        <div style={styles.footer}>
          <span style={styles.price}>${product.price.toFixed(2)}</span>
          <span style={product.stock > 0 ? styles.inStock : styles.outStock}>
            {product.stock > 0 ? `${product.stock} left` : "Out of stock"}
          </span>
        </div>
        <button
          style={{ ...styles.btn, ...(inCart ? styles.btnAdded : {}) }}
          disabled={product.stock === 0}
          onClick={() => addItem(product)}
        >
          {inCart ? "✓ In Cart" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

const styles = {
  card: { border: "1px solid #ddd", borderRadius: 8, overflow: "hidden", background: "#fff", display: "flex", flexDirection: "column" },
  img: { width: "100%", height: 160, objectFit: "cover", cursor: "pointer" },
  body: { padding: 14, display: "flex", flexDirection: "column", gap: 6, flex: 1 },
  category: { fontSize: 11, textTransform: "uppercase", color: "#888", letterSpacing: 1 },
  name: { margin: 0, fontSize: 16, cursor: "pointer", color: "#1a1a2e" },
  desc: { margin: 0, fontSize: 13, color: "#666", flex: 1 },
  footer: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  price: { fontWeight: "bold", fontSize: 18, color: "#e94560" },
  inStock: { fontSize: 12, color: "#27ae60" },
  outStock: { fontSize: 12, color: "#e74c3c" },
  btn: { padding: "8px 0", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 14 },
  btnAdded: { background: "#27ae60" },
};

export default ProductCard;
