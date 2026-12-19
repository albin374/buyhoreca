import { useState } from 'react';
import {
  Search,
  Truck,
  ShoppingCart,
  ChevronDown,
  ArrowRight,
  Menu,
  X,
  Box,
} from 'lucide-react';
import { MAIN_CATEGORIES, HEADER_CATEGORY_ORDER } from '../data/categories';
import { useLanguage } from '../context/useLanguage';
import './Header.css';

export default function Header({ onNavigateHome, onSelectCategory }) {
  const { lang, toggleLanguage, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [logoError, setLogoError] = useState(false);

  const categoryNavItems = HEADER_CATEGORY_ORDER.map((id) => {
    const cat = MAIN_CATEGORIES.find((item) => item.id === id);
    return {
      label: lang === 'ar' ? cat.labelAr : cat.label,
      slug: cat.slug,
      hasDropdown: true,
      subcategories: cat.subcategories,
    };
  });

  const navItems = [
    ...categoryNavItems,
    { label: t.header.shopByBrand, slug: 'shop-by-brand', hasDropdown: true, subcategories: [] },
    { label: t.header.shopByBusiness, slug: 'shop-by-business', hasDropdown: true, subcategories: [] },
    { label: t.header.clearance, slug: 'clearance', hasDropdown: false, subcategories: [] },
  ];

  const activeMegaItem = navItems.find(
    (item) => item.slug === openDropdown && item.subcategories.length > 0
  );

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <header className="site-header">
      <div className="top-bar">
        <div className="header-container top-bar-inner">
          <div className="top-bar-left">
            <a href="tel:+971509936806" className="top-bar-link" dir="ltr">
              {t.header.needHelp}
            </a>
            <span className="top-bar-tagline">{t.header.tagline}</span>
          </div>

          <div className="top-bar-right">
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLanguage}
              aria-label="Toggle language"
            >
              <span className="lang-label">{t.header.langLabel}</span>
              <span className="lang-value">{t.header.langSwitch}</span>
            </button>

            <a href="#quote" className="top-quote-link">
              <span>{t.header.requestQuote}</span>
              <ArrowRight size={14} strokeWidth={2.2} className="rtl-flip" />
            </a>
          </div>
        </div>
      </div>

      <div className="main-header">
        <div className="header-container main-header-inner">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <a
            href="/"
            className="brand-logo"
            aria-label="BuyHoReCa.com home"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
          >
            {!logoError ? (
              <img
                src="/images/buyhoreca-logo-header.png"
                alt="BuyHoReCa.com"
                className="brand-logo-img"
                onError={() => setLogoError(true)}
              />
            ) : (
              <span className="brand-logo-fallback">
                <ShoppingCart size={24} strokeWidth={2.2} className="brand-fallback-icon" />
                <span className="brand-wordmark">
                  <span className="brand-buy">BUY</span>
                  <span className="brand-horeca">HORECA</span>
                  <span className="brand-dotcom">.COM</span>
                </span>
              </span>
            )}
          </a>

          <form className="search-bar" onSubmit={handleSearchSubmit} role="search">
            <div className="search-category-wrap">
              <select
                className="search-category-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="All Categories">{t.header.allCategories}</option>
                {MAIN_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.label}>
                    {lang === 'ar' ? cat.labelAr : cat.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                strokeWidth={2}
                className="search-category-chevron"
                aria-hidden="true"
              />
            </div>

            <input
              type="search"
              className="search-input"
              placeholder={t.header.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={t.header.searchPlaceholder}
            />

            <button type="submit" className="search-submit-btn" aria-label="Search">
              <Search size={18} strokeWidth={2.2} />
            </button>
          </form>

          <nav className="header-actions" aria-label="Account and shopping links">
            <a href="#track" className="header-action-link is-track">
              <Truck size={16} strokeWidth={2} />
              <span>{t.header.trackShipment}</span>
            </a>
            <a href="#wishlist" className="header-action-link">
              {t.header.wishlist}
            </a>
            <a href="#account" className="header-action-link">
              {t.header.account}
            </a>
            <a href="#compare" className="header-action-link">
              {t.header.compare}
            </a>
            <a href="#cart" className="cart-btn" aria-label="Shopping cart">
              <ShoppingCart size={18} strokeWidth={1.9} />
            </a>
          </nav>
        </div>
      </div>

      <nav
        className={`category-nav ${mobileMenuOpen ? 'is-open' : ''}`}
        aria-label="Product categories"
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <div className="header-container category-nav-inner">
          {navItems.map((item) => {
            const hasSub = item.subcategories.length > 0;
            const isExpanded = openDropdown === item.slug;

            return (
              <div
                key={item.slug}
                className={`category-nav-item ${isExpanded ? 'is-open' : ''}`}
                onMouseEnter={() => setOpenDropdown(hasSub ? item.slug : null)}
              >
                <a
                  href={hasSub ? `/category/${item.slug}` : `#${item.slug}`}
                  className="category-nav-link"
                  onClick={(e) => {
                    if (hasSub && mobileMenuOpen) {
                      e.preventDefault();
                      setOpenDropdown(isExpanded ? null : item.slug);
                    } else if (hasSub && onSelectCategory) {
                      e.preventDefault();
                      setOpenDropdown(null);
                      setMobileMenuOpen(false);
                      onSelectCategory(item.slug);
                    } else {
                      setMobileMenuOpen(false);
                    }
                  }}
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown size={13} strokeWidth={2.2} />}
                </a>

                {hasSub && (
                  <div className="mobile-subcategory-list" role="menu">
                    {item.subcategories.map((sub) => (
                      <a
                        key={sub.en}
                        href={`#${item.slug}-${sub.en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                        className="mobile-subcategory-link"
                        onClick={() => {
                          setOpenDropdown(null);
                          setMobileMenuOpen(false);
                        }}
                      >
                        <span className="mega-card-icon-box is-sm" aria-hidden="true">
                          <Box size={16} strokeWidth={1.9} />
                        </span>
                        <span>{lang === 'ar' ? sub.ar : sub.en}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {activeMegaItem && (
          <div className="mega-menu-panel" role="menu">
            <div className="header-container">
              <div className="mega-menu-grid">
                {activeMegaItem.subcategories.map((sub) => (
                  <a
                    key={sub.en}
                    href={`/category/${activeMegaItem.slug}`}
                    className="mega-card"
                    onClick={(e) => {
                      if (onSelectCategory) {
                        e.preventDefault();
                        onSelectCategory(activeMegaItem.slug);
                      }
                      setOpenDropdown(null);
                    }}
                  >
                    <span className="mega-card-icon-box" aria-hidden="true">
                      <Box size={18} strokeWidth={1.9} />
                    </span>
                    <span className="mega-card-label">
                      {lang === 'ar' ? sub.ar : sub.en}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
