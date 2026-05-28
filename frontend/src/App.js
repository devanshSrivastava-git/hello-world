import React, { useState } from "react";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProductPage from "./pages/ProductPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import OrdersPage from "./pages/OrdersPage";

const App = () => {
  const [page, setPage] = useState("home");
  const [productId, setProductId] = useState(null);
  const [orderId, setOrderId] = useState(null);

  const renderPage = () => {
    switch (page) {
      case "home":       return <HomePage setPage={setPage} setProductId={setProductId} />;
      case "product":    return <ProductPage productId={productId} setPage={setPage} />;
      case "cart":       return <CartPage setPage={setPage} />;
      case "checkout":   return <CheckoutPage setPage={setPage} setOrderId={setOrderId} />;
      case "confirmation": return <ConfirmationPage orderId={orderId} setPage={setPage} />;
      case "orders":     return <OrdersPage setPage={setPage} />;
      default:           return <HomePage setPage={setPage} setProductId={setProductId} />;
    }
  };

  return (
    <CartProvider>
      <div style={{ minHeight: "100vh", background: "#f4f4f4", fontFamily: "sans-serif" }}>
        <Navbar page={page} setPage={setPage} />
        <main>{renderPage()}</main>
      </div>
    </CartProvider>
  );
};

export default App;
