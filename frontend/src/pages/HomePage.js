import React, { useEffect, useState } from "react";
import { fetchProducts, fetchCategories } from "../api";
import ProductCard from "../components/ProductCard";

const HomePage = ({ setPage, setProductId }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchProducts(category, search)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, [category, search]);

  const openProduct = (id) => {
    setProductId(id);
    setPage("product");
  };

  return (
    <div style={styles.page}>
      <h2 style={styles.heading}>All Products</h2>
      <div style={styles.controls}>
        <input
          style={styles.search}
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div style={styles.categories}>
          {categories.map(c => (
            <button
              key={c}
              style={{ ...styles.catBtn, ...(category === c ? styles.catActive : {}) }}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      {loading ? (
        <p style={{ textAlign: "center", padding: 40 }}>Loading...</p>
      ) : products.length === 0 ? (
        <p style={{ textAlign: "center", padding: 40 }}>No products found.</p>
      ) : (
        <div style={styles.grid}>
          {products.map(p => (
            <ProductCard key={p.id} product={p} onClick={openProduct} />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  page: { padding: "24px 32px", maxWidth: 1100, margin: "0 auto" },
  heading: { marginBottom: 16, color: "#1a1a2e" },
  controls: { display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 },
  search: { padding: "10px 14px", border: "1px solid #ccc", borderRadius: 4, fontSize: 14, maxWidth: 400 },
  categories: { display: "flex", gap: 8, flexWrap: "wrap" },
  catBtn: { padding: "6px 14px", border: "1px solid #ccc", borderRadius: 20, background: "#fff", cursor: "pointer", fontSize: 13 },
  catActive: { background: "#1a1a2e", color: "#fff", borderColor: "#1a1a2e" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 },
};

export default HomePage;
