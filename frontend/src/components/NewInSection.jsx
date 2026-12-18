import { useState } from 'react';
import { Star, Heart, ShoppingCart, Check, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import './NewInSection.css';

const NEW_IN_PRODUCTS = [
  {
    id: 'new-1',
    sku: 'PZ-9012',
    rating: 4.9,
    reviews: 24,
    price: 320,
    oldPrice: null,
    image: '/images/Perforated Aluminum Pizza Tools.png',
  },
  {
    id: 'new-2',
    sku: 'HT-5540',
    rating: 5.0,
    reviews: 19,
    price: 890,
    oldPrice: 980,
    image: '/images/Luxury Egyptian Cotton Hotel Linen Set.png',
  },
  {
    id: 'new-3',
    sku: 'HY-3318',
    rating: 4.8,
    reviews: 31,
    price: 210,
    oldPrice: null,
    image: '/images/Stainless Steel Automatic Foam Dispenser.png',
  },
  {
    id: 'new-4',
    sku: 'PT-8120',
    rating: 4.9,
    reviews: 15,
    price: 295,
    oldPrice: 340,
    image: '/images/Infrared Thermometer Pro Product Set.png',
  },
];

function formatPrice(amount, currency) {
  return `${currency} ${amount.toLocaleString('en-AE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function NewInSection() {
  const { t } = useLanguage();
  const [wishlist, setWishlist] = useState({});
  const [addedIds, setAddedIds] = useState({});
  const [failedImages, setFailedImages] = useState({});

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
    <section className="new-in-section" aria-labelledby="new-in-heading">
      <div className="new-in-header">
        <div>
          <h2 id="new-in-heading" className="new-in-heading">
            {t.newIn.heading}
          </h2>
          <p className="new-in-subheading">{t.newIn.subheading}</p>
        </div>

        <a href="#new-arrivals" className="new-in-view-all">
          <span>{t.newIn.viewAll}</span>
          <ArrowRight size={15} strokeWidth={2.2} className="rtl-flip" />
        </a>
      </div>

      <div className="new-in-grid">
        {NEW_IN_PRODUCTS.map((product) => {
          const isWishlisted = Boolean(wishlist[product.id]);
          const isAdded = Boolean(addedIds[product.id]);
          const localized = t.newIn.products[product.id];

          return (
            <article key={product.id} className="product-card">
              <div className="product-media">
                <img
                  src={failedImages[product.id] ? '/images/hero-main.jpg' : product.image}
                  alt={localized.name}
                  className="product-img"
                  loading="lazy"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                  }
                />
                <div className="product-shade" aria-hidden="true" />

                <span className="new-in-badge">{t.newIn.badge}</span>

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
                    {t.newIn.sku}: {product.sku}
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
                      {formatPrice(product.price, t.newIn.currency)}
                    </span>
                    {product.oldPrice && (
                      <span className="product-old-price">
                        {formatPrice(product.oldPrice, t.newIn.currency)}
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
                        <span>{t.newIn.added}</span>
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={15} strokeWidth={2} />
                        <span>{t.newIn.addToCart}</span>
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
