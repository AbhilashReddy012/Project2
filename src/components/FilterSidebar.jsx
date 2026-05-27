import React, { useState } from 'react';
import { X, Star, Sliders, ArrowUpDown, Tag, Shirt, Smartphone, Cpu, Layers } from 'lucide-react';

export default function FilterSidebar({ 
  isOpen, 
  onClose, 
  activeCategories, 
  onToggleCategory, 
  minPrice = 0,
  maxPrice = 25000, 
  onPriceChange, 
  minRating, 
  onRatingChange,
  activeBrands = [],
  onToggleBrand,
  activeClothingTypes = [],
  onToggleClothingType,
  activeRams = [],
  onToggleRam,
  activeProcessors = [],
  onToggleProcessor,
  activeDisplays = [],
  onToggleDisplay,
  activeSort = 'none',
  onSortChange,
  onClearAll,
  activeCategorySelection = 'all'
}) {
  const [lastActive, setLastActive] = useState('max');

  if (!isOpen) return null;

  // List of all categories for checkboxes/pills
  const categoriesList = [
    { id: 'electronics', label: 'Electronics' },
    { id: 'mobiles', label: 'Mobiles' },
    { id: 'appliances', label: 'Appliances' },
    { id: 'fashion', label: 'Fashion' },
    { id: 'home', label: 'Home' },
    { id: 'furniture', label: 'Furniture' },
    { id: 'sports', label: 'Sports' },
    { id: 'beauty', label: 'Beauty' },
    { id: 'books', label: 'Books' },
    { id: 'toys', label: 'Toys' },
    { id: 'grocery', label: 'Grocery' }
  ];

  const isMobilesActive = activeCategorySelection === 'mobiles' || activeCategories.includes('mobiles');
  const isFashionActive = activeCategorySelection === 'fashion' || activeCategories.includes('fashion');
  const isAppliancesActive = activeCategorySelection === 'appliances' || activeCategories.includes('appliances');
  const isElectronicsActive = activeCategorySelection === 'electronics' || activeCategories.includes('electronics');

  // Dynamically obtain brands list based on active category
  const getBrandsForCategory = () => {
    if (isMobilesActive) return ["Apple", "Samsung", "Google", "Motorola", "Realme", "Xiaomi/Redmi"];
    if (isFashionActive) return ["Urban Denim", "Apex Sports", "Vintage Classics", "CozyKnit", "Explorer", "CloudSoft"];
    if (isAppliancesActive) return ["LG", "Samsung", "Dyson", "Philips", "Panasonic"];
    if (isElectronicsActive) return ["VoltSound", "AeroWatch", "ChargeBeam", "ProStreamer", "NomadGo", "Apex Gaming", "PulseFit"];
    return ["Apple", "Samsung", "LG", "Dyson", "Sony", "Philips", "VoltSound", "Urban Denim", "Nordic Living"];
  };

  const brandsList = getBrandsForCategory();

  // Helper to check if any filters are active
  const hasActiveFilters = 
    activeCategories.length > 0 || 
    minPrice > 0 || 
    maxPrice < 25000 || 
    minRating !== 'all' ||
    activeBrands.length > 0 ||
    activeClothingTypes.length > 0 ||
    activeRams.length > 0 ||
    activeProcessors.length > 0 ||
    activeDisplays.length > 0 ||
    activeSort !== 'none';

  // Format currency
  const formatCurrency = (val) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(val);
  };

  // Percentages for range slider track highlight
  const minPercent = (minPrice / 25000) * 100;
  const maxPercent = (maxPrice / 25000) * 100;

  return (
    <div className="sidebar-backdrop" onClick={onClose}>
      <div className="filter-sidebar-container" onClick={(e) => e.stopPropagation()} id="filter-sidebar" style={{ maxWidth: '420px', fontFamily: 'Inter, sans-serif' }}>
        
        {/* Header */}
        <div className="filter-sidebar-header">
          <h2>
            <Sliders size={20} className="text-primary" />
            <span>Faceted Filters</span>
          </h2>
          <button className="btn-sidebar-close" onClick={onClose} aria-label="Close filters">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="filter-sidebar-content" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', paddingBottom: '3rem' }}>
          
          {/* Refine Results & Clear All */}
          <div>
            <div className="filter-group-header">
              <span className="filter-group-title">Active Filters</span>
              {hasActiveFilters && (
                <button className="btn-clear-all" onClick={onClearAll}>
                  Reset All
                </button>
              )}
            </div>
            
            {/* Active Tags */}
            {hasActiveFilters ? (
              <div className="active-tags-container" id="active-filter-tags" style={{ marginTop: '0.5rem' }}>
                {activeCategories.map(catId => {
                  const catLabel = categoriesList.find(c => c.id === catId)?.label || catId;
                  return (
                    <span key={catId} className="active-tag">
                      {catLabel}
                      <button onClick={() => onToggleCategory(catId)} aria-label={`Remove ${catLabel} filter`}>
                        <X size={12} />
                      </button>
                    </span>
                  );
                })}
                {(minPrice > 0 || maxPrice < 25000) && (
                  <span className="active-tag">
                    Price: {formatCurrency(minPrice)} - {maxPrice >= 25000 ? '₹25,000+' : formatCurrency(maxPrice)}
                    <button onClick={() => onPriceChange(0, 25000)} aria-label="Remove price filter">
                      <X size={12} />
                    </button>
                  </span>
                )}
                {minRating !== 'all' && (
                  <span className="active-tag">
                    {minRating}★ & above
                    <button onClick={() => onRatingChange('all')} aria-label="Remove rating filter">
                      <X size={12} />
                    </button>
                  </span>
                )}
                {activeBrands.map(brand => (
                  <span key={brand} className="active-tag">
                    Brand: {brand}
                    <button onClick={() => onToggleBrand(brand)}>
                      <X size={12} />
                    </button>
                  </span>
                ))}
                {activeClothingTypes.map(cType => (
                  <span key={cType} className="active-tag">
                    Cloth: {cType}
                    <button onClick={() => onToggleClothingType(cType)}>
                      <X size={12} />
                    </button>
                  </span>
                ))}
                {activeRams.map(ram => (
                  <span key={ram} className="active-tag">
                    RAM: {ram}
                    <button onClick={() => onToggleRam(ram)}>
                      <X size={12} />
                    </button>
                  </span>
                ))}
                {activeProcessors.map(proc => (
                  <span key={proc} className="active-tag">
                    CPU: {proc}
                    <button onClick={() => onToggleProcessor(proc)}>
                      <X size={12} />
                    </button>
                  </span>
                ))}
                {activeDisplays.map(disp => (
                  <span key={disp} className="active-tag">
                    Display: {disp}
                    <button onClick={() => onToggleDisplay(disp)}>
                      <X size={12} />
                    </button>
                  </span>
                ))}
                {activeSort !== 'none' && (
                  <span className="active-tag" style={{ backgroundColor: 'var(--primary-light)', borderColor: 'rgba(0,102,255,0.25)', color: 'var(--primary)' }}>
                    Sort: {activeSort === 'price-low-high' ? 'Low → High' : 'High → Low'}
                    <button onClick={() => onSortChange('none')}>
                      <X size={12} />
                    </button>
                  </span>
                )}
              </div>
            ) : (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.25rem 0 0 0' }}>No filters currently applied</p>
            )}
          </div>

          {/* 1. Sort By Price Section (Available for every category!) */}
          <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '1.25rem' }}>
            <div className="filter-group-header" style={{ marginBottom: '0.75rem' }}>
              <span className="filter-group-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ArrowUpDown size={15} style={{ color: 'var(--primary)' }} />
                <span>Sort by Price</span>
              </span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => onSortChange('none')}
                style={{
                  padding: '0.55rem 0.35rem',
                  fontSize: '0.75rem',
                  borderRadius: '8px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: activeSort === 'none' ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                  backgroundColor: activeSort === 'none' ? 'var(--primary-light)' : '#fff',
                  color: activeSort === 'none' ? 'var(--primary)' : 'var(--text-main)',
                  transition: 'all 0.15s ease'
                }}
              >
                Popularity
              </button>
              <button
                type="button"
                onClick={() => onSortChange('price-low-high')}
                style={{
                  padding: '0.55rem 0.35rem',
                  fontSize: '0.75rem',
                  borderRadius: '8px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: activeSort === 'price-low-high' ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                  backgroundColor: activeSort === 'price-low-high' ? 'var(--primary-light)' : '#fff',
                  color: activeSort === 'price-low-high' ? 'var(--primary)' : 'var(--text-main)',
                  transition: 'all 0.15s ease'
                }}
              >
                Low → High
              </button>
              <button
                type="button"
                onClick={() => onSortChange('price-high-low')}
                style={{
                  padding: '0.55rem 0.35rem',
                  fontSize: '0.75rem',
                  borderRadius: '8px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: activeSort === 'price-high-low' ? '1.5px solid var(--primary)' : '1px solid var(--border-color)',
                  backgroundColor: activeSort === 'price-high-low' ? 'var(--primary-light)' : '#fff',
                  color: activeSort === 'price-high-low' ? 'var(--primary)' : 'var(--text-main)',
                  transition: 'all 0.15s ease'
                }}
              >
                High → Low
              </button>
            </div>
          </div>

          {/* Category Filter */}
          <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '1.25rem' }}>
            <div className="filter-group-header" style={{ marginBottom: '0.75rem' }}>
              <span className="filter-group-title">Main Category</span>
            </div>
            <div className="category-filter-grid">
              {categoriesList.map(cat => {
                const isActive = activeCategories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    className={`category-filter-pill ${isActive ? 'active' : ''}`}
                    onClick={() => onToggleCategory(cat.id)}
                  >
                    <span>{cat.label}</span>
                    {isActive && <X size={14} style={{ marginLeft: '4px' }} />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Brandwise Faceted Selector (Visible for all categories!) */}
          <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '1.25rem' }}>
            <div className="filter-group-header" style={{ marginBottom: '0.75rem' }}>
              <span className="filter-group-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Tag size={15} style={{ color: '#ec4899' }} />
                <span>Filter by Brand</span>
              </span>
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {brandsList.map(brand => {
                const isSelected = activeBrands.includes(brand);
                return (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => onToggleBrand(brand)}
                    style={{
                      padding: '0.4rem 0.75rem',
                      fontSize: '0.78rem',
                      borderRadius: '20px',
                      cursor: 'pointer',
                      border: isSelected ? '1px solid #ec4899' : '1px solid var(--border-color)',
                      backgroundColor: isSelected ? '#fdf2f8' : '#fff',
                      color: isSelected ? '#ec4899' : 'var(--text-main)',
                      fontWeight: isSelected ? 700 : 500,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <span>{brand}</span>
                    {isSelected && <X size={12} />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Clothes-Specific Facets (Shirts, Pants, Tees) */}
          {isFashionActive && (
            <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '1.25rem', animation: 'fadeIn 0.2s ease' }}>
              <div className="filter-group-header" style={{ marginBottom: '0.75rem' }}>
                <span className="filter-group-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Shirt size={15} style={{ color: '#10b981' }} />
                  <span>Clothes subcategory</span>
                </span>
              </div>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['Shirts', 'Pants', 'Tees'].map(cType => {
                  const isSelected = activeClothingTypes.includes(cType);
                  return (
                    <button
                      key={cType}
                      type="button"
                      onClick={() => onToggleClothingType(cType)}
                      style={{
                        flex: 1,
                        padding: '0.5rem',
                        fontSize: '0.8rem',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 700,
                        border: isSelected ? '1.5px solid #10b981' : '1px solid var(--border-color)',
                        backgroundColor: isSelected ? '#ecfdf5' : '#fff',
                        color: isSelected ? '#10b981' : 'var(--text-main)',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {cType}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. Mobiles-Specific Hardware Facets (RAM, Processor, Display) */}
          {isMobilesActive && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1.25rem', animation: 'fadeIn 0.2s ease' }}>
              
              {/* Mobiles: RAM */}
              <div>
                <div className="filter-group-header" style={{ marginBottom: '0.65rem' }}>
                  <span className="filter-group-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                    <Cpu size={14} style={{ color: '#f59e0b' }} />
                    <span>Hardware: RAM Capacity</span>
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.4rem' }}>
                  {['6 GB', '8 GB', '12 GB', '16 GB'].map(ram => {
                    const isSelected = activeRams.includes(ram);
                    return (
                      <button
                        key={ram}
                        type="button"
                        onClick={() => onToggleRam(ram)}
                        style={{
                          padding: '0.45rem 0.2rem',
                          fontSize: '0.76rem',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: 700,
                          border: isSelected ? '1.5px solid #f59e0b' : '1px solid var(--border-color)',
                          backgroundColor: isSelected ? '#fffbeb' : '#fff',
                          color: isSelected ? '#b45309' : 'var(--text-main)',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        {ram}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobiles: Processor */}
              <div>
                <div className="filter-group-header" style={{ marginBottom: '0.65rem' }}>
                  <span className="filter-group-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                    <Cpu size={14} style={{ color: '#8b5cf6' }} />
                    <span>Hardware: Mobile Processor</span>
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {['Snapdragon 8 Gen 3', 'Snapdragon 8 Elite', 'Apple A18 Pro', 'MediaTek Dimensity 9400'].map(proc => {
                    const isSelected = activeProcessors.includes(proc);
                    return (
                      <label 
                        key={proc}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.8rem',
                          color: 'var(--text-main)',
                          cursor: 'pointer',
                          padding: '0.4rem 0.5rem',
                          borderRadius: '6px',
                          backgroundColor: isSelected ? '#f5f3ff' : 'transparent',
                          transition: 'background-color 0.15s ease'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleProcessor(proc)}
                          style={{ accentColor: '#8b5cf6' }}
                        />
                        <span style={{ fontWeight: isSelected ? 700 : 500 }}>{proc}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Mobiles: Display */}
              <div>
                <div className="filter-group-header" style={{ marginBottom: '0.65rem' }}>
                  <span className="filter-group-title" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem' }}>
                    <Smartphone size={14} style={{ color: '#06b6d4' }} />
                    <span>Hardware: Screen Display</span>
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  {['Super AMOLED', 'Dynamic AMOLED 2X', 'Super Retina XDR OLED', 'Liquid Retina IPS LCD'].map(disp => {
                    const isSelected = activeDisplays.includes(disp);
                    return (
                      <label 
                        key={disp}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          fontSize: '0.8rem',
                          color: 'var(--text-main)',
                          cursor: 'pointer',
                          padding: '0.4rem 0.5rem',
                          borderRadius: '6px',
                          backgroundColor: isSelected ? '#ecfeff' : 'transparent',
                          transition: 'background-color 0.15s ease'
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleDisplay(disp)}
                          style={{ accentColor: '#06b6d4' }}
                        />
                        <span style={{ fontWeight: isSelected ? 700 : 500 }}>{disp}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

            </div>
          )}

          {/* Price Range Filter */}
          <div style={{ borderBottom: '1px solid #f1f5f9', paddingBottom: '1.25rem' }}>
            <div className="filter-group-header">
              <span className="filter-group-title">Price Range</span>
              <span className="price-range-label">
                {minPrice > 0 || maxPrice < 25000 
                  ? `${formatCurrency(minPrice)} - ${maxPrice >= 25000 ? '₹25,000+' : formatCurrency(maxPrice)}`
                  : `₹0 - ₹25,000+`
                }
              </span>
            </div>
            <div className="price-slider-box" style={{ marginTop: '0.75rem' }}>
              <div className="price-slider-track" style={{ position: 'relative' }}>
                {/* Active Colored Highlight Range */}
                <div 
                  className="price-slider-highlight"
                  style={{
                    position: 'absolute',
                    left: `${minPercent}%`,
                    right: `${100 - maxPercent}%`,
                    height: '100%',
                    backgroundColor: 'var(--primary)',
                    borderRadius: 'var(--radius-full)',
                    top: 0
                  }}
                />
                
                {/* Min Slider Thumb */}
                <input 
                  type="range" 
                  min="0" 
                  max="25000" 
                  step="100"
                  value={minPrice} 
                  onChange={(e) => {
                    const value = Math.min(Number(e.target.value), maxPrice - 500);
                    onPriceChange(value, maxPrice);
                    setLastActive('min');
                  }}
                  className="price-slider-input"
                  aria-label="Min Price Filter"
                  style={{ zIndex: lastActive === 'min' ? 5 : 3 }}
                />

                {/* Max Slider Thumb */}
                <input 
                  type="range" 
                  min="0" 
                  max="25000" 
                  step="100"
                  value={maxPrice} 
                  onChange={(e) => {
                    const value = Math.max(Number(e.target.value), minPrice + 500);
                    onPriceChange(minPrice, value);
                    setLastActive('max');
                  }}
                  className="price-slider-input"
                  aria-label="Max Price Filter"
                  style={{ zIndex: lastActive === 'max' ? 5 : 3 }}
                />
              </div>
              <div className="price-slider-info" style={{ marginTop: '0.5rem' }}>
                <span>₹0</span>
                <span>₹25,000+</span>
              </div>
            </div>
          </div>

          {/* Minimum Rating Filter */}
          <div>
            <div className="filter-group-header">
              <span className="filter-group-title">Minimum Rating</span>
            </div>
            <div className="rating-filter-grid" style={{ marginTop: '0.5rem' }}>
              <button 
                className={`rating-filter-btn ${minRating === 'all' ? 'active' : ''}`}
                onClick={() => onRatingChange('all')}
              >
                All
              </button>
              {['3', '3.5', '4', '4.5'].map(ratingVal => {
                const isActive = minRating === ratingVal;
                return (
                  <button
                    key={ratingVal}
                    className={`rating-filter-btn ${isActive ? 'active' : ''}`}
                    onClick={() => onRatingChange(ratingVal)}
                  >
                    <span>{ratingVal}</span>
                    <Star size={12} fill={isActive ? '#fff' : '#eab308'} stroke={isActive ? '#fff' : '#eab308'} />
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
