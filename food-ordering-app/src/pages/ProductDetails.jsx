import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ProductDetails.css";
import { useLocation } from "react-router-dom";

function ProductDetails() {
  const navigate = useNavigate();
  const location = useLocation();

  const product = location.state || {
    name: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
    price: 14,
  };

  const [quantity, setQuantity] = useState(3);
  const [selectedPortion, setSelectedPortion] = useState("Family");

  const portions = [
    { name: "Personal", description: "4 Slices", price: 0 },
    { name: "Medium", description: "8 Slices", price: 3 },
    { name: "Familiar", description: "10 Slices", price: 6 },
    { name: "Jumbo", description: "12 Slices", price: 10 },
  ];

  const selectedPrice =
    portions.find((item) => item.name === selectedPortion)?.price || 0;

  const basePrice = 14;
  const totalPrice = (basePrice + selectedPrice) * quantity;

 
const handleAddToCart = () => {
  const existingCart = JSON.parse(
    localStorage.getItem("cart") || "[]"
  );

  const newItem = {
    id: product.name,
    name: product.name,
    image: product.image,
    quantity,
    portion: selectedPortion,
    price: totalPrice
  };

  const updatedCart = [
    ...existingCart,
    newItem
  ];

  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );

  alert("Product added to cart!");
};


  return (
    <div className="product-container">
      <div className="product-status">9:41</div>

      <button className="product-back" onClick={() => navigate("/home")}>
        ←
      </button>
      <h3>{product.name}</h3>

      <img className="product-image" src={product.image} alt={product.name} />

      <div className="product-info">
        <div className="product-price-row">
          <h2>₹{totalPrice.toFixed(2)}</h2>

          <div className="quantity-selector">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
              −
            </button>

            <span>{quantity}</span>

            <button onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
        </div>

        <h3>Lorem ipsum dolor sit amet</h3>

        <p className="product-description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore.
        </p>

        <h4 className="portion-heading">Personal portion</h4>

        <div className="portion-list">
          {portions.map((portion) => (
            <label className="portion-option" key={portion.name}>
              <div>
                <strong>{portion.name}</strong>
                <span>({portion.description})</span>
              </div>

              <div className="portion-right">
                <span>${portion.price.toFixed(2)}</span>

                <input
                  type="radio"
                  name="portion"
                  checked={selectedPortion === portion.name}
                  onChange={() => setSelectedPortion(portion.name)}
                />
              </div>
            </label>
          ))}
        </div>

        <button className="add-cart-button" onClick={handleAddToCart}>
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
