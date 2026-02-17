import React from "react";
import { Link } from "react-router-dom";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`}>
      <img src={product.thumbnail} alt={product.title} />
      <h3>{product.title}</h3>
      
      <p className="category">{product.category}</p>
      <div className="footerp">
        <p className="price">${product.price}</p>
        <p className="rating">⭐{product.rating}</p>
      </div>
      </Link>
    </div>
  );
};

export default ProductCard;