import { useState } from 'react';
import { Star, Heart, ShoppingCart, Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import './BestSellersSection.css';

const BEST_SELLERS = [
  {
    id: 'bs-1',
    categoryKey: 'Kitchen Equipment',
    sku: 'KE-4021',
    rating: 4.9,
    reviews: 142,
    price: 3450,
    oldPrice: 3890,
    image: '/images/Commercial Convection Oven with Digital Controls.png',
  },
  {
    id: 'bs-2',
    categoryKey: 'Tabletop',
    sku: 'TT-1184',
    rating: 4.8,
    reviews: 96,
    price: 420,
    oldPrice: 495,
    image: '/images/Speckled Stoneware Plate Set.png',
  },
  {
    id: 'bs-3',
    categoryKey: 'Buffetware',
    sku: 'BF-3092',
    rating: 4.9,
    reviews: 215,
    price: 680,
    oldPrice: null,
    image: '/images/Stainless Steel Roll-Top Chafing Dish.png',
  },
  {
    id: 'bs-4',
    categoryKey: 'Coffee',
    sku: 'CF-8810',
    rating: 5.0,
    reviews: 78,
    price: 8950,
    oldPrice: 9600,
    image: '/images/Professional Dual-Group Espresso Machine.png',
  },
  {
    id: 'bs-5',
    categoryKey: 'Kitchen Equipment',
    sku: 'KT-2205',
    rating: 4.8,
    reviews: 164,
    price: 540,
    oldPrice: 620,
    image: '/images/Professional Chef’s Kitchen Tool Set.png',
  },
  {
    id: 'bs-6',
    categoryKey: 'Kitchen Equipment',
    sku: 'PZ-5104',
    rating: 4.7,
    reviews: 63,
    price: 2790,
    oldPrice: 3100,
    image: '/images/Stainless Steel Countertop Pizza Oven.png',
  },
  {
    id: 'bs-7',
    categoryKey: 'Buffetware',
    sku: 'BK-1940',
    rating: 4.9,
    reviews: 118,
    price: 185,
    oldPrice: null,
    image: '/images/Dark Gray 24-Cup Muffin Pan.png',
  },
  {
    id: 'bs-8',
    categoryKey: 'Tabletop',
    sku: 'PT-7033',
    rating: 4.8,
    reviews: 89,
    price: 265,
    oldPrice: 310,
    image: '/images/Digital Kitchen Scale and Probe Thermometer Set.png',
  },
];

function formatPrice(amount, currency) {
  return `${currency} ${amount.toLocaleString('en-AE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function BestSellersSection() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('All');
  const [wishlist, setWishlist] = useState({});
  const [addedIds, setAddedIds] = useState({});
  const [failedImages, setFailedImages] = useState({});

  const filteredProducts =
    activeTab === 'All'
      ? BEST_SELLERS
      : BEST_SELLERS.filter((item) => item.categoryKey === activeTab);

  const toggleWishlist = (id) => {
    setWishlist((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAddToCart = (id) => {
    setAddedIds((prev) => ({ ...prev, [id]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  return (
    <section
      className="best-sellers-section"
      aria-labelledby="best-sellers-heading"
    >
      <div className="best-sellers-header">
        <div>
          <h2 id="best-sellers-heading" className="best-sellers-heading">
            {t.bestSellers.heading}
          </h2>
          <p className="best-sellers-subheading">{t.bestSellers.subheading}</p>
        </div>

        <div className="best-sellers-controls">
          <div className="filter-tabs" role="tablist" aria-label="Filter best sellers">
            {t.bestSellers.tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.key}
                className={`filter-tab ${activeTab === tab.key ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <a href="#all-best-sellers" className="best-sellers-view-all">
            <span>{t.bestSellers.viewAll}</span>
            <ArrowRight size={15} strokeWidth={2.2} className="rtl-flip" />
          </a>
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => {
          const isWishlisted = Boolean(wishlist[product.id]);
          const isAdded = Boolean(addedIds[product.id]);
          const localized = t.bestSellers.products[product.id];

          return (
            <article key={product.id} className="product-card">
              <div className="product-media">
                <img
                  src={failedImages[product.id] ? '/images/hero-main.jpg' : product.image}
                  alt={localized.name}
                  className="product-img"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                  }
                />
                <div className="product-shade" aria-hidden="true" />

                {localized.badge && (
                  <span className="product-badge">{localized.badge}</span>
                )}

                <button
                  type="button"
                  className={`wishlist-btn ${isWishlisted ? 'is-active' : ''}`}
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={localized.name}
                >
                  <Heart
                    size={16}
                    strokeWidth={2}
                    fill={isWishlisted ? 'currentColor' : 'none'}
                  />
                </button>
              </div>

              <div className="product-body">
                <div className="product-meta">
                  <span className="product-category">{localized.category}</span>
                  <span className="product-sku" dir="ltr">
                    {t.bestSellers.sku}: {product.sku}
                  </span>
                </div>

                <h3 className="product-title">
                  <a href={`#${product.id}`}>{localized.name}</a>
                </h3>

                <div className="product-rating">
                  <Star size={14} className="rating-star" fill="currentColor" />
                  <span className="rating-score">{product.rating.toFixed(1)}</span>
                  <span className="rating-count">({product.reviews})</span>
                </div>

                <div className="product-footer">
                  <div className="product-pricing">
                    <span className="product-price">
                      {formatPrice(product.price, t.bestSellers.currency)}
                    </span>
                    {product.oldPrice && (
                      <span className="product-old-price">
                        {formatPrice(product.oldPrice, t.bestSellers.currency)}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className={`add-to-cart-btn ${isAdded ? 'is-added' : ''}`}
                    onClick={() => handleAddToCart(product.id)}
                  >
                    {isAdded ? (
                      <>
                        <Check size={15} strokeWidth={2.4} />
                        <span>{t.bestSellers.added}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={15} strokeWidth={2} />
                        <span>{t.bestSellers.addToCart}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
