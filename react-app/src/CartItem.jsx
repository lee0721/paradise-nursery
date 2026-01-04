import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./Navbar";
import { removeItem, selectItems, selectCount, selectTotal, updateQuantity } from "./CartSlice";
import "./App.css";

const calculateTotalAmount = (items) => items.reduce((sum, item) => sum + item.quantity * item.price, 0);

const CartItem = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const totalCount = useSelector(selectCount);
  const totalCost = calculateTotalAmount(items);

  const handleIncrement = (id, quantity) => dispatch(updateQuantity({ id, quantity: quantity + 1 }));
  const handleDecrement = (id, quantity) => dispatch(updateQuantity({ id, quantity: quantity - 1 }));
  const handleDelete = (id) => dispatch(removeItem(id));

  return (
    <div>
      <Navbar cartCount={totalCount} />
      <section className="section">
        <h1>Shopping Cart</h1>
        <div className="summary">
          <span className="pill">Total plants: {totalCount}</span>
          <span className="pill">Total cost: ${totalCost.toFixed(2)}</span>
        </div>

        <div className="cart-list">
          {items.map((item) => (
            <article className="cart-item" key={item.id}>
              <img className="cart-thumb" src={item.img} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>${item.price} each</p>
                <div className="qty-controls">
                  <button onClick={() => handleDecrement(item.id, item.quantity)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item.id, item.quantity)}>+</button>
                  <button className="button" onClick={() => handleDelete(item.id)}>Delete</button>
                </div>
              </div>
              <div style={{ fontWeight: 800 }}>${(item.quantity * item.price).toFixed(2)}</div>
            </article>
          ))}
          {!items.length && <p>Your cart is empty. Add some plants!</p>}
        </div>

        <div style={{ display: "flex", gap: "10px", marginTop: "14px" }}>
          <a className="button" href="/plants">Continue Shopping</a>
          <button className="button primary" onClick={() => alert("Coming Soon")}>Checkout</button>
        </div>
      </section>
    </div>
  );
};

export default CartItem;
