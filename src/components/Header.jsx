import React, { useState } from 'react';
import { 
  SlidersHorizontal, 
  LogIn, 
  LogOut, 
  ShoppingBag, 
  Package, 
  Gift, 
  Wallet, 
  Heart, 
  Bell, 
  Sparkles,
  ChevronDown,
  Search
} from 'lucide-react';
import { PRODUCTS_DB } from '../data/products';

export default function Header({ 
  cartCount, 
  wishlistCount,
  onToggleCart, 
  onToggleWishlist,
  onToggleFilters,
  isLoggedIn,
  onLoginToggle,
  userName = 'abhsbha',
  searchQuery,
  onSearchChange
}) {
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Smart Autocomplete Suggestions Engine
  const getSuggestions = () => {
    if (!searchQuery || searchQuery.trim() === '') return [];
    const query = searchQuery.trim().toLowerCase();
    
    // Categories matching list
    const categories = ['Mobiles', 'Electronics', 'Appliances', 'Fashion', 'Furniture', 'Grocery', 'Toys', 'Books', 'Sports', 'Beauty'];
    
    // Common high-fidelity keywords matching list
    const keywords = [
      'iPhone', 'Samsung', 'Google Pixel', 'Motorola', 'Realme', 'Redmi',
      'Shirts', 'Pants', 'Tees', 'Denim Jacket', 'Running Shoes', 'Smartwatch',
      'Wireless Charger', 'Condenser Microphone', 'Power Bank', 'Gaming Keyboard',
      'Home Theater', 'Security Camera', 'Cordless Vacuum', 'LG Refrigerator',
      'Washing Machine', 'Air Fryer', 'Microwave', 'Throw Pillow', 'Coffee Mug',
      'Watering Spray', 'Aromatherapy Candle', 'Study Desk', 'Office Chair'
    ];
    
    // Exact matching products in database
    const productMatches = PRODUCTS_DB.filter(p => 
      p.title.toLowerCase().includes(query)
    ).map(p => p.title);
    
    const allMatches = [];
    
    // Priority 1: Categories matching
    categories.forEach(cat => {
      if (cat.toLowerCase().includes(query)) {
        allMatches.push({ text: cat, type: 'category' });
      }
    });
    
    // Priority 2: Keywords / subcategories / brands matching
    keywords.forEach(kw => {
      if (kw.toLowerCase().includes(query)) {
        allMatches.push({ text: kw, type: 'tag' });
      }
    });
    
    // Priority 3: Actual matching product names
    productMatches.forEach(title => {
      if (title.toLowerCase().includes(query)) {
        allMatches.push({ text: title, type: 'product' });
      }
    });
    
    // De-duplicate by lowercase content & limit to 7 suggestions
    const seen = new Set();
    const uniqueMatches = [];
    for (const match of allMatches) {
      const lower = match.text.toLowerCase();
      if (!seen.has(lower)) {
        seen.add(lower);
        uniqueMatches.push(match);
      }
      if (uniqueMatches.length >= 7) break;
    }
    
    return uniqueMatches;
  };

  const handleProfileClick = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  const handleLogout = () => {
    onLoginToggle();
    setShowProfileDropdown(false);
  };

  const handleLogin = () => {
    onLoginToggle();
  };

  return (
    <header className="header" id="main-header">
      <div className="header-left">
        <a href="/" className="logo">
          <div className="header-logo-icon" style={{ background: 'linear-gradient(135deg, #0051b3, #00d2ff)' }}>
            <Sparkles size={20} fill="#fff" />
          </div>
          <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800 }}>Shopper</span>
        </a>
      </div>

      {/* Flipkart-Style Centered Header Search Bar with Autocomplete Suggestions */}
      <div 
        className="header-search-container"
        style={{ position: 'relative' }}
        onFocus={() => setShowSuggestions(true)}
        onBlur={() => {
          // Delay closing to allow onClick events to execute
          setTimeout(() => setShowSuggestions(false), 200);
        }}
      >
        <span className="header-search-icon">
          <Search size={18} />
        </span>
        <input 
          id="header-search-input"
          type="text" 
          className="header-search-input"
          placeholder="Search products, categories, or brands..."
          value={searchQuery || ''}
          onChange={(e) => {
            onSearchChange(e.target.value);
            setShowSuggestions(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setShowSuggestions(false);
              e.currentTarget.blur();
            }
          }}
        />

        {/* Floating suggestions dropdown list */}
        {showSuggestions && searchQuery && searchQuery.trim().length >= 1 && (
          <div style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            width: '100%',
            backgroundColor: '#fff',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
            zIndex: 1000,
            overflow: 'hidden',
            textAlign: 'left'
          }}>
            {getSuggestions().map((suggestion, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  onSearchChange(suggestion.text);
                  setShowSuggestions(false);
                }}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: 'none',
                  backgroundColor: 'transparent',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  transition: 'background-color 0.15s ease',
                  borderBottom: idx < getSuggestions().length - 1 ? '1px solid #f1f5f9' : 'none'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--text-main)' }}>
                  <Search size={14} style={{ color: 'var(--text-light)' }} />
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                    {/* Highlight matching prefix */}
                    {suggestion.text.toLowerCase().startsWith(searchQuery.toLowerCase()) ? (
                      <>
                        <strong style={{ color: 'var(--primary)' }}>{suggestion.text.slice(0, searchQuery.length)}</strong>
                        {suggestion.text.slice(searchQuery.length)}
                      </>
                    ) : (
                      suggestion.text
                    )}
                  </span>
                </div>
                
                {/* Colored visual category/type badge tags */}
                <span style={{
                  fontSize: '0.7rem',
                  padding: '0.2rem 0.5rem',
                  borderRadius: '12px',
                  backgroundColor: suggestion.type === 'category' ? 'var(--primary-light)' : '#f1f5f9',
                  color: suggestion.type === 'category' ? 'var(--primary)' : 'var(--text-muted)',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.02em'
                }}>
                  {suggestion.type}
                </span>
              </button>
            ))}
            
            {getSuggestions().length === 0 && (
              <div style={{ padding: '1rem', fontSize: '0.8rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                No recommendations found for "{searchQuery}"
              </div>
            )}
          </div>
        )}
      </div>

      <div className="header-right">
        {/* Filters Trigger (Only present after login) */}
        {isLoggedIn && (
          <button 
            id="btn-toggle-filters"
            className="btn-filter-toggle" 
            onClick={onToggleFilters}
          >
            <SlidersHorizontal size={18} />
            <span>Filters</span>
          </button>
        )}

        {/* Login or User Profile */}
        {!isLoggedIn ? (
          <button 
            id="btn-login-trigger"
            className="btn-login" 
            onClick={handleLogin}
          >
            <LogIn size={18} />
            <span>Login</span>
          </button>
        ) : (
          <div 
            className="user-profile-menu"
            onMouseEnter={() => setShowProfileDropdown(true)}
            onMouseLeave={() => setShowProfileDropdown(false)}
          >
            <button 
              id="btn-profile-trigger"
              className="btn-profile-trigger" 
              onClick={handleProfileClick}
            >
              <div className="profile-avatar" style={{ background: 'linear-gradient(135deg, #0051b3, #00d2ff)' }}>
                {(userName || 'A')[0].toUpperCase()}
              </div>
              <span>{userName || 'abhsbha'}</span>
              <ChevronDown size={14} />
            </button>

            {showProfileDropdown && (
              <div className="profile-dropdown" id="profile-menu-dropdown">
                <div className="profile-dropdown-header">
                  Hi, <span>{userName || 'abhsbha'}</span>
                </div>
                <button className="profile-dropdown-item">
                  <Package size={16} />
                  <span>My Orders</span>
                </button>
                <button className="profile-dropdown-item">
                  <Gift size={16} />
                  <span>My Referrals</span>
                </button>
                <button className="profile-dropdown-item">
                  <Wallet size={16} />
                  <span>Wallet</span>
                </button>
                <button className="profile-dropdown-item">
                  <Heart size={16} />
                  <span>Wishlist</span>
                </button>
                <button className="profile-dropdown-item">
                  <Bell size={16} />
                  <span>Notifications</span>
                </button>
                <button 
                  className="profile-dropdown-item logout" 
                  onClick={handleLogout}
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Wishlist Trigger (placed after profile icon, without number badge) */}
        <button 
          id="btn-wishlist-trigger"
          className="btn-cart-trigger" 
          onClick={onToggleWishlist}
          title="View Wishlist"
          aria-label="View wishlist"
        >
          <Heart 
            size={18} 
            fill="none" 
            stroke="currentColor" 
          />
        </button>

        {/* Cart Trigger */}
        <button 
          id="btn-cart-trigger"
          className="btn-cart-trigger" 
          onClick={onToggleCart}
        >
          <ShoppingBag size={18} />
          <span className="cart-count-badge">{cartCount}</span>
        </button>
      </div>
    </header>
  );
}
