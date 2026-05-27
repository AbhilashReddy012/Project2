import React from 'react';
import ProductCard from './ProductCard';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function NewLaunchesRow({ 
  products, 
  activeCategory, 
  onAddToCart, 
  onOpenDetails,
  wishlistItems,
  onToggleWishlist,
  cartItems,
  onBuyNow,
  onDragStart,
  onDragEnd,
  onGoToCart
}) {
  // Filter only products marked as isNew
  const newLaunches = products.filter(p => p.isNew);

  if (newLaunches.length === 0) return null;

  // Design Specification: High-contrast distinct gradients for each category
  const getGradientStyle = (category) => {
    switch (category) {
      case 'electronics':
        return 'linear-gradient(135deg, #00d2ff 0%, #0066ff 100%)'; /* Cyber Sapphire */
      case 'mobiles':
        return 'linear-gradient(135deg, #e0f7fa 0%, #80deea 100%)'; /* Soft Pastel Cyan/Sky-Blue */
      case 'appliances':
        return 'linear-gradient(135deg, #f3e5f5 0%, #d1c4e9 100%)'; /* Soft Pastel Lavender/Purple */
      case 'fashion':
        return 'linear-gradient(135deg, #ffedd5 0%, #fee2e2 100%)'; /* Sunset Terracotta */
      case 'home':
        return 'linear-gradient(135deg, #dcfce7 0%, #f0fdf4 100%)'; /* Eco Sage Green */
      case 'furniture':
        return 'linear-gradient(135deg, #78350f 0%, #b45309 100%)'; /* Warm Chestnut */
      case 'sports':
        return 'linear-gradient(135deg, #fee2e2 0%, #fef2f2 100%)'; /* Vibrant Active Coral */
      case 'beauty':
        return 'linear-gradient(135deg, #fce7f3 0%, #fae8ff 100%)'; /* Soft Orchid Silk */
      case 'books':
        return 'linear-gradient(135deg, #fef3c7 0%, #fffbeb 100%)'; /* Vintage Gold */
      case 'toys':
        return 'linear-gradient(135deg, #cffafe 0%, #e0f2fe 100%)'; /* Playful Cyan */
      case 'grocery':
        return 'linear-gradient(135deg, #d1fae5 0%, #ecfdf5 100%)'; /* Herbal Mint */
      case 'all':
      default:
        return 'linear-gradient(135deg, #e0f2fe 0%, #ede9fe 100%)'; /* Cosmic Blend */
    }
  };

  // Dynamic header text colors matching specific backgrounds
  const getHeaderTextColor = (category) => {
    switch (category) {
      case 'electronics':
      case 'furniture':
      case 'sports':
        return '#ffffff'; // high-contrast white text for darker gradients
      default:
        return '#0f172a'; // charcoal for lighter pastels (including mobiles and appliances)
    }
  };

  // Dynamic review/subtitle accent color matching gradients
  const getSubtitleColor = (category) => {
    switch (category) {
      case 'electronics':
      case 'furniture':
      case 'sports':
        return '#f8fafc';
      default:
        return '#475569'; // muted slate for lighter pastels
    }
  };

  const isDarkBg = 
    activeCategory === 'electronics' || 
    activeCategory === 'furniture' || 
    activeCategory === 'sports';

  return (
    <section 
      className="new-launches-section"
      style={{ 
        background: getGradientStyle(activeCategory),
        transition: 'background 0.8s cubic-bezier(0.4, 0, 0.2, 1)',
        padding: '2.25rem 1.75rem',
        borderRadius: '16px',
        marginBottom: '2.5rem',
        border: '1px solid rgba(226, 232, 240, 0.3)',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.03)'
      }}
    >
      <div className="new-launches-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <Sparkles size={20} style={{ color: isDarkBg ? '#fff' : '#0066ff' }} fill={isDarkBg ? '#fff' : '#0066ff'} />
          <h3 
            className="new-launches-title" 
            style={{ 
              fontSize: '1.45rem', 
              fontWeight: 800, 
              color: getHeaderTextColor(activeCategory)
            }}
          >
            New Launches
          </h3>
          <span 
            className="new-launches-badge" 
            style={{ 
              backgroundColor: isDarkBg ? 'rgba(255,255,255,0.25)' : 'rgba(0, 102, 255, 0.1)', 
              color: isDarkBg ? '#fff' : '#0066ff', 
              fontSize: '0.75rem', 
              fontWeight: 'bold', 
              padding: '0.2rem 0.5rem', 
              borderRadius: '4px', 
              textTransform: 'uppercase', 
              letterSpacing: '0.05em' 
            }}
          >
            NEW
          </span>
        </div>
        
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.25rem', 
            color: getSubtitleColor(activeCategory), 
            fontSize: '0.85rem', 
            fontWeight: 600 
          }}
        >
          <span>Swipe or scroll</span>
          <ArrowRight size={14} />
        </div>
      </div>

      <div 
        className="new-launches-scroll-container"
        style={{
          display: 'flex',
          gap: '1.25rem',
          overflowX: 'auto',
          padding: '0.5rem 0.25rem 1.25rem 0.25rem',
          scrollbarWidth: 'thin',
          WebkitOverflowScrolling: 'touch'
        }}
      >
        {newLaunches.map(product => {
          const isWishlisted = wishlistItems.some(w => w.id === product.id);
          const isInCart = cartItems.some(c => c.id === product.id);

          return (
            <div 
              key={product.id} 
              style={{ 
                minWidth: '280px', 
                width: '280px', 
                flexShrink: 0 
              }}
            >
              <ProductCard 
                product={product}
                onAddToCart={onAddToCart}
                onOpenDetails={onOpenDetails}
                isWishlisted={isWishlisted}
                onToggleWishlist={onToggleWishlist}
                isInCart={isInCart}
                onBuyNow={onBuyNow}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
                onGoToCart={onGoToCart}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
