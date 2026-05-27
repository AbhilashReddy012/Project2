import React from 'react';
import { X, Star, ShoppingBag } from 'lucide-react';

export default function ProductDetailsModal({ isOpen, onClose, product, onAddToCart }) {
  if (!isOpen || !product) return null;

  // Format currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = () => {
    onAddToCart(product);
    onClose();
  };

  return (
    <div className="detail-modal-backdrop" onClick={onClose}>
      <div className="detail-modal-container" onClick={(e) => e.stopPropagation()} id="product-details-modal">
        {/* Close Button */}
        <button className="btn-modal-close" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {/* Gallery/Image section */}
        <div className="detail-modal-gallery">
          <span className="product-card-category" style={{ top: '1.5rem', left: '1.5rem' }}>
            {product.category}
          </span>
          <img 
            src={product.image} 
            alt={product.title} 
            className="detail-modal-image"
          />
        </div>

        {/* Details Information */}
        <div className="detail-modal-info">
          <div>
            <span className="detail-modal-category">{product.category}</span>
            <h2 className="detail-modal-title" style={{ marginTop: '0.5rem' }}>{product.title}</h2>
          </div>

          <div className="detail-modal-rating-price" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.35rem', paddingBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', width: '100%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span className="detail-modal-price" style={{ fontSize: '1.75rem', fontWeight: 850, color: 'var(--text-main)' }}>
                {formatPrice(product.price)}
              </span>
              <span style={{ backgroundColor: 'var(--success-color)', color: 'white', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                {product.discountPercent}% OFF
              </span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-light)', textDecoration: 'line-through' }}>
                MRP {formatPrice(product.originalPrice)}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                (Inclusive of all taxes)
              </span>
            </div>

            <div className="detail-modal-rating" style={{ marginTop: '0.5rem' }}>
              <Star size={16} fill="#eab308" stroke="#eab308" />
              <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{product.rating}</span>
              <span style={{ color: 'var(--text-light)' }}>
                ({product.reviewsCount} reviews)
              </span>
            </div>
          </div>

          {/* Description */}
          <div>
            <span className="detail-modal-desc-title">Description</span>
            <p className="detail-modal-desc" style={{ marginTop: '0.25rem' }}>
              {product.description || 'Experience ultimate convenience and premium style with this top-rated selection. Engineered for comfort and style, it brings together durability and aesthetic excellence to elevate your daily routine.'}
            </p>
          </div>

          {/* Technical Specifications */}
          <div>
            <span className="detail-modal-desc-title">Highlights</span>
            <ul className="detail-modal-desc" style={{ marginTop: '0.25rem', paddingLeft: '1.25rem' }}>
              <li>Premium quality material and build</li>
              <li>Engineered for everyday high performance</li>
              <li>Rated {product.rating} out of 5 by {product.reviewsCount} verified purchasers</li>
              <li>Eligible for free express delivery and returns</li>
            </ul>
          </div>

          {/* Add to Cart button */}
          <div className="detail-modal-actions">
            <button className="btn-modal-add-cart" onClick={handleAddToCart}>
              <ShoppingBag size={18} />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
