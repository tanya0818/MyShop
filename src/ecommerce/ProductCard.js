// src/ecommerce/ProductCard.js
import React from 'react';

export default function ProductCard({ product }) {
  const discountedPrice = (product.price - (product.price * product.discount / 100)).toFixed(2);

  return (
    <div className="col">
      <div className="card h-100">
        <img src={product.image} alt={product.name} className="card-img-top" />

        <div className="card-body">
          <h6 className="card-title mb-1">{product.name}</h6>
          <div className="text-muted small mb-2">{product.brand}</div>
          <div>
            <strong>₹{discountedPrice}</strong>
            <span className="text-muted text-decoration-line-through ms-2">₹{product.price}</span>
            <span className="text-success ms-2">{product.discount}% off</span>
          </div>
          <div className="mt-1 text-warning small">
            {'★'.repeat(Math.floor(product.rating))}
            <span className="text-muted ms-2">({product.total_ratings})</span>
          </div>
        </div>
      </div>
    </div>
  );
}
