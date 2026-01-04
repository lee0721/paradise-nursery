import React from "react";

const Navbar = ({ cartCount = 0 }) => (
  <nav className="navbar">
    <div style={{ fontWeight: 800 }}>Paradise Nursery</div>
    <div className="nav-links">
      <a href="/">Home</a>
      <a href="/plants">Plants</a>
      <a href="/cart">Cart</a>
      <span className="cart-pill" aria-label="Cart items">🛒 {cartCount}</span>
    </div>
  </nav>
);

export default Navbar;
