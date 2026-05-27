import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight, Zap, Laptop, Shirt, Tv, Coffee } from 'lucide-react';

const FLIPKART_BANNERS = [
  {
    id: 1,
    type: 'realme',
    title: "realme 16T 5G",
    badge: "Shopper Unique",
    promo: "From ₹26,999*",
    highlight: "8000mAh Super Battery",
    specs: "50MP Sony AI Camera",
    background: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
    textColor: '#0f172a',
    accentColor: '#0284c7',
    iconColor: '#0284c7'
  },
  {
    id: 2,
    type: 'helmets',
    title: "Riding Helmets & Gears",
    badge: "Back To Campus",
    promo: "From ₹199",
    highlight: "Vega, Steelbird & More",
    specs: "Certified Safety Standard",
    background: 'linear-gradient(135deg, #f0fdf4 0%, #bbf7d0 100%)',
    textColor: '#0f172a',
    accentColor: '#16a34a',
    iconColor: '#16a34a'
  },
  {
    id: 3,
    type: 'boat',
    title: "boAt Soundbars",
    badge: "India's #1 Audio Brand",
    promo: "Up to 85% Off",
    highlight: "Theater Surround Sound",
    specs: "Bluetooth 5.0 High Fidelity",
    background: 'linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)',
    textColor: '#0f172a',
    accentColor: '#ea580c',
    iconColor: '#ea580c'
  },
  {
    id: 4,
    type: 'laptops',
    title: "MacBook Air & iPads",
    badge: "Mega Tech Deals",
    promo: "From ₹89,900*",
    highlight: "Apple M3 Chip Series",
    specs: "Retina Display Perfection",
    background: 'linear-gradient(135deg, #f5f3ff 0%, #ddd6fe 100%)',
    textColor: '#0f172a',
    accentColor: '#7c3aed',
    iconColor: '#7c3aed'
  },
  {
    id: 5,
    type: 'fashion',
    title: "Summer Cotton Fit",
    badge: "Trending Styles",
    promo: "Buy 1 Get 1 Free",
    highlight: "Premium Organic Cotton",
    specs: "Ultralight Breathable Fit",
    background: 'linear-gradient(135deg, #fff1f2 0%, #fecdd3 100%)',
    textColor: '#0f172a',
    accentColor: '#e11d48',
    iconColor: '#e11d48'
  },
  {
    id: 6,
    type: 'appliances',
    title: "Home Espresso Pro",
    badge: "Smart Kitchens",
    promo: "From ₹4,999*",
    highlight: "15-Bar Pressure System",
    specs: "Rich Creamy Lattes",
    background: 'linear-gradient(135deg, #fafaf9 0%, #e7e5e4 100%)',
    textColor: '#0f172a',
    accentColor: '#57534e',
    iconColor: '#78716c'
  }
];

export default function Hero({ onSelectCategory }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  // Dynamic window resizing listener to control card responsiveness
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCount(1);
      } else if (window.innerWidth < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Automatic slide transitions every 4.8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => {
        const maxSlide = FLIPKART_BANNERS.length - visibleCount;
        if (prevSlide >= maxSlide) {
          return 0;
        }
        return prevSlide + 1;
      });
    }, 4800);
    return () => clearInterval(timer);
  }, [visibleCount]);

  const handleNext = () => {
    setCurrentSlide((prev) => {
      const maxSlide = FLIPKART_BANNERS.length - visibleCount;
      return Math.min(prev + 1, maxSlide);
    });
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  };

  const handleCtaClick = (category) => {
    if (onSelectCategory) {
      if (category === 'realme' || category === 'laptops') {
        onSelectCategory('mobiles');
      } else if (category === 'appliances') {
        onSelectCategory('appliances');
      } else if (category === 'fashion') {
        onSelectCategory('fashion');
      } else {
        onSelectCategory('all');
      }
      
      const catalogEl = document.getElementById('catalog-browsing-section');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const maxSlideIndex = FLIPKART_BANNERS.length - visibleCount;

  return (
    <section 
      className="hero" 
      style={{ 
        maxWidth: '1400px',
        width: '100%',
        margin: '0 auto',
        padding: '2rem 1.5rem 0.5rem 1.5rem',
        borderBottom: 'none',
        background: 'none',
        animation: 'none'
      }}
    >
      {/* Flipkart-Style Promo Banner Multi-Card Slider */}
      <div 
        className="promo-carousel-container"
        style={{
          width: '100%',
          maxWidth: '100%',
          height: '250px',
          position: 'relative',
          overflow: 'hidden',
          margin: '0 auto',
          padding: '0.25rem'
        }}
      >
        <div
          style={{
            display: 'flex',
            width: '100%',
            height: '100%',
            gap: '16px',
            transform: `translateX(-${(100 / visibleCount) * currentSlide}%)`,
            transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
        >
          {FLIPKART_BANNERS.map((deal) => {
            const cardWidth = `calc((100% - ${(visibleCount - 1) * 16}px) / ${visibleCount})`;
            
            return (
              <div
                key={deal.id}
                onClick={() => handleCtaClick(deal.type)}
                style={{
                  minWidth: cardWidth,
                  width: cardWidth,
                  height: '100%',
                  background: deal.background,
                  borderRadius: '16px',
                  boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)',
                  border: '1px solid rgba(0, 102, 255, 0.05)',
                  padding: '1.5rem 1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  color: deal.textColor
                }}
                className="banner-card-hover-scale"
              >
                {/* Brand Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 2 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                    <span 
                      style={{ 
                        backgroundColor: 'rgba(255,255,255,0.7)', 
                        border: '1px solid rgba(0,0,0,0.06)',
                        color: deal.accentColor, 
                        fontSize: '0.625rem', 
                        fontWeight: 800, 
                        padding: '0.2rem 0.5rem', 
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        alignSelf: 'flex-start',
                        fontFamily: 'Outfit, sans-serif'
                      }}
                    >
                      {deal.badge}
                    </span>
                  </div>
                  
                  {/* Floating Minimal Graphic Circle Icon */}
                  <div 
                    style={{ 
                      width: '2.5rem', 
                      height: '2.5rem', 
                      borderRadius: '50%', 
                      backgroundColor: 'rgba(255,255,255,0.65)', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      color: deal.iconColor,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                    }}
                  >
                    {deal.type === 'realme' && <Zap size={18} fill="currentColor" />}
                    {deal.type === 'helmets' && <Sparkles size={18} fill="currentColor" />}
                    {deal.type === 'boat' && <Tv size={18} />}
                    {deal.type === 'laptops' && <Laptop size={18} />}
                    {deal.type === 'fashion' && <Shirt size={18} />}
                    {deal.type === 'appliances' && <Coffee size={18} />}
                  </div>
                </div>

                {/* Banner Titles and specs */}
                <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <h3 
                    style={{ 
                      fontFamily: 'Outfit, sans-serif', 
                      fontSize: '1.25rem', 
                      fontWeight: 800, 
                      margin: 0, 
                      letterSpacing: '-0.015em',
                      color: deal.textColor 
                    }}
                  >
                    {deal.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', margin: '0.1rem 0' }}>
                    <span style={{ fontSize: '1.15rem', fontWeight: 800, color: deal.accentColor }}>{deal.promo}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'rgba(15, 23, 42, 0.7)' }}>{deal.highlight}</div>
                  <div style={{ fontSize: '0.7rem', color: 'rgba(15, 23, 42, 0.5)', marginTop: '0.1rem' }}>{deal.specs}</div>
                </div>

                {/* Elegant bottom arrow CTA link */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', zIndex: 2 }}>
                  <div 
                    style={{ 
                      width: '2rem', 
                      height: '2rem', 
                      borderRadius: '50%', 
                      backgroundColor: '#0f172a', 
                      color: '#fff', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      transition: 'transform 0.2s'
                    }}
                    className="banner-arrow-cta"
                  >
                    <ArrowRight size={14} />
                  </div>
                </div>

                {/* Decorative background visual blurs */}
                <div 
                  style={{ 
                    position: 'absolute', 
                    bottom: '-30px', 
                    left: '-30px', 
                    width: '100px', 
                    height: '100px', 
                    borderRadius: '50%', 
                    backgroundColor: 'rgba(255,255,255,0.4)', 
                    filter: 'blur(15px)', 
                    pointerEvents: 'none' 
                  }} 
                />
              </div>
            );
          })}
        </div>

        {/* Carousel manual navigation arrows */}
        {currentSlide > 0 && (
          <button 
            onClick={handlePrev}
            style={{
              position: 'absolute',
              left: '0.25rem',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 5,
              color: '#0f172a',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(0,0,0,0.05)',
              cursor: 'pointer'
            }}
            aria-label="Previous promo slide"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        {currentSlide < maxSlideIndex && (
          <button 
            onClick={handleNext}
            style={{
              position: 'absolute',
              right: '0.25rem',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 5,
              color: '#0f172a',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
              width: '2.5rem',
              height: '2.5rem',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(0,0,0,0.05)',
              cursor: 'pointer'
            }}
            aria-label="Next promo slide"
          >
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </section>
  );
}
