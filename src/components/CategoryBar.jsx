import React from 'react';
import { 
  LayoutGrid, 
  Laptop, 
  Smartphone,
  Tv,
  Shirt, 
  Home as HomeIcon, 
  Armchair,
  Dumbbell, 
  Sparkles, 
  BookOpen, 
  Gamepad2, 
  ShoppingBasket 
} from 'lucide-react';

const CATEGORIES_DATA = [
  { id: 'all', label: 'All', Icon: LayoutGrid, color: '#475569' },
  { id: 'electronics', label: 'Electronics', Icon: Laptop, color: '#0066ff' },
  { id: 'mobiles', label: 'Mobiles', Icon: Smartphone, color: '#0284c7' },
  { id: 'appliances', label: 'Appliances', Icon: Tv, color: '#4f46e5' },
  { id: 'fashion', label: 'Fashion', Icon: Shirt, color: '#ea580c' },
  { id: 'furniture', label: 'Furniture', Icon: Armchair, color: '#78350f' },
  { id: 'sports', label: 'Sports', Icon: Dumbbell, color: '#dc2626' },
  { id: 'beauty', label: 'Beauty', Icon: Sparkles, color: '#db2777' },
  { id: 'books', label: 'Books', Icon: BookOpen, color: '#d97706' },
  { id: 'toys', label: 'Toys', Icon: Gamepad2, color: '#06b6d4' },
  { id: 'grocery', label: 'Grocery', Icon: ShoppingBasket, color: '#059669' }
];

export default function CategoryBar({ activeCategory, onSelectCategory }) {
  return (
    <div className="category-bar-wrapper">
      <div className="category-bar">
        {CATEGORIES_DATA.map((cat) => {
          const isActive = activeCategory === cat.id;
          const IconComponent = cat.Icon;
          
          return (
            <button
              key={cat.id}
              className={`category-pill ${isActive ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
              aria-label={`Select category ${cat.label}`}
            >
              <div 
                className="category-icon-wrapper"
                style={{
                  color: isActive ? '#fff' : cat.color,
                  backgroundColor: isActive ? cat.color : `${cat.color}12`,
                  borderColor: isActive ? 'transparent' : `${cat.color}25`,
                  borderWidth: '1px',
                  borderStyle: 'solid',
                  boxShadow: isActive ? `0 6px 15px ${cat.color}40` : 'none'
                }}
              >
                <IconComponent size={22} strokeWidth={2} />
              </div>
              <span 
                className="category-label"
                style={{
                  color: isActive ? cat.color : 'var(--text-muted)'
                }}
              >
                {cat.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
