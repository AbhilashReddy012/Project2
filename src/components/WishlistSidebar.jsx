import React from 'react';
import { X, Heart, Trash2, ShoppingBag } from 'lucide-react';

export default function WishlistSidebar({ 
  isOpen, 
  onClose, 
  wishlistItems, 
  onRemoveFromWishlist, 
  onAddToCart 
}) {
  if (!isOpen) return null;

  // Format currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="cart-sidebar-backdrop" onClick={onClose}>
      <div className="cart-sidebar-container" onClick={(e) => e.stopPropagation()} id="wishlist-sidebar">
        
        {/* Header */}
        <div className="cart-sidebar-header">
          <h2>
            <Heart size={22} className="text-primary" fill="var(--error-color)" stroke="var(--error-color)" />
            <span>My Wishlist</span>
            {wishlistItems.length > 0 && (
              <span className="cart-count-badge" style={{ fontSize: '0.8rem', padding: '0 8px', backgroundColor: 'var(--error-color)' }}>
                {wishlistItems.length}
              </span>
            )}
          </h2>
          <button className="btn-sidebar-close" onClick={onClose} aria-label="Close wishlist">
            <X size={24} />
          </button>
        </div>

        {/* Wishlist Content */}
        <div className="cart-sidebar-content" style={{ padding: '1.5rem 0' }}>
          {wishlistItems.length === 0 ? (
            <div style={{ textAlignment: 'center', padding: '3rem 1.5rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              <Heart size={48} style={{ color: 'var(--text-light)', marginBottom: '1rem' }} />
              <p>Your wishlist is empty.</p>
              <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Browse our catalog and heart your favorite items.</p>
            </div>
          ) : (
            <div className="cart-items-list">
              {wishlistItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="cart-item-image"
                  />
                  
                  <div className="cart-item-details">
                    <div>
                      <h4 className="cart-item-title">{item.title}</h4>
                      <span className="cart-item-category">{item.category}</span>
                    </div>

                    <div className="cart-item-bottom">
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                          <span className="cart-item-price" style={{ fontSize: '0.95rem', fontWeight: 800 }}>{formatPrice(item.price)}</span>
                          <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--success-color)' }}>{item.discountPercent}% OFF</span>
                        </div>
                        <span style={{ fontSize: '0.7rem', color: 'var(--text-light)', textDecoration: 'line-through' }}>{formatPrice(item.originalPrice)}</span>
                      </div>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {/* Add to Cart button */}
                        <button 
                          className="btn-card-action"
                          onClick={() => {
                            onAddToCart(item);
                          }}
                          title="Add to Cart"
                          aria-label={`Add ${item.title} to cart`}
                          style={{ width: '2rem', height: '2rem' }}
                        >
                          <ShoppingBag size={14} />
                        </button>

                        {/* Remove button */}
                        <button 
                          className="btn-cart-remove" 
                          onClick={() => onRemoveFromWishlist(item.id)}
                          aria-label="Remove item from wishlist"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
