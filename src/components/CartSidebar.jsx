import React, { useState } from 'react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export default function CartSidebar({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onCheckout,
  onAddToCartById
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  if (!isOpen) return null;

  // Format currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Calculate cart metrics and price breakups
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  // Price breakups as requested by user
  const shippingCharges = 0; // FREE for all products
  const handlingCharges = cartSubtotal > 2000 || cartSubtotal === 0 ? 0 : 19; // FREE over 2000, else 19
  const packingCharges = 0; // FREE for all products
  const deliveryCharges = 0; // FREE for all products
  
  const totalCartValue = cartSubtotal + shippingCharges + handlingCharges + packingCharges + deliveryCharges;

  // Drag and Drop event handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const productIdStr = e.dataTransfer.getData('text/plain');
    if (productIdStr) {
      const productId = Number(productIdStr);
      onAddToCartById(productId);
    }
  };

  return (
    <div className="cart-sidebar-backdrop" onClick={onClose}>
      <div className="cart-sidebar-container" onClick={(e) => e.stopPropagation()} id="cart-sidebar">
        
        {/* Header */}
        <div className="cart-sidebar-header">
          <h2>
            <ShoppingBag size={22} className="text-primary" />
            <span>Your Cart</span>
            {totalItemsCount > 0 && (
              <span className="cart-count-badge" style={{ fontSize: '0.8rem', padding: '0 8px' }}>
                {totalItemsCount}
              </span>
            )}
          </h2>
          <button className="btn-sidebar-close" onClick={onClose} aria-label="Close cart">
            <X size={24} />
          </button>
        </div>

        {/* Drag and Drop Zone Area */}
        <div 
          className={`cart-drop-zone ${isDragOver ? 'drag-over' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          id="cart-drop-target"
        >
          <ShoppingBag size={32} />
          {isDragOver ? (
            <p><strong>Release to drop product in cart!</strong></p>
          ) : (
            <p>Drag & drop products here to add them to your cart</p>
          )}
        </div>

        {/* Scrollable Cart List */}
        <div className="cart-sidebar-content">
          {cartItems.length === 0 ? (
            <div style={{ textAlignment: 'center', padding: '3rem 1.5rem', color: 'var(--text-muted)', textAlign: 'center' }}>
              <p>Your cart is empty.</p>
              <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>Browse our catalog and add or drag items here.</p>
            </div>
          ) : (
            <div className="cart-items-list">
              {cartItems.map((item) => (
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
                      <span className="cart-item-price">{formatPrice(item.price * item.quantity)}</span>
                      
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        {/* Quantity controls */}
                        <div className="quantity-controller">
                          <button 
                            className="btn-qty" 
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="qty-val">{item.quantity}</span>
                          <button 
                            className="btn-qty" 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Remove button */}
                        <button 
                          className="btn-cart-remove" 
                          onClick={() => onRemoveItem(item.id)}
                          aria-label="Remove item"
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

        {/* Total Cost Summary Section with Detailed Price Breakups */}
        {cartItems.length > 0 && (
          <div className="cart-summary">
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(cartSubtotal)}</span>
            </div>
            
            {/* Price Breakups requested by user */}
            <div className="cart-summary-row" style={{ fontSize: '0.85rem' }}>
              <span>Shipping Charges</span>
              <span style={{ color: 'var(--success-color)', fontWeight: 600 }}>FREE</span>
            </div>
            <div className="cart-summary-row" style={{ fontSize: '0.85rem' }}>
              <span>Handling Charges</span>
              <span>{handlingCharges === 0 ? 'FREE' : formatPrice(handlingCharges)}</span>
            </div>
            <div className="cart-summary-row" style={{ fontSize: '0.85rem' }}>
              <span>Packing Charges</span>
              <span style={{ color: 'var(--success-color)', fontWeight: 600 }}>FREE</span>
            </div>
            <div className="cart-summary-row" style={{ fontSize: '0.85rem' }}>
              <span>Delivery Charges</span>
              <span style={{ color: 'var(--success-color)', fontWeight: 600 }}>FREE</span>
            </div>
            
            {handlingCharges > 0 && (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'right', marginTop: '-0.5rem' }}>
                Add {formatPrice(2000 - cartSubtotal)} more for FREE Handling
              </div>
            )}
            
            <div className="cart-summary-row total" style={{ marginTop: '0.5rem' }}>
              <span>Total Amount</span>
              <span>{formatPrice(totalCartValue)}</span>
            </div>

            <button className="btn-checkout" onClick={onCheckout} id="btn-cart-checkout">
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
