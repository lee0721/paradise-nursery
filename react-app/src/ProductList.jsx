import React, { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "./Navbar";
import { addItem, selectItems, selectCount } from "./CartSlice";
import "./App.css";

const plantData = [
  { id: "monstera", name: "Monstera", price: 42, category: "Tropical", img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=80" },
  { id: "snake", name: "Snake Plant", price: 28, category: "Low Light", img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=600&q=80" },
  { id: "zz", name: "ZZ Plant", price: 32, category: "Low Light", img: "https://images.unsplash.com/photo-1504198458649-3128b932f49b?auto=format&fit=crop&w=600&q=80" },
  { id: "pilea", name: "Pilea", price: 24, category: "Tabletop", img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=60" },
  { id: "fiddle", name: "Fiddle Leaf Fig", price: 58, category: "Statement", img: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=600&q=50" },
  { id: "calathea", name: "Calathea", price: 30, category: "Tropical", img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80" },
];

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectItems);
  const cartCount = useSelector(selectCount);
  const [addedToCart, setAddedToCart] = useState({});

  const grouped = useMemo(() => {
    return plantData.reduce((acc, plant) => {
      acc[plant.category] = acc[plant.category] || [];
      acc[plant.category].push(plant);
      return acc;
    }, {});
  }, []);

  const handleAdd = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  return (
    <div>
      <Navbar cartCount={cartCount} />
      <header className="section">
        <p className="eyebrow">Browse</p>
        <h1>Houseplants for every corner</h1>
        <p>Grouped by light needs and placement. Add your favorites to the cart.</p>
      </header>

      {Object.entries(grouped).map(([category, items]) => (
        <section className="section" key={category}>
          <h2>{category}</h2>
          <div className="grid">
            {items.map((plant) => {
              const disabled = addedToCart[plant.name];
              return (
                <article className="card" key={plant.id}>
                  <img className="product-thumb" src={plant.img} alt={plant.name} />
                  <div className="product-meta">
                    <h3>{plant.name}</h3>
                    <span>${plant.price}</span>
                  </div>
                  <span className="tag">{plant.category}</span>
                  <button
                    className="button primary"
                    onClick={() => handleAdd(plant)}
                    disabled={disabled}
                  >
                    {disabled ? "Added to Cart" : "Add to Cart"}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

export default ProductList;
