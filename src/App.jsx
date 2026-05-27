import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryBar from './components/CategoryBar';
import FilterSidebar from './components/FilterSidebar';
import NewLaunchesRow from './components/NewLaunchesRow';
import ProductCard from './components/ProductCard';
import ProductDetailsModal from './components/ProductDetailsModal';
import CartSidebar from './components/CartSidebar';
import WishlistSidebar from './components/WishlistSidebar';
import CheckoutForm from './components/CheckoutForm';
import AuthModal from './components/AuthModal';
import CheckoutPage from './components/CheckoutPage';
import { PRODUCTS_DB } from './data/products';
import { Sparkles, ShoppingBag } from 'lucide-react';

export default function App() {
  // App States
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState('home'); // 'home' | 'checkout'
  const [catalogPage, setCatalogPage] = useState(1);
  
  // Sidebar/Modal States
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Drag states for full-screen blur and bottom panel
  const [isDragging, setIsDragging] = useState(false);
  const [isBottomDragOver, setIsBottomDragOver] = useState(false);

  // User Login States
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('abhsbha');
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // PAN Eligibility Checker States
  const [panInput, setPanInput] = useState('');
  const [panStatus, setPanStatus] = useState('idle'); // 'idle' | 'checking' | 'eligible' | 'invalid'
  const [panLimit, setPanLimit] = useState(0);

  const handleCheckPanEligibility = (e) => {
    e.preventDefault();
    if (!panInput) return;
    
    // PAN regex: 5 letters, 4 digits, 1 letter (e.g. ABCDE1234F)
    const regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/i;
    if (!regex.test(panInput.trim())) {
      setPanStatus('invalid');
      return;
    }
    
    setPanStatus('checking');
    
    // Simulate eligibility checking delay
    setTimeout(() => {
      setPanStatus('eligible');
      // Generate randomized premium limit (60k to 150k INR)
      const randomizedLimit = Math.floor(65000 + Math.random() * 85000);
      setPanLimit(randomizedLimit);
    }, 1200);
  };

  // Sidebar Filter States
  const [activeFilters, setActiveFilters] = useState({
    categories: [], // Multi-select in filter sidebar
    minPrice: 0,
    maxPrice: 25000,
    minRating: 'all',
    brands: [],
    clothingTypes: [],
    rams: [],
    processors: [],
    displays: [],
    sortBy: 'none' // 'none' | 'price-low-high' | 'price-high-low'
  });

  // Toggle user login
  const handleLoginToggle = () => {
    if (isLoggedIn) {
      setIsLoggedIn(false);
      setUserName('abhsbha');
    } else {
      setIsAuthOpen(true);
    }
  };

  // Add to cart by Product Object
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Add to cart by Product ID (Specifically for drag-and-drop event)
  const handleAddToCartById = (id) => {
    const product = PRODUCTS_DB.find((p) => p.id === id);
    if (product) {
      handleAddToCart(product);
    }
  };

  // Update item quantity in cart
  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(id);
    } else {
      setCartItems((prevItems) =>
        prevItems.map((item) =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  // Remove item from cart
  const handleRemoveItem = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Wishlist actions
  const handleToggleWishlist = (product) => {
    setWishlistItems((prevItems) => {
      const exists = prevItems.some((item) => item.id === product.id);
      if (exists) {
        return prevItems.filter((item) => item.id !== product.id);
      } else {
        return [...prevItems, product];
      }
    });
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlistItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };

  // Buy Now - immediately bypasses standard cart addition flow and displays secure checkout page
  const handleBuyNow = (product) => {
    const existsInCart = cartItems.some((item) => item.id === product.id);
    if (!existsInCart) {
      setCartItems((prev) => [...prev, { ...product, quantity: 1 }]);
    }
    setCurrentPage('checkout');
  };

  // Reset cart after a successful checkout order
  const handleOrderSuccess = () => {
    setCartItems([]);
  };

  // Toggle Category multi-select filter in the sidebar
  const handleToggleCategoryFilter = (catId) => {
    setActiveFilters((prev) => {
      const isSelected = prev.categories.includes(catId);
      const newCategories = isSelected
        ? prev.categories.filter((c) => c !== catId)
        : [...prev.categories, catId];
      return { ...prev, categories: newCategories };
    });
    setCatalogPage(1);
  };

  // Handle Price Range Filter Slider
  const handlePriceChange = (minVal, maxVal) => {
    setActiveFilters((prev) => ({ ...prev, minPrice: minVal, maxPrice: maxVal }));
    setCatalogPage(1);
  };

  // Handle Min Rating selector
  const handleRatingChange = (val) => {
    setActiveFilters((prev) => ({ ...prev, minRating: val }));
    setCatalogPage(1);
  };

  // Handle toggling other facets in the sidebar
  const handleToggleBrandFilter = (brand) => {
    setActiveFilters((prev) => {
      const isSelected = prev.brands.includes(brand);
      const newBrands = isSelected ? prev.brands.filter(b => b !== brand) : [...prev.brands, brand];
      return { ...prev, brands: newBrands };
    });
    setCatalogPage(1);
  };

  const handleToggleClothingTypeFilter = (cType) => {
    setActiveFilters((prev) => {
      const isSelected = prev.clothingTypes.includes(cType);
      const newTypes = isSelected ? prev.clothingTypes.filter(c => c !== cType) : [...prev.clothingTypes, cType];
      return { ...prev, clothingTypes: newTypes };
    });
    setCatalogPage(1);
  };

  const handleToggleRamFilter = (ram) => {
    setActiveFilters((prev) => {
      const isSelected = prev.rams.includes(ram);
      const newRams = isSelected ? prev.rams.filter(r => r !== ram) : [...prev.rams, ram];
      return { ...prev, rams: newRams };
    });
    setCatalogPage(1);
  };

  const handleToggleProcessorFilter = (proc) => {
    setActiveFilters((prev) => {
      const isSelected = prev.processors.includes(proc);
      const newProcs = isSelected ? prev.processors.filter(p => p !== proc) : [...prev.processors, proc];
      return { ...prev, processors: newProcs };
    });
    setCatalogPage(1);
  };

  const handleToggleDisplayFilter = (disp) => {
    setActiveFilters((prev) => {
      const isSelected = prev.displays.includes(disp);
      const newDisps = isSelected ? prev.displays.filter(d => d !== disp) : [...prev.displays, disp];
      return { ...prev, displays: newDisps };
    });
    setCatalogPage(1);
  };

  const handleSortChange = (sortMode) => {
    setActiveFilters((prev) => ({ ...prev, sortBy: sortMode }));
    setCatalogPage(1);
  };

  // Reset all sidebar filters
  const handleClearAllFilters = () => {
    setActiveFilters({
      categories: [],
      minPrice: 0,
      maxPrice: 25000,
      minRating: 'all',
      brands: [],
      clothingTypes: [],
      rams: [],
      processors: [],
      displays: [],
      sortBy: 'none'
    });
    setCatalogPage(1);
  };

  // Sync CategoryBar choice to App Category state
  const handleSelectCategoryBar = (catId) => {
    setActiveCategory(catId);
    setCatalogPage(1);
    
    // Clear sidebar multi-select categories to prevent confusing filter overrides
    setActiveFilters((prev) => ({ ...prev, categories: [] }));
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
    setCatalogPage(1);
  };

  // Calculate items count and subtotal
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  
  // Shipping, handling, packing delivery breakdown
  const shippingCharges = 0;
  const handlingCharges = cartSubtotal > 2000 || cartSubtotal === 0 ? 0 : 19;
  const packingCharges = 0;
  const deliveryCharges = 0;
  const totalCartValue = cartSubtotal + shippingCharges + handlingCharges + packingCharges + deliveryCharges;

  // Dynamic attribute extraction helpers for faceted filtering
  const getProductBrand = (product) => {
    const title = product.title.toLowerCase();
    if (product.category === 'mobiles') {
      if (title.includes("iphone")) return "Apple";
      if (title.includes("samsung")) return "Samsung";
      if (title.includes("pixel") || title.includes("google")) return "Google";
      if (title.includes("motorola") || title.includes("razr")) return "Motorola";
      if (title.includes("realme")) return "Realme";
      if (title.includes("redmi") || title.includes("xiaomi")) return "Xiaomi/Redmi";
      return "Other Brands";
    }
    if (product.category === 'fashion') {
      if (title.includes("urban") || title.includes("denim")) return "Urban Denim";
      if (title.includes("apex")) return "Apex Sports";
      if (title.includes("vintage")) return "Vintage Classics";
      if (title.includes("cozy")) return "CozyKnit";
      if (title.includes("explorer")) return "Explorer";
      if (title.includes("cloud")) return "CloudSoft";
      return "Shopper Style";
    }
    if (product.category === 'appliances') {
      if (title.includes("lg")) return "LG";
      if (title.includes("samsung")) return "Samsung";
      if (title.includes("dyson")) return "Dyson";
      if (title.includes("philips")) return "Philips";
      if (title.includes("panasonic")) return "Panasonic";
      return "Premium Brands";
    }
    if (product.category === 'electronics') {
      if (title.includes("volt")) return "VoltSound";
      if (title.includes("aero")) return "AeroWatch";
      if (title.includes("charge")) return "ChargeBeam";
      if (title.includes("micro")) return "ProStreamer";
      if (title.includes("nomad")) return "NomadGo";
      if (title.includes("apex")) return "Apex Gaming";
      if (title.includes("pulse")) return "PulseFit";
      return "Other Brands";
    }
    const words = product.title.split(' ');
    return words[0] || "Other Brands";
  };

  const getProductClothingType = (product) => {
    const title = product.title.toLowerCase();
    if (title.includes("shirt") || title.includes("linen")) return "Shirts";
    if (title.includes("pant") || title.includes("jogger") || title.includes("jeans")) return "Pants";
    return "Tees"; // tees, hoodie, jacket, sweater
  };

  const getProductRam = (product) => {
    const ramOptions = ["6 GB", "8 GB", "12 GB", "16 GB"];
    return ramOptions[product.id % ramOptions.length];
  };

  const getProductProcessor = (product) => {
    const procOptions = ["Snapdragon 8 Gen 3", "Snapdragon 8 Elite", "Apple A18 Pro", "MediaTek Dimensity 9400"];
    const title = product.title.toLowerCase();
    if (title.includes("iphone")) return "Apple A18 Pro";
    if (title.includes("samsung")) return "Snapdragon 8 Gen 3";
    if (title.includes("pixel")) return "Snapdragon 8 Gen 3";
    if (title.includes("motorola") || title.includes("razr")) return "Snapdragon 8 Elite";
    if (title.includes("redmi")) return "MediaTek Dimensity 9400";
    return procOptions[product.id % procOptions.length];
  };

  const getProductDisplay = (product) => {
    const dispOptions = ["Super AMOLED", "Dynamic AMOLED 2X", "Super Retina XDR OLED", "Liquid Retina IPS LCD"];
    const title = product.title.toLowerCase();
    if (title.includes("iphone")) return "Super Retina XDR OLED";
    if (title.includes("samsung")) return "Dynamic AMOLED 2X";
    if (title.includes("pixel")) return "Super AMOLED";
    if (title.includes("redmi") || title.includes("realme")) return "Super AMOLED";
    return dispOptions[product.id % dispOptions.length];
  };

  // Filter products reactively based on active categories, search terms, slider price, ratings, and active faceted filters
  const filteredProducts = PRODUCTS_DB.filter((product) => {
    // 1. Search filter (check title and category)
    const matchesSearch =
      searchQuery.trim() === '' ||
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Category filter (prioritize sidebar multi-select, fallback to hero bar)
    let matchesCategory = true;
    if (activeFilters.categories.length > 0) {
      matchesCategory = activeFilters.categories.includes(product.category);
    } else if (activeCategory !== 'all') {
      matchesCategory = product.category === activeCategory;
    }

    // 3. Price filter
    const matchesPrice = product.price >= (activeFilters.minPrice || 0) && product.price <= activeFilters.maxPrice;

    // 4. Rating filter
    let matchesRating = true;
    if (activeFilters.minRating !== 'all') {
      matchesRating = product.rating >= Number(activeFilters.minRating);
    }

    // 5. Brand filter
    let matchesBrand = true;
    if (activeFilters.brands && activeFilters.brands.length > 0) {
      matchesBrand = activeFilters.brands.includes(getProductBrand(product));
    }

    // 6. Clothing type filter
    let matchesClothing = true;
    if (activeFilters.clothingTypes && activeFilters.clothingTypes.length > 0 && product.category === 'fashion') {
      matchesClothing = activeFilters.clothingTypes.includes(getProductClothingType(product));
    }

    // 7. RAM filter
    let matchesRam = true;
    if (activeFilters.rams && activeFilters.rams.length > 0 && product.category === 'mobiles') {
      matchesRam = activeFilters.rams.includes(getProductRam(product));
    }

    // 8. Processor filter
    let matchesProcessor = true;
    if (activeFilters.processors && activeFilters.processors.length > 0 && product.category === 'mobiles') {
      matchesProcessor = activeFilters.processors.includes(getProductProcessor(product));
    }

    // 9. Display filter
    let matchesDisplay = true;
    if (activeFilters.displays && activeFilters.displays.length > 0 && product.category === 'mobiles') {
      matchesDisplay = activeFilters.displays.includes(getProductDisplay(product));
    }

    return matchesSearch && matchesCategory && matchesPrice && matchesRating && matchesBrand && matchesClothing && matchesRam && matchesProcessor && matchesDisplay;
  });

  // Sort reactively based on price sorting selection
  let sortedProducts = [...filteredProducts];
  if (activeFilters.sortBy === 'price-low-high') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (activeFilters.sortBy === 'price-high-low') {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  // Slicing to exactly 16 products per page, with no repetition or extra pagination details
  const paginatedProducts = sortedProducts.slice(0, 16);

  return (
    <div className="app-container">
      {/* Full-screen Backdrop Blur Overlay when dragging */}
      {isDragging && <div className="drag-backdrop-blur" />}

      {/* Header bar */}
      <Header 
        cartCount={totalCartCount} 
        wishlistCount={wishlistItems.length}
        onToggleCart={() => setCurrentPage(currentPage === 'checkout' ? 'home' : 'checkout')}
        onToggleWishlist={() => setIsWishlistOpen(!isWishlistOpen)}
        onToggleFilters={() => setIsFiltersOpen(!isFiltersOpen)}
        isLoggedIn={isLoggedIn}
        onLoginToggle={handleLoginToggle}
        userName={userName}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />

      {currentPage === 'checkout' ? (
        <main className="main-content">
          <CheckoutPage 
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={() => setCartItems([])}
            onGoBack={() => setCurrentPage('home')}
            onAddToCart={handleAddToCart}
          />
        </main>
      ) : (
        <>
          {/* Hero layout with search */}
          <Hero 
            onSelectCategory={handleSelectCategoryBar}
          />

          {/* Main product display area */}
          <main className="main-content">
            
            {/* Categories select bar */}
            <CategoryBar 
              activeCategory={activeCategory} 
              onSelectCategory={handleSelectCategoryBar}
            />
            
            {/* Horizontal New Launches Section with Dynamic Category-Synced Gradients */}
            <NewLaunchesRow 
              products={filteredProducts}
              activeCategory={activeCategory}
              onAddToCart={handleAddToCart}
              onOpenDetails={setSelectedProduct}
              wishlistItems={wishlistItems}
              onToggleWishlist={handleToggleWishlist}
              cartItems={cartItems}
              onBuyNow={handleBuyNow}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={() => setIsDragging(false)}
              onGoToCart={() => { setCurrentPage('checkout'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            />

            <section className="catalog-section" id="catalog-browsing-section">
              <div className="catalog-header">
                <div>
                  <h2 className="catalog-title">
                    {activeCategory === 'all' 
                      ? 'All Products' 
                      : activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)
                    }
                  </h2>
                  <div className="catalog-meta">
                    Showing {paginatedProducts.length} products
                  </div>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="no-products">
                  <Sparkles size={40} className="text-light" />
                  <h3>No products found</h3>
                  <p>We couldn't find any products matching your selected search or filters.</p>
                  <button 
                    className="btn-filter-toggle"
                    onClick={() => {
                      handleClearAllFilters();
                      setActiveCategory('all');
                      setSearchQuery('');
                    }}
                  >
                    Reset all filters
                  </button>
                </div>
              ) : (
                <div className="product-grid" id="product-cards-grid">
                  {paginatedProducts.map((product) => {
                    const isWishlisted = wishlistItems.some((w) => w.id === product.id);
                    const isInCart = cartItems.some((c) => c.id === product.id);

                    return (
                      <ProductCard 
                        key={product.id} 
                        product={product} 
                        onAddToCart={handleAddToCart}
                        onOpenDetails={setSelectedProduct}
                        isWishlisted={isWishlisted}
                        onToggleWishlist={handleToggleWishlist}
                        isInCart={isInCart}
                        onBuyNow={handleBuyNow}
                        onDragStart={() => setIsDragging(true)}
                        onDragEnd={() => setIsDragging(false)}
                        onGoToCart={() => { setCurrentPage('checkout'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      />
                    );
                  })}
                </div>
              )}
            </section>

            {/* 1st Landing Page Bank & Product EMI Banners (Only on first landing page) */}
            {currentPage === 'home' && activeCategory === 'all' && (
              <section className="promotional-banner-section" style={{
                marginTop: '3.5rem',
                marginBottom: '2.5rem',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
              }}>
                {/* Part 1: High-Fidelity PAN-based No-Cost EMI Bank Banner */}
                <div style={{
                  background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                  borderRadius: '20px',
                  padding: '2.5rem 2.25rem',
                  border: '1px solid #bae6fd',
                  boxShadow: '0 8px 30px rgba(14,165,233,0.04)',
                  display: 'flex',
                  flexDirection: 'row',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '2rem',
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Decorative background shapes */}
                  <div style={{
                    position: 'absolute',
                    width: '200px',
                    height: '200px',
                    backgroundColor: 'rgba(56,189,248,0.15)',
                    borderRadius: '50%',
                    top: '-80px',
                    left: '-50px',
                    filter: 'blur(30px)',
                    pointerEvents: 'none'
                  }} />

                  {/* Left Content Column */}
                  <div style={{ zIndex: 2, flex: '1 1 500px', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                    {/* green badge Shopper EMI */}
                    <div style={{
                      backgroundColor: '#00473e',
                      color: '#fff',
                      borderRadius: '8px',
                      padding: '0.4rem 0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      width: 'fit-content',
                      fontWeight: 900,
                      fontSize: '0.9rem',
                      fontFamily: 'Outfit, sans-serif',
                      boxShadow: '0 4px 10px rgba(0,71,62,0.15)'
                    }}>
                      <span style={{ color: '#fbbf24' }}>📅</span>
                      <span>Shopper EMI</span>
                    </div>

                    <h4 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1e3a8a', margin: '0.5rem 0 0 0', fontFamily: 'Outfit, sans-serif' }}>
                      No bank? No card? No problem!
                    </h4>
                    <h2 style={{ fontSize: '2.3rem', fontWeight: 900, color: '#1e3a8a', lineHeight: '2.8rem', margin: 0, fontFamily: 'Outfit, sans-serif' }}>
                      Unlock No cost EMIs<br />with just your PAN.
                    </h2>
                    {/* Partner bank/agency logos */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
                      <div style={{ backgroundColor: '#fff', padding: '0.45rem 0.85rem', borderRadius: '6px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', fontWeight: 850, color: '#dc2626', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                        <span>🔺 Chola</span>
                      </div>
                      <div style={{ backgroundColor: '#fff', padding: '0.45rem 0.85rem', borderRadius: '6px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', fontWeight: 850, color: '#1e3a8a', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                        <span>📶 DMI FINANCE</span>
                      </div>
                      <div style={{ backgroundColor: '#fff', padding: '0.45rem 0.85rem', borderRadius: '6px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', fontWeight: 850, color: '#db2777', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                        <span>🔷 Fibe</span>
                      </div>
                      <div style={{ backgroundColor: '#fff', padding: '0.45rem 0.85rem', borderRadius: '6px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.72rem', fontWeight: 850, color: '#16a34a', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
                        <span>🍀 TVSCREDIT</span>
                      </div>
                    </div>

                    {/* INTERACTIVE ELIGIBILITY CHECKER */}
                    {panStatus === 'eligible' ? (
                      <div style={{
                        marginTop: '1.25rem',
                        background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
                        border: '1.5px solid #bbf7d0',
                        borderRadius: '12px',
                        padding: '0.85rem 1.25rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.85rem',
                        animation: 'fadeIn 0.3s ease-in-out',
                        maxWidth: '480px',
                        boxShadow: '0 6px 15px rgba(22,163,74,0.06)'
                      }}>
                        <div style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          backgroundColor: '#16a34a',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#fff',
                          fontSize: '1rem',
                          fontWeight: 'bold',
                          boxShadow: '0 4px 10px rgba(22,163,74,0.2)'
                        }}>
                          ✓
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#14532d' }}>Congratulations! You are Eligible!</span>
                          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#166534', marginTop: '0.08rem' }}>
                            Approved Credit Limit: <strong style={{ color: '#15803d', fontSize: '0.82rem', fontWeight: 900 }}>₹{panLimit.toLocaleString('en-IN')}</strong> at 0% Interest EMI
                          </span>
                        </div>
                        <button 
                          type="button" 
                          onClick={() => { setPanStatus('idle'); setPanInput(''); }}
                          style={{
                            marginLeft: 'auto',
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            color: '#166534',
                            textDecoration: 'underline',
                            cursor: 'pointer',
                            border: 'none',
                            background: 'transparent'
                          }}
                        >
                          Reset
                        </button>
                      </div>
                    ) : panStatus === 'checking' ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem', color: '#1d4ed8', fontWeight: 800, fontSize: '0.82rem' }}>
                        <div style={{
                          width: '16px',
                          height: '16px',
                          border: '2px solid transparent',
                          borderTopColor: '#0066ff',
                          borderRadius: '50%',
                          animation: 'spin-slow 0.8s linear infinite'
                        }} />
                        <span>Verifying credit profile with Bureau partners...</span>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '1.25rem' }}>
                        <form onSubmit={handleCheckPanEligibility} style={{ display: 'flex', gap: '0.5rem', maxWidth: '440px' }}>
                          <input 
                            type="text" 
                            placeholder="Enter 10-digit PAN (e.g. ABCDE1234F)" 
                            value={panInput}
                            onChange={(e) => setPanInput(e.target.value.toUpperCase())}
                            style={{
                              flexGrow: 1,
                              padding: '0.6rem 0.85rem',
                              border: panStatus === 'invalid' ? '1.5px solid #ef4444' : '1px solid #bae6fd',
                              borderRadius: '8px',
                              outline: 'none',
                              fontSize: '0.82rem',
                              backgroundColor: '#fff',
                              fontWeight: 650,
                              color: '#1e3a8a'
                            }}
                            maxLength={10}
                            required
                          />
                          <button 
                            type="submit"
                            style={{
                              backgroundColor: '#0066ff',
                              color: '#fff',
                              padding: '0.6rem 1.1rem',
                              borderRadius: '8px',
                              fontWeight: 750,
                              fontSize: '0.8rem',
                              boxShadow: '0 4px 10px rgba(0, 102, 255, 0.15)',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap'
                            }}
                          >
                            Check Limit
                          </button>
                        </form>
                        {panStatus === 'invalid' && (
                          <span style={{ color: '#ef4444', fontSize: '0.72rem', fontWeight: 700, marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                            ⚠️ Please enter a valid 10-digit alphanumeric PAN format (e.g. ABCDE1234F).
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Right Illustration Column (High Fidelity CSS Pedestals) */}
                  {/* Right Illustration Column (Realistic Floating Display Shelf) */}
                  <div style={{
                    zIndex: 2,
                    flex: '0 1 350px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1.25rem',
                    position: 'relative',
                    marginTop: '1rem',
                    minHeight: '170px'
                  }}>
                    {/* Glass Shelf Background */}
                    <div style={{
                      position: 'absolute',
                      bottom: '22px',
                      width: '90%',
                      height: '8px',
                      background: 'rgba(255, 255, 255, 0.75)',
                      backdropFilter: 'blur(8px)',
                      borderRadius: '4px',
                      border: '1px solid rgba(255, 255, 255, 0.5)',
                      boxShadow: '0 8px 24px rgba(0,102,255,0.06)',
                      zIndex: 1
                    }} />

                    {/* Product 1: Canon Printer */}
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      zIndex: 2,
                      transform: 'translateY(-10px)',
                      transition: 'transform 0.3s ease'
                    }}>
                      <div style={{
                        width: '78px',
                        height: '78px',
                        borderRadius: '14px',
                        backgroundColor: '#fff',
                        border: '1px solid rgba(0, 102, 255, 0.1)',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '6px'
                      }}>
                        <img 
                          src="https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=150&q=80" 
                          alt="Canon Printer" 
                          style={{ width: '85%', height: '85%', objectFit: 'contain' }}
                        />
                      </div>
                      <span style={{ fontSize: '0.68rem', fontWeight: 900, color: '#1e3a8a', backgroundColor: '#e0f2fe', padding: '0.15rem 0.45rem', borderRadius: '4px', border: '1px solid #bae6fd' }}>Canon</span>
                    </div>

                    {/* Product 2: MacBook Laptop */}
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      zIndex: 2,
                      transform: 'translateY(-22px)',
                      transition: 'transform 0.3s ease'
                    }}>
                      <div style={{
                        width: '94px',
                        height: '94px',
                        borderRadius: '16px',
                        backgroundColor: '#fff',
                        border: '1px solid rgba(0, 102, 255, 0.1)',
                        boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '6px'
                      }}>
                        <img 
                          src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=150&q=80" 
                          alt="MacBook Air" 
                          style={{ width: '90%', height: '90%', objectFit: 'contain' }}
                        />
                      </div>
                      <span style={{ fontSize: '0.68rem', fontWeight: 900, color: '#1e3a8a', backgroundColor: '#e0f2fe', padding: '0.15rem 0.45rem', borderRadius: '4px', border: '1px solid #bae6fd' }}>MacBook</span>
                    </div>

                    {/* Product 3: Sony Headphones */}
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      zIndex: 2,
                      transform: 'translateY(-10px)',
                      transition: 'transform 0.3s ease'
                    }}>
                      <div style={{
                        width: '78px',
                        height: '78px',
                        borderRadius: '14px',
                        backgroundColor: '#fff',
                        border: '1px solid rgba(0, 102, 255, 0.1)',
                        boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '6px'
                      }}>
                        <img 
                          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=150&q=80" 
                          alt="Sony Headphones" 
                          style={{ width: '85%', height: '85%', objectFit: 'contain' }}
                        />
                      </div>
                      <span style={{ fontSize: '0.68rem', fontWeight: 900, color: '#1e3a8a', backgroundColor: '#e0f2fe', padding: '0.15rem 0.45rem', borderRadius: '4px', border: '1px solid #bae6fd' }}>Sony</span>
                    </div>
                  </div>
                </div>

                {/* Part 2: Product EMI / Card Discount Grid (iPhone, MacBook, Galaxy S25 Ultra, Luxury Furniture) */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                  gap: '1.25rem',
                  width: '100%'
                }}>
                  {/* Card 1: iPhone */}
                  <div style={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease'
                  }}>
                    <div style={{
                      background: 'linear-gradient(to bottom, #ffe4e6 0%, #fff 100%)',
                      padding: '1.25rem 1rem 0.5rem 1rem',
                      textAlign: 'center',
                      fontWeight: 900,
                      fontSize: '1.05rem',
                      color: '#0f172a',
                      fontFamily: 'Outfit, sans-serif'
                    }}>
                      iPhone 17 Pro Max
                    </div>
                    <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem' }}>
                      <img 
                        src="https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=300&q=80" 
                        alt="iPhone 17 Pro Max" 
                        style={{ height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <div style={{
                      backgroundColor: '#f8fafc',
                      padding: '0.85rem 1rem',
                      borderTop: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        border: '2px solid #fff',
                        boxShadow: '0 2px 6px rgba(217,119,6,0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '1rem',
                        fontWeight: 'bold'
                      }}>
                        🪙
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 900, color: '#0f172a' }}>*Add. ₹5,000 Off</span>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>on exchange / HDFC</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 2: MacBook */}
                  <div style={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease'
                  }}>
                    <div style={{
                      background: 'linear-gradient(to bottom, #e0f2fe 0%, #fff 100%)',
                      padding: '1.25rem 1rem 0.5rem 1rem',
                      textAlign: 'center',
                      fontWeight: 900,
                      fontSize: '1.05rem',
                      color: '#0f172a',
                      fontFamily: 'Outfit, sans-serif'
                    }}>
                      MacBook Air M3
                    </div>
                    <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem' }}>
                      <img 
                        src="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=300&q=80" 
                        alt="MacBook Air M3" 
                        style={{ height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <div style={{
                      backgroundColor: '#f8fafc',
                      padding: '0.85rem 1rem',
                      borderTop: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        border: '2px solid #fff',
                        boxShadow: '0 2px 6px rgba(217,119,6,0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '1rem',
                        fontWeight: 'bold'
                      }}>
                        🪙
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 900, color: '#0f172a' }}>*No-Cost EMI from ₹4,499</span>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>up to 12 months</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Galaxy S25 Ultra */}
                  <div style={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease'
                  }}>
                    <div style={{
                      background: 'linear-gradient(to bottom, #ecfdf5 0%, #fff 100%)',
                      padding: '1.25rem 1rem 0.5rem 1rem',
                      textAlign: 'center',
                      fontWeight: 900,
                      fontSize: '1.05rem',
                      color: '#0f172a',
                      fontFamily: 'Outfit, sans-serif'
                    }}>
                      Galaxy S25 Ultra
                    </div>
                    <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem' }}>
                      <img 
                        src="https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?auto=format&fit=crop&w=300&q=80" 
                        alt="Galaxy S25 Ultra" 
                        style={{ height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <div style={{
                      backgroundColor: '#f8fafc',
                      padding: '0.85rem 1rem',
                      borderTop: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        border: '2px solid #fff',
                        boxShadow: '0 2px 6px rgba(217,119,6,0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '1rem',
                        fontWeight: 'bold'
                      }}>
                        🪙
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 900, color: '#0f172a' }}>*Add. ₹8,000 Off</span>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>on exchange / ICICI</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 4: Luxury Furniture */}
                  <div style={{
                    backgroundColor: '#fff',
                    borderRadius: '16px',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease'
                  }}>
                    <div style={{
                      background: 'linear-gradient(to bottom, #faf5ff 0%, #fff 100%)',
                      padding: '1.25rem 1rem 0.5rem 1rem',
                      textAlign: 'center',
                      fontWeight: 900,
                      fontSize: '1.05rem',
                      color: '#0f172a',
                      fontFamily: 'Outfit, sans-serif'
                    }}>
                      Luxury Furniture
                    </div>
                    <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem' }}>
                      <img 
                        src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=80" 
                        alt="Luxury Furniture" 
                        style={{ height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <div style={{
                      backgroundColor: '#f8fafc',
                      padding: '0.85rem 1rem',
                      borderTop: '1px solid var(--border-color)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                        border: '2px solid #fff',
                        boxShadow: '0 2px 6px rgba(217,119,6,0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '1rem',
                        fontWeight: 'bold'
                      }}>
                        🪙
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '0.75rem', fontWeight: 900, color: '#0f172a' }}>*No-Cost EMI from ₹1,899</span>
                        <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>with zero down-payment</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </main>
        </>
      )}

      {/* Centered Large Dotted Drop-Zone Overlay */}
      {isDragging && (
        <div 
          className={`bottom-drag-bar ${isBottomDragOver ? 'drag-over' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsBottomDragOver(true);
          }}
          onDragLeave={() => setIsBottomDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsBottomDragOver(false);
            const idStr = e.dataTransfer.getData('text/plain');
            if (idStr) {
              handleAddToCartById(Number(idStr));
            }
          }}
        >
          <div className="bottom-drag-content">
            <ShoppingBag size={80} className="bottom-drag-icon" />
            <h2 style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--text-main)', fontFamily: 'Outfit, sans-serif', marginTop: '0.5rem', marginBottom: '0.2rem' }}>
              Drop to Add to Cart
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', maxWidth: '420px', lineHeight: '1.45rem', margin: 0 }}>
              Release the product card inside this box to instantly add it to your shopping cart.
            </p>
          </div>
        </div>
      )}

      {/* Filter Sidebar overlay (Only present after login) */}
      {isLoggedIn && (
        <FilterSidebar 
          isOpen={isFiltersOpen}
          onClose={() => setIsFiltersOpen(false)}
          activeCategories={activeFilters.categories}
          onToggleCategory={handleToggleCategoryFilter}
          minPrice={activeFilters.minPrice || 0}
          maxPrice={activeFilters.maxPrice}
          onPriceChange={handlePriceChange}
          minRating={activeFilters.minRating}
          onRatingChange={handleRatingChange}
          activeBrands={activeFilters.brands}
          onToggleBrand={handleToggleBrandFilter}
          activeClothingTypes={activeFilters.clothingTypes}
          onToggleClothingType={handleToggleClothingTypeFilter}
          activeRams={activeFilters.rams}
          onToggleRam={handleToggleRamFilter}
          activeProcessors={activeFilters.processors}
          onToggleProcessor={handleToggleProcessorFilter}
          activeDisplays={activeFilters.displays}
          onToggleDisplay={handleToggleDisplayFilter}
          activeSort={activeFilters.sortBy}
          onSortChange={handleSortChange}
          onClearAll={handleClearAllFilters}
          activeCategorySelection={activeCategory}
        />
      )}

      {/* Cart Sidebar overlay */}
      <CartSidebar 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onAddToCartById={handleAddToCartById}
        onCheckout={() => {
          setIsCartOpen(false);
          setCurrentPage('checkout');
        }}
      />

      {/* Wishlist Sidebar overlay */}
      <WishlistSidebar 
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlistItems}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onAddToCart={(product) => {
          handleAddToCart(product);
          // Optional: automatically remove from wishlist upon adding?
        }}
      />

      {/* Product Details Modal overlay */}
      <ProductDetailsModal 
        isOpen={!!selectedProduct}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Checkout Form Modal overlay */}
      <CheckoutForm 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartTotal={totalCartValue}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* Auth Modal overlay */}
      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(name) => {
          setIsLoggedIn(true);
          setUserName(name);
        }}
      />
    </div>
  );
}
