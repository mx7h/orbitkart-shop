import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/product.css';

const ProductCard = ({ product }) => {
  return (
    <article className="product-card">
      <div className="product-media">
        <img src={product.imageUrl} alt="" className="product-image" loading="lazy" />
      </div>
      <div className="product-info">
        {product.category && <span className="product-category">{product.category}</span>}
        <h3>
          <Link to={`/product/${product._id}`} className="product-title-link">{product.name}</Link>
        </h3>
        <div className="product-footer">
          <p className="price">₹{Number(product.price).toFixed(2)}</p>
          <span className="product-cta" aria-hidden="true">View details →</span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
