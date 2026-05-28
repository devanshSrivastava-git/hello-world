import React, { useEffect, useState } from "react";
import { fetchProduct } from "../api";
import { useCart } from "../context/CartContext";

const ProductPage = ({ productId, setPage }) => {
  const [product, setProduct] = useState(null);
  const { addItem, cart } = useCart();
  const inCart = cart.find(i => i.productId === productId);

  useEffect(() => {
    fetchProduct(productId).then(setProduct);
  }, [productId]);

  if (!product) return <p style={{ padding: 40, textAlign: "center" }}>Loading...</p>;

  return (
    <div style={styles.page}>
      <button style={styles.back} onClick={() => setPage("home")}>← Back to Products</button>
      <div style={styles.container}>
        <img src={product.image} alt={product.name} style={styles.img} />
        <div style={styles.info}>
          <span style={styles.category}>{product.category}</span>
          <h2 style={styles.name}>{product.name}</h2>
          <p style={styles.desc}>{product.description}</p>
          <p style={styles.price}>${product.price.toFixed(2)}</p>
          <p style={product.stock > 0 ? styles.inStock : styles.outStock}>
            {product.stock > 0 ? `${product.stock} items in stock` : "Out of stock"}
          </p>
          <div style={styles.actions}>
            <button
              style={{ ...styles.btn, ...(inCart ? styles.btnAdded : {}) }}
              disabled={product.stock === 0}
              onClick={() => addItem(product)}
            >
              {inCart ? "✓ Added to Cart" : "Add to Cart"}
            </button>
            <button style={styles.cartBtn} onClick={() => setPage("cart")}>Go to Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { padding: "24px 32px", maxWidth: 900, margin: "0 auto" },
  back: { background: "none", border: "none", cursor: "pointer", color: "#e94560", fontSize: 15, marginBottom: 20, padding: 0 },
  container: { display: "flex", gap: 32, flexWrap: "wrap" },
  img: { width: 320, height: 240, objectFit: "cover", borderRadius: 8, border: "1px solid #ddd" },
  info: { flex: 1, minWidth: 240, display: "flex", flexDirection: "column", gap: 10 },
  category: { fontSize: 12, textTransform: "uppercase", color: "#888", letterSpacing: 1 },
  name: { margin: 0, fontSize: 26, color: "#1a1a2e" },
  desc: { color: "#555", lineHeight: 1.6 },
  price: { fontSize: 28, fontWeight: "bold", color: "#e94560", margin: 0 },
  inStock: { color: "#27ae60", fontSize: 14 },
  outStock: { color: "#e74c3c", fontSize: 14 },
  actions: { display: "flex", gap: 12, marginTop: 8 },
  btn: { padding: "10px 20px", background: "#1a1a2e", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 15 },
  btnAdded: { background: "#27ae60" },
  cartBtn: { padding: "10px 20px", background: "#e94560", color: "#fff", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 15 },
};

export default ProductPage;
