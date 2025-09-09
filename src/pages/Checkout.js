import React from "react";

function Checkout({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={{ borderBottom: "1px solid #ccc", margin: "10px 0" }}>
              <h4>{item.name}</h4>
              <p>₹{item.price}</p>
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}
          <h3>Total: ₹{total}</h3>
          <button onClick={() => alert("Order placed successfully!")}>Place Order</button>
        </>
      )}
    </div>
  );
}

export default Checkout;
