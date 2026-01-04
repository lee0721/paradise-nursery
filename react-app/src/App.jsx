import React, { useState } from "react";
import AboutUs from "./AboutUs";
import Navbar from "./Navbar";
import "./App.css";

const App = () => {
  const [showProductList, setShowProductList] = useState(false);

  return (
    <div>
      <Navbar cartCount={0} />
      <section className="hero background-image">
        <div className="hero-content">
          <p className="eyebrow">Indoor Plant Boutique</p>
          <h1>Welcome to Paradise Nursery</h1>
          <p>
            Discover handpicked houseplants, simple care tips, and fast delivery. Build your indoor oasis with
            plants that thrive in every corner.
          </p>
          <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
            <button className="button primary" onClick={() => setShowProductList(true)}>
              Get Started
            </button>
            <a className="button" href="#about">Learn More</a>
          </div>
          {showProductList && (
            <p style={{ marginTop: "10px" }}>
              Product list ready — navigate to the Plants page to continue.
            </p>
          )}
        </div>
      </section>
      <AboutUs />
    </div>
  );
};

export default App;
