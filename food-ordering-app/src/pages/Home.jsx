
import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

const bestSellers = [
  {
    name: "Chicken Roll",
    price: "₹103.00",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400",
  },
  {
    name: "Veg Curry",
    price: "₹50.00",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400",
  },
  {
    name: "Salad",
    price: "₹12.99",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400",
  },
  {
    name: "Fruit Bowl",
    price: "₹58.20",
    image:
      "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=400",
  },
];

const popularItems = [
  {
    name: "Strawberry Shake",
    date: "29 Nov, 01:20 pm",
    price: "₹20.00",
    items: "2 items",
    image:
      "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400",
  },
  {
    name: "Chicken Burger",
    date: "17 Oct, 01:20 pm",
    price: "₹20.00",
    items: "1 item",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  },
];

function Home() {
  const navigate = useNavigate();

  const openProduct = (item) => {
    navigate("/product", {
      state: {
        name: item.name,
        image: item.image,
        price: 14,
      },
    });
  };

  return (
    <div className="home-container">
      {/* Status Bar */}
      <div className="status-bar">
        <span>9:41</span>
        <span>● ▰ ▴</span>
      </div>

      {/* Location */}
      <header className="location-header">
        <p>Current Locations</p>
        <h4>Model Town, New Delhi</h4>
      </header>

      {/* Search */}
      <div className="search-row">
        <input type="text" placeholder="Search food..." />
        <button className="food-action" aria-label="Food options">
          ✂
        </button>
        <button className="offer-action" aria-label="Offers">
          ▣
        </button>
      </div>

      {/* Best Sellers */}
      <section className="best-seller-section">
        <h3>Best Seller</h3>

        <div className="best-seller-list">
          {bestSellers.map((item, index) => (
            <div className="seller-card" key={index}>
              <img src={item.image} alt={item.name} />
              <span>{item.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promo-banner">
        <div className="promo-text">
          <p>
            Experience our
            <br />
            delicious new dish
          </p>
          <h2>30% OFF</h2>
        </div>

        <img
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
          alt="Delicious pizza"
        />
      </section>

      {/* Popular Items */}
      <section className="popular-section">
        <h3>Popular Items</h3>

        <div className="popular-list">
          {popularItems.map((item, index) => (
            <div
              className="popular-card"
              key={index}
              onClick={() => openProduct(item)}
            >
              <img
                src={item.image}
                alt={item.name}
                className="popular-image"
              />

              <div className="popular-details">
                <h4>{item.name}</h4>
                <p>{item.date}</p>

                <div className="order-actions">
                  <button
                    onClick={(e) => e.stopPropagation()}
                  >
                    Cancel Order
                  </button>

                  <button
                    onClick={(e) => e.stopPropagation()}
                  >
                    Track Driver
                  </button>
                </div>
              </div>

              <div className="popular-price">
                <strong>{item.price}</strong>
                <span>{item.items}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;



