import React from "react";
import { useNavigate } from "react-router-dom";

function ProductsPage({ cart = [], addToCart }) {
  const navigate = useNavigate();

  // Product list
  const products = [
    { id: 1, name: "iPhone 15", price: 120000, category: "Mobile" },
    { id: 2, name: "Samsung S24", price: 90000, category: "Mobile" },
    { id: 3, name: "OnePlus 12", price: 75000, category: "Mobile" },
    { id: 4, name: "Google Pixel 9", price: 95000, category: "Mobile" },
    { id: 5, name: "MacBook Pro", price: 200000, category: "Laptop" },
    { id: 6, name: "HP Pavilion", price: 70000, category: "Laptop" },
    { id: 7, name: "Dell XPS", price: 150000, category: "Laptop" },
    { id: 8, name: "ASUS ROG", price: 180000, category: "Laptop" },
  ];

  return (
    <div>
      <h1>Product Store</h1>

      {/* Cart Button */}
      <button onClick={() => navigate("/cart")}>
         Cart ({cart.length})
      </button>

      {/* Mobiles Section */}
      <h2>Mobiles</h2>
      {products
        .filter((p) => p.category === "Mobile")
        .map((p) => (
          <div key={p.id}>
            <p>
              {p.name} — ₹{p.price}
            </p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}

      {/* Laptops Section */}
      <h2>Laptops</h2>
      {products
        .filter((p) => p.category === "Laptop")
        .map((p) => (
          <div key={p.id}>
            <p>
              {p.name} — ₹{p.price}
            </p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
    </div>
  );
}

export default ProductsPage;
