import React, { useState, useEffect } from 'react';
import { Star, Plus, Eye, Heart, Check, ShoppingBag } from 'lucide-react';

export default function ProductCard({ 
  product, 
  onAddToCart, 
  onOpenDetails, 
  isWishlisted, 
  onToggleWishlist,
  isInCart,
  onBuyNow,
  onDragStart,
  onDragEnd,
  onGoToCart
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [showTick, setShowTick] = useState(false);

  // Handle add to cart click with transitional checkmark state
  const handleAddClick = (e) => {
    e.stopPropagation();
    setShowTick(true);
    onAddToCart(product);
  };

  // Revert tick after 1.2 seconds
  useEffect(() => {
    if (showTick) {
      const timer = setTimeout(() => {
        setShowTick(false);
      }, 1200);
      return () => clearTimeout(timer);
    }
  }, [showTick]);

  // Format currency in Indian Rupees
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleDragStart = (e) => {
    setIsDragging(true);
    e.dataTransfer.setData('text/plain', String(product.id));
    e.dataTransfer.effectAllowed = 'copyMove';
    
    // Add dragging state to body for global styles
    document.body.classList.add('is-dragging-product');
    
    if (onDragStart) onDragStart();
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    document.body.classList.remove('is-dragging-product');
    
    if (onDragEnd) onDragEnd();
  };
  const getCardBgColor = (category) => {
    switch (category) {
      case 'electronics':
        return '#f0f7ff'; // soft light blue
      case 'mobiles':
        return '#ecfeff'; // soft light cyan
      case 'appliances':
        return '#f5f3ff'; // soft light purple
      case 'fashion':
        return '#fff1f2'; // soft light pink/rose
      case 'home':
        return '#f0fdf4'; // soft light sage green
      case 'furniture':
        return '#fafaf9'; // soft light stone/wood
      case 'sports':
        return '#fff5f5'; // soft light coral/red
      case 'beauty':
        return '#fdf2f8'; // soft light orchid/magenta
      case 'books':
        return '#fefbeb'; // soft light gold/yellow
      case 'toys':
        return '#f0fdfa'; // soft light teal
      case 'grocery':
        return '#ecfdf5'; // soft light mint green
      default:
        return '#ffffff';
    }
  };

  return (
    <div 
      className={`product-card ${isDragging ? 'dragging' : ''}`}
      draggable="true"
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      id={`product-card-${product.id}`}
      style={{ 
        position: 'relative',
        backgroundColor: getCardBgColor(product.category),
        border: '1px solid rgba(0, 102, 255, 0.05)'
      }}
    >
      {/* Wishlist Heart Overlay Icon */}
      <button
        className="wishlist-btn-overlay"
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(product);
        }}
        title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        aria-label={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        style={{
          position: 'absolute',
          top: '0.75rem',
          right: '0.75rem',
          zIndex: 10,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(4px)',
          border: '1px solid var(--border-color)',
          borderRadius: '50%',
          width: '2.25rem',
          height: '2.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-sm)',
          transition: 'all 0.2s ease',
          color: isWishlisted ? 'var(--error-color)' : 'var(--text-light)'
        }}
      >
        <Heart 
          size={16} 
          fill={isWishlisted ? "var(--error-color)" : "none"} 
          stroke={isWishlisted ? "var(--error-color)" : "currentColor"} 
        />
      </button>

      {/* Product Image and Category Tag */}
      <div className="product-card-image-wrapper" onClick={() => onOpenDetails(product)}>
        <img 
          src={product.image} 
          alt={product.title} 
          className="product-card-image"
          loading="lazy"
        />
        <span className="product-card-category">{product.category}</span>
      </div>

      {/* Product Info */}
      <div className="product-card-info">
        {/* Rating */}
        <div className="product-card-rating">
          <Star size={14} className="rating-star-icon" />
          <span>{product.rating}</span>
          <span style={{ color: 'var(--text-light)', marginLeft: '4px' }}>
            ({product.reviewsCount})
          </span>
        </div>

        {/* Title */}
        <h3 className="product-card-title" onClick={() => onOpenDetails(product)}>
          {product.title}
        </h3>

        {/* Features / Short Description */}
        <p 
          style={{ 
            fontSize: '0.78rem', 
            color: 'var(--text-muted)', 
            margin: '0.25rem 0 0.5rem 0', 
            lineHeight: '1.25rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            height: '2.5rem'
          }}
        >
          {product.description}
        </p>

        {/* Footer with Price and Dynamic Buttons */}
        <div className="product-card-footer" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', width: '100%', marginTop: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="product-card-price" style={{ fontSize: '1.2rem', fontWeight: 850, color: 'var(--text-main)' }}>
                  {formatPrice(product.price)}
                </span>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--success-color)' }}>
                  {product.discountPercent}% OFF
                </span>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', textDecoration: 'line-through' }}>
                {formatPrice(product.originalPrice)}
              </span>
            </div>
            
            <button 
              className="btn-card-action"
              onClick={() => onOpenDetails(product)}
              title="View Details"
              aria-label={`View details of ${product.title}`}
              style={{ width: '2rem', height: '2rem' }}
            >
              <Eye size={14} />
            </button>
          </div>

          {/* Side-by-Side Action Buttons: Add to Cart & Buy Now */}
          <div style={{ display: 'flex', gap: '0.5rem', width: '100%', marginTop: '0.25rem' }}>
            {showTick ? (
              <button 
                className="btn-product-state tick"
                disabled
              >
                <Check size={14} />
                <span>Added!</span>
              </button>
            ) : isInCart ? (
              <button 
                className="btn-product-state go-cart"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onGoToCart) onGoToCart();
                }}
              >
                <ShoppingBag size={12} />
                <span>Go to Cart</span>
              </button>
            ) : (
              <button 
                className="btn-product-state add-cart"
                onClick={handleAddClick}
              >
                <Plus size={12} />
                <span>Add to Cart</span>
              </button>
            )}

            <button 
              className="btn-product-state buy-now"
              onClick={(e) => {
                e.stopPropagation();
                onBuyNow(product);
              }}
            >
              <ShoppingBag size={12} />
              <span>Buy Now</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
