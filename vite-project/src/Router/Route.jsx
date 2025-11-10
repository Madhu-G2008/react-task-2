import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage from "../pages/Login";
import ProductsPage from "../pages/Product";
import CartPage from "../pages/Cart";

function RouterApp() {
  const [cart, setCart] = React.useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/products"
          element={<ProductsPage cart={cart} addToCart={addToCart} />}
        />
        <Route
          path="/cart"
          element={<CartPage cart={cart} clearCart={clearCart} />}
        />
      </Routes>
    </Router>
  );
}

export default RouterApp;
