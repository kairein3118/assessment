import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import toast from "react-hot-toast";
import './ProductCard.css';


const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] || ""
  );

  const handleAddToCart = () => {
    dispatch(addCart({ ...product, selectedVariant }));
    toast.success("Added to cart!");
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3 className="product-title">{product.title}</h3>
      <p className="product-price">${product.price.toFixed(2)}</p>

      {product.variants && product.variants.length > 0 ? (
        <select
          value={selectedVariant}
          onChange={(e) => setSelectedVariant(e.target.value)}
          className="variant-select"
        >
          {product.variants.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      ) : (
        <span className="variant-label">One Size</span>
      )}

      {product.available ? (
        <button className="add-btn" onClick={handleAddToCart}>
          Add to Cart
        </button>
      ) : (
        <button className="out-of-stock" disabled>
          Out of Stock
        </button>
      )}
    </div>
  );
};

export default ProductCard;
