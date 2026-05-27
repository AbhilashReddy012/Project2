import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  ShoppingBag, 
  CreditCard, 
  Check, 
  ChevronRight, 
  Trash2, 
  Plus, 
  Minus, 
  Truck, 
  Info, 
  ArrowLeft, 
  CheckCircle,
  Building,
  Smartphone,
  Wallet,
  ShieldCheck
} from 'lucide-react';
import { PRODUCTS_DB } from '../data/products';

export default function CheckoutPage({ 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem, 
  onClearCart,
  onGoBack, 
  onAddToCart 
}) {
  // Wizard steps: 'address' | 'order-details' | 'payment' | 'success'
  const [activeStep, setActiveStep] = useState('address');

  // Step 1: Address States
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [landmark, setLandmark] = useState('');
  const [addressError, setAddressError] = useState('');

  // Step 2: Order Details States
  const [isOpenBoxDelivery, setIsOpenBoxDelivery] = useState(false);

  // Step 3: Payment States
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(''); // 'upi' | 'emi' | 'netbanking' | 'card' | 'cod'
  const [selectedUpiApp, setSelectedUpiApp] = useState(''); // 'phonepe' | 'gpay' | 'paytm' | 'bhim'
  
  // Card Inputs
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardError, setCardError] = useState('');

  // Net banking State
  const [selectedBank, setSelectedBank] = useState('');

  // Enhanced Payment & Interactive States
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [processingMessage, setProcessingMessage] = useState('');
  const [countdown, setCountdown] = useState(5);
  const [isCardFocused, setIsCardFocused] = useState(false);

  // Success state details
  const [orderId, setOrderId] = useState('');

  // Helper: Format currency in Indian Rupees
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Manage UPI QR expiration countdown safely via useEffect to prevent duplicate background intervals
  useEffect(() => {
    let timer;
    if (activeStep === 'upi-qr') {
      setCountdown(299); // 4 minutes 59 seconds
      timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setActiveStep('payment');
            alert('UPI QR Code has expired. Please select the payment app to generate a new code.');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [activeStep]);


  // Helper: Get related/suggested products based on items in the cart
  const getSuggestedProducts = () => {
    if (cartItems.length === 0) return PRODUCTS_DB.slice(0, 4);
    
    // Extract categories in the cart
    const cartCategories = cartItems.map(item => item.category);
    
    // Find products in the same categories but not currently in the cart
    const suggested = PRODUCTS_DB.filter(
      p => cartCategories.includes(p.category) && !cartItems.some(c => c.id === p.id)
    );

    // If we don't have enough, fill with other items
    if (suggested.length < 4) {
      const additional = PRODUCTS_DB.filter(
        p => !cartItems.some(c => c.id === p.id) && !suggested.some(s => s.id === p.id)
      );
      return [...suggested, ...additional].slice(0, 4);
    }

    return suggested.slice(0, 4);
  };

  // Calculate pricing summary
  const cartSubtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = cartItems.reduce((acc, item) => acc + ((item.originalPrice - item.price) * item.quantity), 0);
  const deliveryCharge = 0; // Struck off ₹49 shipping is always FREE
  const openBoxCharge = isOpenBoxDelivery ? 19 : 0;
  const totalAmount = cartSubtotal + deliveryCharge + openBoxCharge;

  // Handle Address Submission
  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setAddressError('');

    if (!addressLine.trim() || !city.trim() || !state.trim() || !pincode.trim()) {
      setAddressError('Please fill in all the required address fields.');
      return;
    }

    if (pincode.length !== 6 || isNaN(pincode)) {
      setAddressError('Please enter a valid 6-digit postal code.');
      return;
    }

    setActiveStep('order-details');
  };

  // Handle Order Summary Confirmation
  const handleConfirmOrder = () => {
    setActiveStep('payment');
  };

  // Handle UPI Payment Instant click
  const handleUpiPay = (appName) => {
    setSelectedUpiApp(appName);
    setActiveStep('upi-qr');
  };

  // Handle Generic Payment Process (EMI, Bank, Card, COD)
  const handlePaymentSubmit = (e) => {
    if (e) e.preventDefault();
    setCardError('');

    if (selectedPaymentMethod === 'card') {
      if (!cardHolder.trim()) {
        setCardError('Cardholder Name is required.');
        return;
      }
      if (cardNumber.replace(/\s/g, '').length !== 16) {
        setCardError('Please enter a valid 16-digit card number.');
        return;
      }
      if (!cardExpiry.includes('/') || cardExpiry.length !== 5) {
        setCardError('Please enter expiry date in MM/YY format.');
        return;
      }
      if (cardCvv.length !== 3 || isNaN(cardCvv)) {
        setCardError('Please enter a valid 3-digit CVV.');
        return;
      }
    }

    if (selectedPaymentMethod === 'netbanking' && !selectedBank) {
      alert('Please select your preferred bank.');
      return;
    }

    // Enhance and simulate secure payment securing
    setIsProcessingPayment(true);
    setProcessingMessage('Processing Payment Securely...');
    
    setTimeout(() => {
      processSuccess();
    }, 2000);
  };

  const processSuccess = () => {
    setIsProcessingPayment(false);
    // Generate simulated order ID
    const randomId = 'OD' + Math.floor(1000000000 + Math.random() * 9000000000);
    setOrderId(randomId);
    setActiveStep('success');
    
    // Clear cart upon successful order
    setTimeout(() => {
      onClearCart();
    }, 500);
  };

  const getStepIndicatorStyle = (stepName) => {
    const stepsOrder = ['address', 'order-details', 'payment'];
    const activeIdx = stepsOrder.indexOf(activeStep === 'success' ? 'payment' : activeStep);
    const stepIdx = stepsOrder.indexOf(stepName);

    if (activeStep === stepName) {
      return {
        background: 'linear-gradient(135deg, #0051b3, #0066ff)',
        color: '#fff',
        borderColor: 'transparent',
        boxShadow: '0 6px 15px rgba(0, 102, 255, 0.3)'
      };
    } else if (stepIdx < activeIdx) {
      return {
        background: 'var(--success-color)',
        color: '#fff',
        borderColor: 'transparent'
      };
    } else {
      return {
        background: '#fff',
        color: 'var(--text-light)',
        borderColor: 'var(--border-color)'
      };
    }
  };

  return (
    <div style={{ padding: '1rem 0 3rem 0' }}>
      
      {/* Back Button */}
      {activeStep !== 'success' && (
        <button 
          onClick={onGoBack}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            fontWeight: 700,
            cursor: 'pointer',
            marginBottom: '1.5rem',
            padding: 0,
            fontSize: '0.9rem',
            transition: 'color 0.2s'
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--primary)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
        >
          <ArrowLeft size={16} />
          <span>Back to Shopping</span>
        </button>
      )}

      {/* 1. WIZARD STEP HEADER (Breadcrumb / Dotted Progress Bar) */}
      {activeStep !== 'success' && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          maxWidth: '850px',
          margin: '0 auto 2.5rem auto',
          padding: '1.5rem 2rem',
          backgroundColor: '#fff',
          borderRadius: '16px',
          border: '1px solid var(--border-color)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.02)'
        }}>
          {/* Step 1: Address */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '2.25rem',
              height: '2.25rem',
              borderRadius: '50%',
              border: '2px solid',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '0.9rem',
              transition: 'all 0.3s ease',
              ...getStepIndicatorStyle('address')
            }}>
              {['order-details', 'payment'].includes(activeStep) ? <Check size={16} strokeWidth={3} /> : '1'}
            </div>
            <span style={{ 
              fontWeight: 800, 
              fontSize: '0.9rem', 
              color: activeStep === 'address' ? 'var(--text-main)' : 'var(--text-light)' 
            }}>
              Address
            </span>
          </div>

          {/* Dotted separator 1 */}
          <div style={{
            flexGrow: 1,
            margin: '0 1.5rem',
            borderTop: '3px dotted var(--border-color)',
            height: 0
          }} />

          {/* Step 2: Order Details */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '2.25rem',
              height: '2.25rem',
              borderRadius: '50%',
              border: '2px solid',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '0.9rem',
              transition: 'all 0.3s ease',
              ...getStepIndicatorStyle('order-details')
            }}>
              {activeStep === 'payment' ? <Check size={16} strokeWidth={3} /> : '2'}
            </div>
            <span style={{ 
              fontWeight: 800, 
              fontSize: '0.9rem', 
              color: activeStep === 'order-details' ? 'var(--text-main)' : 'var(--text-light)' 
            }}>
              Order Details
            </span>
          </div>

          {/* Dotted separator 2 */}
          <div style={{
            flexGrow: 1,
            margin: '0 1.5rem',
            borderTop: '3px dotted var(--border-color)',
            height: 0
          }} />

          {/* Step 3: Payment */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{
              width: '2.25rem',
              height: '2.25rem',
              borderRadius: '50%',
              border: '2px solid',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '0.9rem',
              transition: 'all 0.3s ease',
              ...getStepIndicatorStyle('payment')
            }}>
              3
            </div>
            <span style={{ 
              fontWeight: 800, 
              fontSize: '0.9rem', 
              color: activeStep === 'payment' ? 'var(--text-main)' : 'var(--text-light)' 
            }}>
              Payment
            </span>
          </div>
        </div>
      )}

      {/* Empty Cart Condition */}
      {cartItems.length === 0 && activeStep !== 'success' && (
        <div style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          backgroundColor: '#fff',
          borderRadius: '16px',
          border: '1px solid var(--border-color)',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <ShoppingBag size={48} style={{ color: 'var(--text-light)', marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
            Your Cart is Empty
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Before proceeding, please add some items to your shopping cart.
          </p>
          <button 
            className="btn-login"
            onClick={onGoBack}
            style={{ 
              backgroundColor: 'var(--primary)', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '8px', 
              padding: '0.75rem 1.5rem', 
              fontWeight: 700, 
              cursor: 'pointer' 
            }}
          >
            Start Shopping
          </button>
        </div>
      )}

      {/* Active Main Panels Grid Layout */}
      {cartItems.length > 0 && activeStep !== 'success' && activeStep !== 'upi-qr' && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 380px',
          gap: '1.5rem',
          alignItems: 'start'
        }}>
          
          {/* LEFT COLUMN: ACTIVE STEP VIEWS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            {/* STEP 1 PANEL: ADDRESS DETAILS */}
            {activeStep === 'address' && (
              <div style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                padding: '2rem 1.75rem',
                boxShadow: '0 4px 25px rgba(0, 0, 0, 0.01)'
              }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={20} className="text-primary" />
                  <span>Delivery Address</span>
                </h3>

                {addressError && (
                  <div style={{
                    backgroundColor: '#fef2f2',
                    border: '1px solid #fee2e2',
                    color: '#ef4444',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    marginBottom: '1.25rem'
                  }}>
                    {addressError}
                  </div>
                )}

                <form onSubmit={handleAddressSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {/* Address Line */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      Address Line (House No, Flat, Street)*
                    </label>
                    <input 
                      type="text" 
                      placeholder="Enter flat / house no / street address" 
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      style={{
                        padding: '0.85rem 1rem',
                        border: '1px solid var(--border-color)',
                        borderRadius: '10px',
                        fontSize: '0.95rem',
                        outline: 'none'
                      }}
                      required
                    />
                  </div>

                  {/* City & State Row */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>City / Town*</label>
                      <input 
                        type="text" 
                        placeholder="City" 
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        style={{
                          padding: '0.85rem 1rem',
                          border: '1px solid var(--border-color)',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                        required
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>State*</label>
                      <input 
                        type="text" 
                        placeholder="State" 
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        style={{
                          padding: '0.85rem 1rem',
                          border: '1px solid var(--border-color)',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                        required
                      />
                    </div>
                  </div>

                  {/* Pincode & Landmark Row */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Pincode (6 digits)*</label>
                      <input 
                        type="text" 
                        placeholder="Pincode" 
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        style={{
                          padding: '0.85rem 1rem',
                          border: '1px solid var(--border-color)',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                        required
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Landmark (Optional)</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Near Big Temple" 
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        style={{
                          padding: '0.85rem 1rem',
                          border: '1px solid var(--border-color)',
                          borderRadius: '10px',
                          fontSize: '0.95rem',
                          outline: 'none'
                        }}
                      />
                    </div>
                  </div>

                  {/* Save & Next Blue Button */}
                  <button 
                    type="submit" 
                    style={{
                      backgroundColor: '#0066ff', // Blue color
                      color: '#fff',
                      padding: '0.9rem',
                      border: 'none',
                      borderRadius: '10px',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      boxShadow: '0 8px 20px rgba(0, 102, 255, 0.2)',
                      marginTop: '0.5rem',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#0052cc'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#0066ff'}
                  >
                    <span>Save & Next</span>
                    <ChevronRight size={18} />
                  </button>
                </form>
              </div>
            )}

            {/* STEP 2 PANEL: ORDER DETAILS */}
            {activeStep === 'order-details' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Cart Items List */}
                <div style={{
                  backgroundColor: '#fff',
                  borderRadius: '16px',
                  border: '1px solid var(--border-color)',
                  padding: '2rem 1.75rem',
                  boxShadow: '0 4px 25px rgba(0, 0, 0, 0.01)'
                }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ShoppingBag size={20} className="text-primary" />
                    <span>Review Order Items ({cartItems.length})</span>
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                    {cartItems.map((item) => (
                      <div 
                        key={item.id}
                        style={{
                          display: 'flex',
                          gap: '1rem',
                          paddingBottom: '1.25rem',
                          borderBottom: '1px solid var(--border-color)',
                          alignItems: 'center'
                        }}
                      >
                        <img 
                          src={item.image} 
                          alt={item.title} 
                          style={{
                            width: '4.5rem',
                            height: '4.5rem',
                            borderRadius: '10px',
                            objectFit: 'cover',
                            border: '1px solid var(--border-color)'
                          }} 
                        />
                        
                        <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                          <span style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-main)', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                            {item.title}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-light)', textTransform: 'uppercase', fontWeight: 700 }}>
                            {item.category}
                          </span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.25rem' }}>
                            <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--text-main)' }}>
                              {formatPrice(item.price)}
                            </span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--success-color)', fontWeight: 700 }}>
                              {item.discountPercent}% OFF
                            </span>
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border-color)', borderRadius: '6px', overflow: 'hidden' }}>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            style={{ border: 'none', background: 'none', padding: '0.4rem 0.6rem', display: 'flex', cursor: 'pointer' }}
                          >
                            <Minus size={12} />
                          </button>
                          <span style={{ fontSize: '0.85rem', fontWeight: 700, padding: '0 0.5rem', minWidth: '1.5rem', textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            style={{ border: 'none', background: 'none', padding: '0.4rem 0.6rem', display: 'flex', cursor: 'pointer' }}
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button 
                          onClick={() => onRemoveItem(item.id)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#ef4444',
                            cursor: 'pointer',
                            display: 'flex',
                            padding: '0.5rem',
                            borderRadius: '6px'
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* 2a. OPEN BOX DELIVERY CHECKBOX */}
                  <div style={{
                    marginTop: '1.5rem',
                    backgroundColor: 'rgba(0, 102, 255, 0.02)',
                    border: '1px dashed rgba(0, 102, 255, 0.25)',
                    borderRadius: '12px',
                    padding: '1rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.75rem'
                  }}>
                    <input 
                      id="checkbox-open-box"
                      type="checkbox"
                      checked={isOpenBoxDelivery}
                      onChange={(e) => setIsOpenBoxDelivery(e.target.checked)}
                      style={{
                        marginTop: '0.2rem',
                        cursor: 'pointer',
                        width: '18px',
                        height: '18px',
                        accentColor: 'var(--primary)'
                      }}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                      <label 
                        htmlFor="checkbox-open-box" 
                        style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                      >
                        Select Open Box Delivery (+₹19)
                      </label>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0, lineHeight: '1.15rem' }}>
                        The delivery agent will open the package in front of you. Verify the product is intact and secure before sharing the OTP!
                      </p>
                    </div>
                  </div>

                  {/* Confirm & Proceed Buttons (with back button) */}
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <button 
                      type="button"
                      onClick={() => setActiveStep('address')}
                      style={{
                        flex: 1,
                        backgroundColor: '#fff',
                        color: 'var(--text-muted)',
                        border: '1px solid var(--border-color)',
                        padding: '0.9rem',
                        borderRadius: '10px',
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#fff'}
                    >
                      <ArrowLeft size={16} />
                      <span>Back to Address</span>
                    </button>
                    
                    <button 
                      onClick={handleConfirmOrder} 
                      style={{
                        flex: 2,
                        backgroundColor: '#0066ff',
                        color: '#fff',
                        padding: '0.9rem',
                        border: 'none',
                        borderRadius: '10px',
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        boxShadow: '0 8px 20px rgba(0, 102, 255, 0.2)',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#0052cc'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#0066ff'}
                    >
                      <span>Confirm & Proceed</span>
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>

                {/* 2b. SUGGESTED PRODUCTS SECTION */}
                <div style={{
                  backgroundColor: '#fff',
                  borderRadius: '16px',
                  border: '1px solid var(--border-color)',
                  padding: '2rem 1.75rem',
                  boxShadow: '0 4px 25px rgba(0, 0, 0, 0.01)'
                }}>
                  <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 1rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Info size={16} className="text-primary" />
                    <span>Suggested Products Related to Your Items</span>
                  </h4>
                  
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: '1rem',
                    marginTop: '1rem'
                  }}>
                    {getSuggestedProducts().map((product) => (
                      <div 
                        key={product.id}
                        style={{
                          border: '1px solid var(--border-color)',
                          borderRadius: '12px',
                          padding: '0.75rem',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.5rem',
                          backgroundColor: '#FAF9F6', // Off-white backing
                          position: 'relative'
                        }}
                      >
                        <img 
                          src={product.image} 
                          alt={product.title} 
                          style={{
                            width: '100%',
                            height: '110px',
                            objectFit: 'cover',
                            borderRadius: '8px'
                          }} 
                        />
                        <span style={{ 
                          fontSize: '0.8rem', 
                          fontWeight: 700, 
                          color: 'var(--text-main)', 
                          display: '-webkit-box', 
                          WebkitLineClamp: 1, 
                          WebkitBoxOrient: 'vertical', 
                          overflow: 'hidden' 
                        }}>
                          {product.title}
                        </span>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                          <span style={{ fontSize: '0.88rem', fontWeight: 850, color: 'var(--text-main)' }}>
                            {formatPrice(product.price)}
                          </span>
                          <button 
                            onClick={() => onAddToCart(product)}
                            style={{
                              backgroundColor: 'var(--primary-light)',
                              color: 'var(--primary)',
                              border: 'none',
                              borderRadius: '6px',
                              padding: '0.25rem 0.5rem',
                              fontSize: '0.7rem',
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            Add
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3 PANEL: PAYMENT DETAILS */}
            {activeStep === 'payment' && (
              <div style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                border: '1px solid var(--border-color)',
                padding: '2rem 1.75rem',
                boxShadow: '0 4px 25px rgba(0, 0, 0, 0.01)'
              }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)', margin: '0 0 1.5rem 0', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CreditCard size={20} className="text-primary" />
                  <span>Choose Payment Mode</span>
                </h3>

                {/* Bank Card Promo Offers Block (Visible instantly without selecting card option) */}
                <div style={{
                  border: '1px dashed #22c55e',
                  backgroundColor: '#f0fdf4',
                  borderRadius: '12px',
                  padding: '1.25rem',
                  marginBottom: '1.5rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#16a34a', fontWeight: 800, fontSize: '0.92rem', marginBottom: '0.65rem' }}>
                    <span style={{ fontSize: '1.25rem' }}>🏷️</span>
                    <span>Exclusive Partner Bank Card Offers</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.8rem', color: '#15803d', fontWeight: 600 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CreditCard size={14} style={{ color: '#00a3c4', flexShrink: 0 }} />
                      <span><strong>SBI Credit Cards:</strong> 10% Instant Discount up to ₹1,500 on minimum purchase of ₹5,000.</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CreditCard size={14} style={{ color: '#1c3f94', flexShrink: 0 }} />
                      <span><strong>HDFC Debit/Credit Cards:</strong> Flat 5% off + No-Cost EMI plans for up to 6 months.</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CreditCard size={14} style={{ color: '#f58220', flexShrink: 0 }} />
                      <span><strong>ICICI Bank Cards:</strong> Flat ₹2,000 Instant Discount on orders above ₹20,000.</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <CreditCard size={14} style={{ color: '#97144d', flexShrink: 0 }} />
                      <span><strong>Axis Bank Credit Cards:</strong> 5% Unlimited Cashbacks credited instantly to your account.</span>
                    </div>
                  </div>
                </div>

                {cardError && (
                  <div style={{
                    backgroundColor: '#fef2f2',
                    border: '1px solid #fee2e2',
                    color: '#ef4444',
                    padding: '0.75rem 1rem',
                    borderRadius: '8px',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    marginBottom: '1.25rem'
                  }}>
                    {cardError}
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  
                  {/* Payment Mode: UPI */}
                  <div style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1rem',
                    backgroundColor: selectedPaymentMethod === 'upi' ? 'rgba(0,102,255,0.01)' : 'transparent',
                    borderColor: selectedPaymentMethod === 'upi' ? 'var(--primary)' : 'var(--border-color)'
                  }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontWeight: 800, width: '100%' }}>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        checked={selectedPaymentMethod === 'upi'}
                        onChange={() => setSelectedPaymentMethod('upi')}
                        style={{ accentColor: 'var(--primary)' }}
                      />
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Smartphone size={18} style={{ color: 'var(--primary)' }} />
                          <span>Unified Payments Interface (UPI)</span>
                        </span>
                        <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#5f259f', fontWeight: 800, backgroundColor: '#f5f0ff' }}>PhonePe</span>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#1a73e8', fontWeight: 800, backgroundColor: '#eff6ff' }}>G Pay</span>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#00baf2', fontWeight: 800, backgroundColor: '#eefcff' }}>Paytm</span>
                        </div>
                      </div>
                    </label>

                    {selectedPaymentMethod === 'upi' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem', paddingLeft: '1.5rem' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                          Select your UPI app to pay instantly:
                        </p>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
                          {/* PhonePe */}
                          <button 
                            type="button"
                            onClick={() => handleUpiPay('PhonePe')}
                            style={{
                              border: '1px solid var(--border-color)',
                              borderRadius: '10px',
                              padding: '0.65rem 0.85rem',
                              backgroundColor: '#fff',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.5rem',
                              fontWeight: 800,
                              fontSize: '0.82rem',
                              color: '#5f259f',
                              transition: 'all 0.2s ease',
                              boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#5f259f'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 10px rgba(95,37,159,0.1)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.02)'; }}
                          >
                            <div style={{ width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <img 
                                src="https://upload.wikimedia.org/wikipedia/commons/e/e1/PhonePe_Logo.svg" 
                                alt="PhonePe Logo" 
                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  const fb = e.currentTarget.nextSibling;
                                  if (fb) fb.style.display = 'flex';
                                }}
                              />
                              <span style={{ display: 'none', width: '100%', height: '100%', borderRadius: '4px', backgroundColor: '#5f259f', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.55rem', fontWeight: 900 }}>Pe</span>
                            </div>
                            <span style={{ fontWeight: 800 }}>PhonePe</span>
                          </button>
                          
                          {/* Google Pay */}
                          <button 
                            type="button"
                            onClick={() => handleUpiPay('Google Pay')}
                            style={{
                              border: '1px solid var(--border-color)',
                              borderRadius: '10px',
                              padding: '0.65rem 0.85rem',
                              backgroundColor: '#fff',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.5rem',
                              fontWeight: 800,
                              fontSize: '0.82rem',
                              color: '#1a73e8',
                              transition: 'all 0.2s ease',
                              boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#1a73e8'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 10px rgba(26,115,232,0.1)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.02)'; }}
                          >
                            <div style={{ width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <img 
                                src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Pay_Logo_%282020%29.svg" 
                                alt="G Pay Logo" 
                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  const fb = e.currentTarget.nextSibling;
                                  if (fb) fb.style.display = 'flex';
                                }}
                              />
                              <span style={{ display: 'none', width: '100%', height: '100%', borderRadius: '4px', backgroundColor: '#eff6ff', border: '1px solid #dbeafe', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 900 }}><span style={{ color: '#4285F4' }}>G</span><span style={{ color: '#EA4335', fontSize: '0.45rem', marginLeft: '1px' }}>Pay</span></span>
                            </div>
                            <span style={{ fontWeight: 800 }}>G Pay</span>
                          </button>

                          {/* Paytm */}
                          <button 
                            type="button"
                            onClick={() => handleUpiPay('Paytm')}
                            style={{
                              border: '1px solid var(--border-color)',
                              borderRadius: '10px',
                              padding: '0.65rem 0.85rem',
                              backgroundColor: '#fff',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.5rem',
                              fontWeight: 800,
                              fontSize: '0.82rem',
                              color: '#00baf2',
                              transition: 'all 0.2s ease',
                              boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#00baf2'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,186,242,0.1)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.02)'; }}
                          >
                            <div style={{ width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <img 
                                src="https://upload.wikimedia.org/wikipedia/commons/2/24/Paytm_Logo_%28standalone%29.svg" 
                                alt="Paytm Logo" 
                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  const fb = e.currentTarget.nextSibling;
                                  if (fb) fb.style.display = 'flex';
                                }}
                              />
                              <span style={{ display: 'none', width: '100%', height: '100%', borderRadius: '4px', backgroundColor: '#00baf2', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.55rem', fontWeight: 900 }}>Pay</span>
                            </div>
                            <span style={{ fontWeight: 800 }}>Paytm</span>
                          </button>

                          {/* BHIM */}
                          <button 
                            type="button"
                            onClick={() => handleUpiPay('BHIM')}
                            style={{
                              border: '1px solid var(--border-color)',
                              borderRadius: '10px',
                              padding: '0.65rem 0.85rem',
                              backgroundColor: '#fff',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.5rem',
                              fontWeight: 800,
                              fontSize: '0.82rem',
                              color: '#e05929',
                              transition: 'all 0.2s ease',
                              boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#e05929'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 10px rgba(224,89,41,0.1)'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border-color)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 2px 5px rgba(0,0,0,0.02)'; }}
                          >
                            <div style={{ width: '22px', height: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <img 
                                src="https://upload.wikimedia.org/wikipedia/commons/f/f0/BHIM_logo.svg" 
                                alt="BHIM Logo" 
                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  const fb = e.currentTarget.nextSibling;
                                  if (fb) fb.style.display = 'flex';
                                }}
                              />
                              <span style={{ display: 'none', width: '100%', height: '100%', borderRadius: '4px', background: 'linear-gradient(135deg, #e05929 50%, #16a34a 50%)', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '0.58rem', fontWeight: 900 }}>B</span>
                            </div>
                            <span style={{ fontWeight: 800 }}>BHIM</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Payment Mode: EMI */}
                  <div style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1rem',
                    backgroundColor: selectedPaymentMethod === 'emi' ? 'rgba(0,102,255,0.01)' : 'transparent',
                    borderColor: selectedPaymentMethod === 'emi' ? 'var(--primary)' : 'var(--border-color)'
                  }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontWeight: 800, width: '100%' }}>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        checked={selectedPaymentMethod === 'emi'}
                        onChange={() => setSelectedPaymentMethod('emi')}
                        style={{ accentColor: 'var(--primary)' }}
                      />
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Wallet size={18} style={{ color: '#ea580c' }} />
                          <span>EMI Options (Easy Installments)</span>
                        </span>
                        <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#ea580c', fontWeight: 800, backgroundColor: '#fff7ed' }}>SBI Card</span>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#2563eb', fontWeight: 800, backgroundColor: '#eff6ff' }}>HDFC</span>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#db2777', fontWeight: 800, backgroundColor: '#fdf2f8' }}>ICICI</span>
                        </div>
                      </div>
                    </label>

                    {selectedPaymentMethod === 'emi' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem', paddingLeft: '1.5rem' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                          Select your credit/debit card bank for EMI plans:
                        </p>
                        <select style={{ padding: '0.65rem 1rem', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', fontSize: '0.9rem', width: '100%', backgroundColor: '#fff' }}>
                          <option>SBI Card (No Cost EMI - 3 Months)</option>
                          <option>HDFC Bank Card (No Cost EMI - 6 Months)</option>
                          <option>ICICI Bank Card (No Cost EMI - 6 Months)</option>
                          <option>Axis Bank Card (EMI starting from 14% p.a.)</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {/* Payment Mode: Net Banking */}
                  <div style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1rem',
                    backgroundColor: selectedPaymentMethod === 'netbanking' ? 'rgba(0,102,255,0.01)' : 'transparent',
                    borderColor: selectedPaymentMethod === 'netbanking' ? 'var(--primary)' : 'var(--border-color)'
                  }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontWeight: 800, width: '100%' }}>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        checked={selectedPaymentMethod === 'netbanking'}
                        onChange={() => setSelectedPaymentMethod('netbanking')}
                        style={{ accentColor: 'var(--primary)' }}
                      />
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Building size={18} style={{ color: '#059669' }} />
                          <span>Internet Banking</span>
                        </span>
                        <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#059669', fontWeight: 800, backgroundColor: '#ecfdf5' }}>SBI</span>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#2563eb', fontWeight: 800, backgroundColor: '#eff6ff' }}>HDFC</span>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#d97706', fontWeight: 800, backgroundColor: '#fefbeb' }}>AXIS</span>
                        </div>
                      </div>
                    </label>

                    {selectedPaymentMethod === 'netbanking' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem', paddingLeft: '1.5rem' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                          Select your bank:
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '0.75rem' }}>
                          {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB'].map(bank => {
                            const getBankColor = (b) => {
                              switch(b) {
                                case 'SBI': return '#00b3e3';
                                case 'HDFC': return '#1c3f94';
                                case 'ICICI': return '#f37021';
                                case 'Axis': return '#97144d';
                                case 'Kotak': return '#e61e26';
                                case 'PNB': return '#84131a';
                                default: return 'var(--primary)';
                              }
                            };
                            const isSelected = selectedBank === bank;
                            return (
                              <button
                                key={bank}
                                type="button"
                                onClick={() => setSelectedBank(bank)}
                                style={{
                                  padding: '0.65rem',
                                  borderRadius: '10px',
                                  border: '1px solid',
                                  borderColor: isSelected ? getBankColor(bank) : 'var(--border-color)',
                                  backgroundColor: isSelected ? 'rgba(255,255,255,0.95)' : '#fff',
                                  color: isSelected ? getBankColor(bank) : 'var(--text-main)',
                                  fontWeight: 800,
                                  fontSize: '0.85rem',
                                  cursor: 'pointer',
                                  transition: 'all 0.2s ease',
                                  boxShadow: isSelected ? `0 4px 12px ${getBankColor(bank)}18` : 'none',
                                  transform: isSelected ? 'scale(1.03)' : 'scale(1)'
                                }}
                              >
                                {bank}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Payment Mode: Debit & Credit Card */}
                  <div style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1rem',
                    backgroundColor: selectedPaymentMethod === 'card' ? 'rgba(0,102,255,0.01)' : 'transparent',
                    borderColor: selectedPaymentMethod === 'card' ? 'var(--primary)' : 'var(--border-color)'
                  }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontWeight: 800, width: '100%' }}>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        checked={selectedPaymentMethod === 'card'}
                        onChange={() => setSelectedPaymentMethod('card')}
                        style={{ accentColor: 'var(--primary)' }}
                      />
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <CreditCard size={18} style={{ color: '#2563eb' }} />
                          <span>Debit Card or Credit Card</span>
                        </span>
                        <div style={{ display: 'flex', gap: '0.35rem', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#1e293b', fontWeight: 800 }}>Visa</span>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#ea580c', fontWeight: 800 }}>Mastercard</span>
                          <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#059669', fontWeight: 800 }}>RuPay</span>
                        </div>
                      </div>
                    </label>

                    {selectedPaymentMethod === 'card' && (
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '1.5rem',
                        marginTop: '1rem',
                        paddingLeft: '1.5rem'
                      }}>
                        {/* LEFT: Card Inputs Form */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          
                          {/* Card Holder Name */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Cardholder Name*</label>
                            <input 
                              type="text" 
                              placeholder="Enter Cardholder Name" 
                              value={cardHolder}
                              onChange={(e) => setCardHolder(e.target.value)}
                              onFocus={() => setIsCardFocused(false)}
                              style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', fontSize: '0.9rem', backgroundColor: '#fff' }}
                              required
                            />
                          </div>

                          {/* Card Number */}
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Card Number*</label>
                            <input 
                              type="text" 
                              placeholder="xxxx xxxx xxxx xxxx" 
                              value={cardNumber}
                              onChange={(e) => {
                                const val = e.target.value.replace(/\D/g, '').slice(0, 16);
                                const formatted = val.replace(/(.{4})/g, '$1 ').trim();
                                setCardNumber(formatted);
                              }}
                              onFocus={() => setIsCardFocused(false)}
                              style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', fontSize: '0.9rem', backgroundColor: '#fff', letterSpacing: '0.05em' }}
                              required
                            />
                          </div>

                          {/* Expiry & CVV Row */}
                          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>Expiry Date*</label>
                              <input 
                                type="text" 
                                placeholder="MM/YY" 
                                value={cardExpiry}
                                onChange={(e) => {
                                  const val = e.target.value.replace(/\D/g, '').slice(0, 4);
                                  if (val.length >= 2) {
                                    setCardExpiry(val.slice(0, 2) + '/' + val.slice(2));
                                  } else {
                                    setCardExpiry(val);
                                  }
                                }}
                                onFocus={() => setIsCardFocused(false)}
                                style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', fontSize: '0.9rem', backgroundColor: '#fff' }}
                                required
                              />
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)' }}>CVV*</label>
                              <input 
                                type="password" 
                                placeholder="123" 
                                value={cardCvv}
                                onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                                onFocus={() => setIsCardFocused(true)}
                                onBlur={() => setIsCardFocused(false)}
                                style={{ padding: '0.75rem 1rem', border: '1px solid var(--border-color)', borderRadius: '8px', outline: 'none', fontSize: '0.9rem', backgroundColor: '#fff' }}
                                required
                              />
                            </div>
                          </div>
                        </div>

                        {/* RIGHT: Live Virtual Card Simulator */}
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          perspective: '1000px',
                          marginTop: '0.5rem'
                        }}>
                          <div style={{
                            width: '280px',
                            height: '170px',
                            position: 'relative',
                            transformStyle: 'preserve-3d',
                            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                            transform: isCardFocused ? 'rotateY(180deg)' : 'rotateY(0deg)',
                            borderRadius: '16px',
                            boxShadow: '0 15px 35px rgba(15,23,42,0.18)',
                            cursor: 'pointer'
                          }}
                          onClick={() => setIsCardFocused(!isCardFocused)}
                          >
                            
                            {/* FRONT OF THE CARD */}
                            <div style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '100%',
                              backfaceVisibility: 'hidden',
                              background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                              borderRadius: '16px',
                              padding: '1.25rem',
                              color: '#fff',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              boxSizing: 'border-box',
                              border: '1px solid rgba(255, 255, 255, 0.08)'
                            }}>
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                {/* Golden Card Chip */}
                                <div style={{
                                  width: '38px',
                                  height: '28px',
                                  background: 'linear-gradient(135deg, #ffe082, #ffb300)',
                                  borderRadius: '6px',
                                  position: 'relative',
                                  boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.4)',
                                  display: 'flex',
                                  flexDirection: 'column',
                                  justifyContent: 'space-between',
                                  padding: '4px'
                                }}>
                                  <div style={{ borderBottom: '1px solid rgba(0,0,0,0.1)', height: '33%' }} />
                                  <div style={{ borderBottom: '1px solid rgba(0,0,0,0.1)', height: '33%' }} />
                                </div>
                                <span style={{
                                  fontFamily: 'Outfit, sans-serif',
                                  fontWeight: 900,
                                  fontSize: '0.9rem',
                                  letterSpacing: '0.05em',
                                  background: 'linear-gradient(135deg, #38bdf8, #0284c7)',
                                  WebkitBackgroundClip: 'text',
                                  WebkitTextFillColor: 'transparent'
                                }}>
                                  {cardNumber.startsWith('4') ? 'VISA' : cardNumber.startsWith('5') ? 'MASTERCARD' : 'SHOPPER PAY'}
                                </span>
                              </div>

                              {/* Card Number */}
                              <div style={{
                                fontSize: '1.15rem',
                                fontWeight: 800,
                                letterSpacing: '0.12em',
                                fontFamily: 'monospace',
                                color: '#f8fafc',
                                textAlign: 'center',
                                margin: '0.75rem 0'
                              }}>
                                {cardNumber || '•••• •••• •••• ••••'}
                              </div>

                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                <div style={{ minWidth: 0, flexGrow: 1 }}>
                                  <span style={{ fontSize: '0.55rem', textTransform: 'uppercase', color: '#94a3b8', display: 'block', letterSpacing: '0.05em' }}>Card Holder</span>
                                  <span style={{
                                    fontSize: '0.78rem',
                                    fontWeight: 700,
                                    color: '#fff',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                    display: 'block',
                                    marginTop: '0.1rem'
                                  }} title={cardHolder}>
                                    {cardHolder.toUpperCase() || 'YOUR FULL NAME'}
                                  </span>
                                </div>
                                <div style={{ flexShrink: 0, textAlign: 'right' }}>
                                  <span style={{ fontSize: '0.55rem', textTransform: 'uppercase', color: '#94a3b8', display: 'block', letterSpacing: '0.05em' }}>Expires</span>
                                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fff', display: 'block', marginTop: '0.1rem' }}>
                                    {cardExpiry || 'MM/YY'}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* BACK OF THE CARD */}
                            <div style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '100%',
                              backfaceVisibility: 'hidden',
                              transform: 'rotateY(180deg)',
                              background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
                              borderRadius: '16px',
                              color: '#fff',
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'space-between',
                              boxSizing: 'border-box',
                              border: '1px solid rgba(255, 255, 255, 0.08)'
                            }}>
                              {/* Black Magnetic Strip */}
                              <div style={{
                                width: '100%',
                                height: '34px',
                                backgroundColor: '#020617',
                                marginTop: '1.25rem'
                              }} />

                              {/* Signature Strip & CVV Box */}
                              <div style={{ padding: '0 1.25rem', marginTop: '0.5rem' }}>
                                <div style={{ fontSize: '0.55rem', textTransform: 'uppercase', color: '#94a3b8', display: 'block', letterSpacing: '0.05em', marginBottom: '4px' }}>Authorized Signature</div>
                                <div style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  width: '100%',
                                  height: '28px',
                                  borderRadius: '4px',
                                  backgroundColor: '#fff',
                                  paddingRight: '6px',
                                  boxSizing: 'border-box'
                                }}>
                                  <div style={{
                                    flexGrow: 1,
                                    height: '100%',
                                    background: 'repeating-linear-gradient(45deg, #e2e8f0, #e2e8f0 10px, #f1f5f9 10px, #f1f5f9 20px)'
                                  }} />
                                  <span style={{
                                    fontSize: '0.85rem',
                                    fontWeight: 900,
                                    color: '#0f172a',
                                    fontFamily: 'monospace',
                                    letterSpacing: '0.05em',
                                    marginLeft: '8px'
                                  }}>
                                    {cardCvv || '•••'}
                                  </span>
                                </div>
                              </div>

                              <div style={{
                                padding: '0 1.25rem 1.25rem 1.25rem',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                              }}>
                                <span style={{ fontSize: '0.5rem', color: '#64748b' }}>Not valid unless signed.</span>
                                <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#94a3b8' }}>Secure Pay</span>
                              </div>
                            </div>

                          </div>
                        </div>

                      </div>
                    )}
                  </div>

                  {/* Payment Mode: Cash on Delivery (COD) */}
                  <div style={{
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1rem',
                    backgroundColor: selectedPaymentMethod === 'cod' ? 'rgba(0,102,255,0.01)' : 'transparent',
                    borderColor: selectedPaymentMethod === 'cod' ? 'var(--primary)' : 'var(--border-color)'
                  }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontWeight: 800, width: '100%' }}>
                      <input 
                        type="radio" 
                        name="paymentMethod" 
                        checked={selectedPaymentMethod === 'cod'}
                        onChange={() => setSelectedPaymentMethod('cod')}
                        style={{ accentColor: 'var(--primary)' }}
                      />
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', flexWrap: 'wrap', gap: '0.5rem' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '1.1rem' }}>💵</span>
                          <span>Cash on Delivery (COD)</span>
                        </span>
                        <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.4rem', borderRadius: '4px', border: '1px solid #e2e8f0', color: '#16a34a', fontWeight: 800, backgroundColor: '#f0fdf4' }}>Pay on Delivery</span>
                      </div>
                    </label>

                    {selectedPaymentMethod === 'cod' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem', paddingLeft: '1.5rem' }}>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                          Pay with cash or card when the courier arrives at your address.
                        </p>
                      </div>
                    )}
                  </div>

                </div>

                {/* Final Verification Button */}
                {selectedPaymentMethod !== 'upi' && selectedPaymentMethod !== '' && (
                  <button 
                    onClick={handlePaymentSubmit}
                    style={{
                      width: '100%',
                      backgroundColor: '#0066ff',
                      color: '#fff',
                      padding: '0.9rem',
                      border: 'none',
                      borderRadius: '10px',
                      fontWeight: 700,
                      fontSize: '0.95rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      boxShadow: '0 8px 20px rgba(0, 102, 255, 0.2)',
                      marginTop: '2rem'
                    }}
                  >
                    <span>Complete Order Payment</span>
                    <CheckCircle size={18} />
                  </button>
                )}
              </div>
            )}

          </div>

          {/* RIGHT COLUMN: ITEMS IN YOUR ORDER + PRICE DETAILS */}
          <div style={{
            position: 'sticky',
            top: '90px',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            
            {/* ITEMS IN YOUR ORDER CARD */}
            <div style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              border: '1px solid var(--border-color)',
              padding: '1.5rem',
              boxShadow: '0 4px 25px rgba(0, 0, 0, 0.01)'
            }}>
              <h4 style={{ 
                fontSize: '0.82rem', 
                fontWeight: 900, 
                color: 'var(--text-main)', 
                textTransform: 'uppercase', 
                letterSpacing: '0.05em', 
                borderBottom: '1px solid var(--border-color)', 
                paddingBottom: '0.75rem', 
                margin: '0 0 1rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <ShoppingBag size={15} style={{ color: 'var(--primary)' }} />
                <span>Items in Order ({cartItems.reduce((acc, c) => acc + c.quantity, 0)})</span>
              </h4>

              <div style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '0.85rem', 
                maxHeight: '260px', 
                overflowY: 'auto',
                paddingRight: '4px' 
              }}>
                {cartItems.map((item) => (
                  <div key={item.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '8px',
                      border: '1px solid var(--border-color)',
                      overflow: 'hidden',
                      flexShrink: 0,
                      backgroundColor: '#f8fafc',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <img src={item.image} alt={item.title} style={{ width: '90%', height: '90%', objectFit: 'contain' }} />
                    </div>
                    <div style={{ flexGrow: 1, minWidth: 0 }}>
                      <div style={{ 
                        fontSize: '0.8rem', 
                        fontWeight: 750, 
                        color: 'var(--text-main)',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        Qty: <span style={{ fontWeight: 800 }}>{item.quantity}</span> × {formatPrice(item.price)}
                      </div>
                    </div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--text-main)' }}>
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PRICE DETAILS CARD */}
            <div style={{
              backgroundColor: '#fff',
              borderRadius: '16px',
              border: '1px solid var(--border-color)',
              padding: '1.5rem',
              boxShadow: '0 4px 25px rgba(0, 0, 0, 0.01)'
            }}>
              <h4 style={{ 
                fontSize: '0.82rem', 
                fontWeight: 900, 
                color: 'var(--text-light)', 
                textTransform: 'uppercase', 
                letterSpacing: '0.05em', 
                borderBottom: '1px solid var(--border-color)', 
                paddingBottom: '0.75rem', 
                margin: '0 0 1rem 0' 
              }}>
                Price Details
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.9rem' }}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Price ({cartItems.reduce((acc, c) => acc + c.quantity, 0)} items)</span>
                  <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{formatPrice(cartSubtotal + discountAmount)}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Discount</span>
                  <span style={{ fontWeight: 700, color: 'var(--success-color)' }}>-{formatPrice(discountAmount)}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Shipping Charges</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span style={{ textDecoration: 'line-through', color: 'var(--text-light)', fontSize: '0.85rem' }}>{formatPrice(49)}</span>
                    <span style={{ color: 'var(--success-color)', fontWeight: 700 }}>FREE</span>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Secured Packaging Fee</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <span style={{ textDecoration: 'line-through', color: 'var(--text-light)', fontSize: '0.85rem' }}>{formatPrice(39)}</span>
                    <span style={{ color: 'var(--success-color)', fontWeight: 700 }}>FREE</span>
                  </div>
                </div>

                {isOpenBoxDelivery && (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Open Box Verification</span>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{formatPrice(openBoxCharge)}</span>
                  </div>
                )}

                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  fontWeight: 800, 
                  fontSize: '1.1rem', 
                  borderTop: '1px dashed var(--border-color)', 
                  paddingTop: '1rem', 
                  marginTop: '0.5rem',
                  color: 'var(--text-main)'
                }}>
                  <span>Total Amount</span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>

                {discountAmount > 0 && (
                  <div style={{
                    backgroundColor: 'rgba(16, 185, 129, 0.05)',
                    border: '1px solid rgba(16, 185, 129, 0.15)',
                    borderRadius: '8px',
                    padding: '0.75rem',
                    color: 'var(--success-color)',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    textAlign: 'center',
                    marginTop: '0.5rem'
                  }}>
                    You will save {formatPrice(discountAmount)} on this order!
                  </div>
                )}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* 5. UPI QR CODE PAYMENT PAGE STATE */}
      {activeStep === 'upi-qr' && (
        <div style={{
          maxWidth: '650px',
          margin: '3rem auto',
          backgroundColor: '#fff',
          borderRadius: '24px',
          border: '1px solid rgba(0, 102, 255, 0.1)',
          padding: '2.5rem 2rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.12)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
          fontFamily: 'Inter, sans-serif'
        }}>
          {/* Header Secure Branding */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '1.5rem', fontWeight: 900, fontFamily: 'Outfit, sans-serif', color: 'var(--text-main)' }}>
                🛍️ Shopper <span style={{ color: 'var(--primary)', fontSize: '0.8rem', padding: '0.2rem 0.5rem', borderRadius: '6px', backgroundColor: 'var(--primary-light)', fontWeight: 800 }}>PAY</span>
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#16a34a', fontSize: '0.78rem', fontWeight: 800, backgroundColor: '#f0fdf4', padding: '0.35rem 0.75rem', borderRadius: '20px', border: '1px solid #bbf7d0' }}>
              <span>🔒 256-Bit Secure Gateway</span>
            </div>
          </div>

          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 700, letterSpacing: '0.05em' }}>Amount Payable</span>
            <h2 style={{ fontSize: '2.2rem', fontWeight: 900, color: 'var(--text-main)', margin: 0 }}>
              {formatPrice(totalAmount)}
            </h2>
            <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Transaction Ref: <strong style={{ color: 'var(--text-main)', fontFamily: 'monospace' }}>TXN{Math.floor(1000000 + Math.random() * 9000000)}</strong>
            </span>
          </div>

          {/* Dynamic Generated QR Code Box */}
          <div style={{
            position: 'relative',
            padding: '1.5rem',
            backgroundColor: '#f8fafc',
            borderRadius: '16px',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1rem',
            boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
          }}>
            <div style={{
              width: '200px',
              height: '200px',
              backgroundColor: '#fff',
              padding: '8px',
              borderRadius: '12px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}>
              <img 
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(`upi://pay?pa=shopper@ybl&pn=ShopperStore&am=${totalAmount}&cu=INR&tn=ShopperOrder`)}`}
                alt="UPI Payment QR Code" 
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', backgroundColor: '#fff', padding: '0.35rem 0.85rem', borderRadius: '20px', border: '1px solid var(--border-color)', fontSize: '0.8rem', fontWeight: 800 }}>
              <span style={{ fontSize: '0.9rem' }}>📲</span>
              <span>Scan with <strong style={{ color: 'var(--primary)' }}>{selectedUpiApp || 'Any UPI App'}</strong></span>
            </div>
          </div>

          {/* Interactive scan verification */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%', textAlign: 'center', alignItems: 'center' }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0, maxWidth: '440px', lineHeight: '1.35rem' }}>
              Open your preferred UPI mobile app (PhonePe, GPay, Paytm, BHIM, etc.), select the scanner, scan this QR code, and authorize the secure payment.
            </p>
            
            {/* Live Ticking Countdown */}
            <div style={{ fontSize: '0.8rem', color: '#ea580c', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: '#fff7ed', padding: '0.35rem 0.75rem', borderRadius: '12px', marginTop: '0.25rem' }}>
              <span>⏰ Code expires in:</span>
              <span style={{ fontFamily: 'monospace', fontWeight: 900 }}>
                0{Math.floor(countdown / 60)}:{(countdown % 60) < 10 ? '0' + (countdown % 60) : (countdown % 60)} mins
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', width: '100%', borderTop: '1px solid #f1f5f9', paddingTop: '1.25rem', marginTop: '0.5rem' }}>
            <button
              onClick={() => {
                setActiveStep('payment');
                setIsProcessingPayment(false);
              }}
              style={{
                flex: 1,
                padding: '0.85rem',
                borderRadius: '10px',
                border: '1px solid var(--border-color)',
                color: 'var(--text-muted)',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                textAlign: 'center'
              }}
            >
              Cancel Payment
            </button>
            <button
              onClick={() => {
                setIsProcessingPayment(true);
                setProcessingMessage('Verifying QR Scan...');
                setTimeout(() => {
                  processSuccess();
                }, 1500);
              }}
              style={{
                flex: 1.5,
                backgroundColor: '#16a34a',
                color: '#fff',
                padding: '0.85rem',
                borderRadius: '10px',
                fontWeight: 800,
                fontSize: '0.9rem',
                cursor: 'pointer',
                border: 'none',
                boxShadow: '0 4px 12px rgba(22, 163, 74, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.4rem'
              }}
            >
              <span>Verify & Complete Pay</span>
              <span>✓</span>
            </button>
          </div>
        </div>
      )}

      {/* 4. SUCCESS STEP STATE */}
      {activeStep === 'success' && (
        <div style={{
          maxWidth: '550px',
          margin: '3rem auto',
          textAlign: 'center',
          backgroundColor: '#fff',
          borderRadius: '24px',
          border: '1px solid rgba(0, 102, 255, 0.1)',
          padding: '3rem 2rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.25rem'
        }}>
          <div style={{
            width: '5rem',
            height: '5rem',
            borderRadius: '50%',
            backgroundColor: '#ecfdf5',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#10b981',
            boxShadow: '0 12px 24px rgba(16, 185, 129, 0.15)'
          }}>
            <CheckCircle size={44} />
          </div>

          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--text-main)', margin: '0.5rem 0 0 0' }}>
            Order Placed Successfully!
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', backgroundColor: '#FAF9F6', padding: '1rem', borderRadius: '12px', border: '1px solid var(--border-color)', width: '100%' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-light)', textTransform: 'uppercase', fontWeight: 700 }}>
              Order Reference ID
            </span>
            <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '0.05em' }}>
              {orderId}
            </span>
          </div>

          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.4rem', margin: 0 }}>
            Thank you for shopping with **Shopper**! Your order is being packed for priority dispatch. A confirmation containing receipt details has been sent to your registered contact coordinates.
          </p>

          <button 
            className="btn-login"
            onClick={onGoBack}
            style={{
              marginTop: '1rem',
              backgroundColor: 'var(--primary)',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              padding: '0.9rem 2rem',
              fontWeight: 700,
              fontSize: '0.95rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              boxShadow: 'var(--shadow-md)',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#0052cc'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'var(--primary)'}
          >
            <span>Back to Home Dashboard</span>
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* PROCESSING SECURE PAYMENT MODAL OVERLAY */}
      {isProcessingPayment && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(10px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontFamily: 'Inter, sans-serif'
        }}>
          <div style={{
            backgroundColor: '#1e293b',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
            padding: '3rem 2rem',
            width: '90%',
            maxWidth: '480px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem'
          }}>
            {/* Spinning Safe Shield / Lock */}
            <div style={{
              position: 'relative',
              width: '80px',
              height: '80px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: 'rgba(0, 102, 255, 0.1)',
              borderRadius: '50%',
              border: '2px solid rgba(0, 102, 255, 0.25)'
            }}>
              <style>{`
                @keyframes spin-slow {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `}</style>
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                border: '3px solid transparent',
                borderTopColor: '#0066ff',
                borderRadius: '50%',
                animation: 'spin-slow 1.5s linear infinite'
              }} />
              <ShieldCheck size={36} style={{ color: '#38bdf8' }} />
            </div>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'Outfit, sans-serif', margin: 0 }}>
              {processingMessage}
            </h3>

            {processingMessage.includes('UPI') ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: '1.4rem', margin: 0 }}>
                  We sent a payment request of <span style={{ fontWeight: 800, color: '#fff' }}>{formatPrice(totalAmount)}</span> to your <span style={{ fontWeight: 800, color: '#38bdf8' }}>{selectedUpiApp}</span> app.
                </p>
                <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
                  Please authorize the transaction in your mobile app before the timer expires.
                </p>
                <div style={{
                  fontSize: '2rem',
                  fontWeight: 900,
                  color: '#fbbf24',
                  fontFamily: 'monospace',
                  marginTop: '0.5rem',
                  backgroundColor: 'rgba(251, 191, 36, 0.05)',
                  padding: '0.5rem 1rem',
                  borderRadius: '12px',
                  border: '1px dashed rgba(251, 191, 36, 0.2)',
                  letterSpacing: '0.05em',
                  display: 'inline-block'
                }}>
                  00:0{countdown}
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <p style={{ fontSize: '0.9rem', color: '#94a3b8', lineHeight: '1.4rem', margin: 0 }}>
                  We are validating your credit card details and securing the payment transaction.
                </p>
                <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                  Do not close this window or navigate away.
                </p>
              </div>
            )}

            <div style={{ fontSize: '0.72rem', color: '#475569', borderTop: '1px solid #334155', paddingTop: '1rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', marginTop: '0.5rem' }}>
              <span>🔒 256-bit bank-grade secure transaction</span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
