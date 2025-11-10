import React from "react";
import { useNavigate } from "react-router-dom";

function CartPage({ cart = [], clearCart }) {
  const navigate = useNavigate();

  const handleBuyNow = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const method = prompt("Enter Payment Method (Cash / Card / GPay)");
    if (method) {
      alert(`Your order is placed successfully using ${method}!`);
      clearCart?.();
      navigate("/Products ");
    } else {
      alert("Payment method not entered!");
    }
  };

  return (
    <div>
      <h1>Your Cart</h1>
      <button onClick={() => navigate("/products")}>Back to Products</button>
      <br />
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>
                {item.name} — ₹{item.price}
              </li>
            ))}
          </ul>
          <p>
            <b>
              Total: ₹{cart.reduce((total, item) => total + item.price, 0)}
            </b>
          </p>
          <button onClick={handleBuyNow}>Buy Now</button>
        </div>
      )}
    </div>
  );
}

export default CartPage;
