import React, { useState } from 'react';
import { X, CreditCard, Landmark, Truck, CheckCircle2, Lock } from 'lucide-react';

export default function CheckoutForm({ isOpen, onClose, cartTotal, onOrderSuccess }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    pincode: '',
    paymentMethod: 'card' // default
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  // Format currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Field validation
  const validateField = (name, value) => {
    let errorMsg = '';
    
    switch (name) {
      case 'fullName':
        if (!value.trim()) errorMsg = 'Full Name is required';
        break;
      case 'email':
        if (!value.trim()) {
          errorMsg = 'Email Address is required';
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          errorMsg = 'Please enter a valid email address';
        }
        break;
      case 'phone':
        if (!value.trim()) {
          errorMsg = 'Phone Number is required';
        } else if (!/^\d{10}$/.test(value.replace(/[- ]/g, ''))) {
          errorMsg = 'Phone number must be exactly 10 digits';
        }
        break;
      case 'address':
        if (!value.trim()) errorMsg = 'Shipping Address is required';
        break;
      case 'city':
        if (!value.trim()) errorMsg = 'City is required';
        break;
      case 'pincode':
        if (!value.trim()) {
          errorMsg = 'Pincode is required';
        } else if (!/^\d{6}$/.test(value.trim())) {
          errorMsg = 'Pincode must be exactly 6 digits';
        }
        break;
      default:
        break;
    }
    
    return errorMsg;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error inline as user types
    const errorMsg = validateField(name, value);
    setErrors(prev => ({
      ...prev,
      [name]: errorMsg
    }));
  };

  const handlePaymentSelect = (method) => {
    setFormData(prev => ({ ...prev, paymentMethod: method }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Run validation across all fields
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const errorMsg = validateField(key, formData[key]);
      if (errorMsg) {
        newErrors[key] = errorMsg;
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      // Focus on first input with error
      const firstErrorField = Object.keys(newErrors)[0];
      const element = document.getElementsByName(firstErrorField)[0];
      if (element) element.focus();
      return;
    }

    // Success state
    const generatedId = 'SH-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    onOrderSuccess(); // Reset cart state
    onClose(); // Close checkout modal
    setShowSuccess(false);
  };

  return (
    <div className="detail-modal-backdrop" onClick={onClose}>
      {showSuccess ? (
        /* Success Confirmation Screen */
        <div 
          className="success-modal-container" 
          onClick={(e) => e.stopPropagation()}
          id="checkout-success-view"
        >
          <div className="success-icon-wrapper" style={{ background: '#f8fafc', border: '1px solid var(--border-color)', color: 'var(--success-color)' }}>
            <CheckCircle2 />
          </div>
          
          <h2 className="success-title">Order Confirmed!</h2>
          
          <p className="success-msg">
            Hi <strong>{formData.fullName}</strong>, thank you for shopping with <strong>Shopper</strong>. 
            Your payment of <strong>{formatPrice(cartTotal)}</strong> via <strong>{formData.paymentMethod.toUpperCase()}</strong> was processed successfully.
          </p>
          
          <div className="success-order-id">
            ORDER ID: {orderId}
          </div>
          
          <p style={{ fontSize: '0.85rem', color: 'var(--text-light)' }}>
            A confirmation receipt and tracking updates have been sent to {formData.email}.
          </p>
          
          <button 
            id="btn-success-continue"
            className="btn-success-close" 
            onClick={handleSuccessClose}
            style={{ background: 'var(--text-main)' }}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        /* Checkout Form screen */
        <div 
          className="checkout-modal-container" 
          onClick={(e) => e.stopPropagation()}
          id="checkout-form-view"
        >
          <div className="checkout-modal-header">
            <h2>Secure Checkout</h2>
            <button className="btn-sidebar-close" onClick={onClose} aria-label="Close checkout">
              <X size={20} />
            </button>
          </div>

          <form className="checkout-form" onSubmit={handleSubmit} id="checkout-form">
            {/* Full Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">Full Name</label>
              <input 
                type="text" 
                name="fullName"
                id="fullName-input"
                className={`form-input ${errors.fullName ? 'error' : ''}`}
                placeholder="Jane Doe"
                value={formData.fullName}
                onChange={handleChange}
              />
              {errors.fullName && <span className="form-error-msg">{errors.fullName}</span>}
            </div>

            {/* Email Address & Phone Number */}
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  id="email-input"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="jane.doe@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && <span className="form-error-msg">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  id="phone-input"
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  placeholder="9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                />
                {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="form-group">
              <label className="form-label" htmlFor="address">Shipping Address</label>
              <input 
                type="text" 
                name="address"
                id="address-input"
                className={`form-input ${errors.address ? 'error' : ''}`}
                placeholder="Apartment, Suite, Street name"
                value={formData.address}
                onChange={handleChange}
              />
              {errors.address && <span className="form-error-msg">{errors.address}</span>}
            </div>

            {/* City & Pincode */}
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="city">City</label>
                <input 
                  type="text" 
                  name="city"
                  id="city-input"
                  className={`form-input ${errors.city ? 'error' : ''}`}
                  placeholder="Mumbai"
                  value={formData.city}
                  onChange={handleChange}
                />
                {errors.city && <span className="form-error-msg">{errors.city}</span>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="pincode">Pincode</label>
                <input 
                  type="text" 
                  name="pincode"
                  id="pincode-input"
                  className={`form-input ${errors.pincode ? 'error' : ''}`}
                  placeholder="400001"
                  value={formData.pincode}
                  onChange={handleChange}
                />
                {errors.pincode && <span className="form-error-msg">{errors.pincode}</span>}
              </div>
            </div>

            {/* Payment Method */}
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <div className="payment-methods-grid">
                <div 
                  className={`payment-method-card ${formData.paymentMethod === 'card' ? 'selected' : ''}`}
                  onClick={() => handlePaymentSelect('card')}
                >
                  <CreditCard />
                  <span className="payment-method-label">Card</span>
                </div>
                <div 
                  className={`payment-method-card ${formData.paymentMethod === 'upi' ? 'selected' : ''}`}
                  onClick={() => handlePaymentSelect('upi')}
                >
                  <Landmark />
                  <span className="payment-method-label">UPI</span>
                </div>
                <div 
                  className={`payment-method-card ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}
                  onClick={() => handlePaymentSelect('cod')}
                >
                  <Truck />
                  <span className="payment-method-label">C.O.D</span>
                </div>
              </div>
            </div>
          </form>

          {/* Footer */}
          <div className="checkout-modal-footer">
            <div className="checkout-total-info">
              <span className="checkout-total-label">Total to pay</span>
              <span className="checkout-total-val">{formatPrice(cartTotal)}</span>
            </div>
            <button 
              type="submit" 
              className="btn-submit-order" 
              onClick={handleSubmit}
              id="btn-submit-order"
              style={{ background: 'var(--text-main)' }}
            >
              <Lock size={16} />
              <span>Place Order</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
