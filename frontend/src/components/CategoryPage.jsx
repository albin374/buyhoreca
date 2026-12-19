import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ShieldCheck,
  Star,
  Heart,
  ShoppingCart,
  Check,
  ChevronRight,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { MAIN_CATEGORIES } from '../data/categories';
import { useLanguage } from '../context/useLanguage';
import './CategoryPage.css';

const CATEGORY_PRODUCTS = {
  'table-top': [
    { id: 'tt-1', name: 'Speckled Stoneware Dinner Plate Set (12 Pcs)', sub: 'CROCKERY', brand: 'Borgonovo', sku: 'TT-1184', price: 420, rating: 4.9, reviews: 96, inStock: true, image: '/images/Speckled Stoneware Plate Set.png' },
    { id: 'tt-2', name: '18/10 Stainless Steel Hotel Flatware Set (24 Pcs)', sub: 'FLATWARE', brand: 'Cristema', sku: 'TT-2041', price: 310, rating: 4.8, reviews: 54, inStock: true, image: '/images/categories/Speckled Ceramic Dinnerware Tabletop Display.png' },
    { id: 'tt-3', name: 'Crystal Stemmed Wine & Water Goblet Set (6 Pcs)', sub: 'GLASS WARE', brand: 'Borgonovo', sku: 'TT-3112', price: 245, rating: 4.7, reviews: 38, inStock: true, image: '/images/Elegant Buffet Tableware Display.png' },
    { id: 'tt-4', name: 'Brushed Steel Salt & Pepper Mill + Condiment Caddy', sub: 'SALT & PEPPER', brand: 'Cal-Mil', sku: 'TT-4090', price: 165, rating: 4.6, reviews: 29, inStock: false, image: '/images/categories/Speckled Ceramic Dinnerware Tabletop Display.png' },
  ],
  'kitchen-tool': [
    { id: 'kt-1', name: 'Heavy-Duty Chef Knife & Prep Utensil Kit', sub: 'KITCHEN CUTLERY', brand: 'Carlisle', sku: 'KT-2205', price: 540, rating: 4.9, reviews: 164, inStock: true, image: '/images/Professional Chef’s Kitchen Tool Set.png' },
    { id: 'kt-2', name: 'Stainless Steel GN 1/1 Food Pan (100mm Deep)', sub: 'GN-PANS', brand: 'Jiwins', sku: 'KT-3310', price: 95, rating: 4.8, reviews: 112, inStock: true, image: '/images/categories/Modern Kitchen Tools Still Life.png' },
    { id: 'kt-3', name: 'Clear Polycarbonate Gastronorm Pan with Lid', sub: 'POLYPANS', brand: 'Cambro', sku: 'KT-4418', price: 78, rating: 4.9, reviews: 87, inStock: true, image: '/images/Professional Kitchen Prep Station.png' },
    { id: 'kt-4', name: 'Airtight Commercial Ingredient Storage Container 18L', sub: 'FOOD STORAGE', brand: 'Cambro', sku: 'KT-5120', price: 140, rating: 4.7, reviews: 63, inStock: true, image: '/images/categories/Modern Kitchen Tools Still Life.png' },
  ],
  'kitchen-equipments': [
    { id: 'ke-1', name: 'Commercial Convection Oven 4-Tray Digital', sub: 'COOKING EQUIPMENT', brand: 'Edhard', sku: 'KE-4021', price: 3450, rating: 4.9, reviews: 142, inStock: true, image: '/images/Commercial Convection Oven with Digital Controls.png' },
    { id: 'ke-2', name: 'Under-Counter Stainless Steel Chiller 2-Door', sub: 'REFRIGERATION', brand: 'Carlisle', sku: 'KE-5180', price: 4290, rating: 4.8, reviews: 49, inStock: true, image: '/images/Professional Stainless Steel Kitchen Prep Station.png' },
    { id: 'ke-3', name: 'Heavy-Duty Commercial Vegetable & Food Processor', sub: 'FOOD PREP', brand: 'Edhard', sku: 'KE-6044', price: 1850, rating: 4.7, reviews: 71, inStock: true, image: '/images/categories/Modern Kitchen Appliance Showcase.png' },
    { id: 'ke-4', name: 'High-Temp Pass-Through Commercial Dishwasher', sub: 'DISHWASHING', brand: 'Jiwins', sku: 'KE-7120', price: 8400, rating: 5.0, reviews: 22, inStock: false, image: '/images/Professional Stainless Steel Kitchen Prep Station.png' },
  ],
  buffet: [
    { id: 'bf-1', name: 'Roll-Top Stainless Steel Chafing Dish 9L', sub: 'CHAFING DISHES & FOOD WARMERS', brand: 'Cal-Mil', sku: 'BF-3092', price: 680, rating: 4.9, reviews: 215, inStock: true, image: '/images/Stainless Steel Roll-Top Chafing Dish.png' },
    { id: 'bf-2', name: '3-Tier Acrylic & Steel Buffet Riser Display Set', sub: 'BUFFET RISERS & DISPLAYS', brand: 'Cal-Mil', sku: 'BF-4105', price: 390, rating: 4.8, reviews: 58, inStock: true, image: '/images/categories/Elegant Stainless Steel Buffet Display.png' },
    { id: 'bf-3', name: 'Insulated Double-Wall Juice & Beverage Dispenser 8L', sub: 'BEVERAGE DISPENSERS', brand: 'Cambro', sku: 'BF-5210', price: 460, rating: 4.7, reviews: 74, inStock: true, image: '/images/Luxurious Hotel Buffet Spread.png' },
    { id: 'bf-4', name: 'Granite Carving Station with Dual Infrared Heat Lamps', sub: 'CARVING STATIONS & HEAT LAMPS', brand: 'Carlisle', sku: 'BF-6330', price: 1450, rating: 4.9, reviews: 33, inStock: true, image: '/images/categories/Elegant Stainless Steel Buffet Display.png' },
  ],
  pizza: [
    { id: 'pz-1', name: 'Perforated Aluminum Pizza Peel & Turner Set', sub: 'PIZZA PEELS', brand: 'Gi.Metal', sku: 'PZ-9012', price: 320, rating: 4.9, reviews: 84, inStock: true, image: '/images/Perforated Aluminum Pizza Tools.png' },
    { id: 'pz-2', name: 'Stone-Deck Artisan Pizza Oven Countertop', sub: 'BAKING SURFACES', brand: 'Gi.Metal', sku: 'PZ-5104', price: 2790, rating: 4.8, reviews: 63, inStock: true, image: '/images/Stainless Steel Countertop Pizza Oven.png' },
    { id: 'pz-3', name: 'Ergonomic Rocker Pizza Cutter & Dough Scraper', sub: 'CUTTING & SLICING TOOLS', brand: 'Gi.Metal', sku: 'PZ-6140', price: 115, rating: 4.7, reviews: 45, inStock: true, image: '/images/Artisan Pizza Bakery Kitchen.png' },
    { id: 'pz-4', name: 'Stackable Commercial Pizza Dough Proofing Box', sub: 'DOUGH PREP TOOLS', brand: 'Cambro', sku: 'PZ-7208', price: 98, rating: 4.9, reviews: 91, inStock: true, image: '/images/categories/Artisanal Pizza Kitchen in Warm Light.png' },
  ],
  coffee: [
    { id: 'cf-1', name: 'Dual-Group Espresso Machine Pro Barista', sub: 'ESPRESSO TOOLS & ACCESSORIES', brand: 'Bunn', sku: 'CF-8810', price: 8950, rating: 5.0, reviews: 78, inStock: true, image: '/images/Professional Dual-Group Espresso Machine.png' },
    { id: 'cf-2', name: 'Commercial Flat-Burr Espresso Grinder Digital', sub: 'GRINDERS AND MAINTENANCE', brand: 'Ditting', sku: 'CF-8920', price: 2650, rating: 4.9, reviews: 61, inStock: true, image: '/images/categories/Artisanal Coffee Bar Setup.png' },
    { id: 'cf-3', name: 'Batch Filter Coffee Brewer with Thermal Airpot', sub: 'BREWING EQUIPMENT', brand: 'Bunn', sku: 'CF-9035', price: 1980, rating: 4.8, reviews: 44, inStock: true, image: '/images/Modern Espresso Bar with Latte Art.png' },
    { id: 'cf-4', name: 'Calibrated Tamper, Knock Box & Milk Pitcher Kit', sub: 'BARISTA GEAR AND SERVING', brand: 'Brewing Edge', sku: 'CF-9150', price: 340, rating: 4.7, reviews: 52, inStock: true, image: '/images/Modern Stainless Kitchen Prep Scene.png' },
  ],
  baking: [
    { id: 'bk-1', name: 'Non-Stick Commercial Muffin & Pastry Pan (24-Cup)', sub: 'BAKEWARE & MOLDS', brand: 'Carlisle', sku: 'BK-1940', price: 185, rating: 4.9, reviews: 118, inStock: true, image: '/images/Dark Gray 24-Cup Muffin Pan.png' },
    { id: 'bk-2', name: 'Planetary Commercial Dough & Pastry Mixer 20L', sub: 'COMMERCIAL EQUIPMENT', brand: 'Edhard', sku: 'BK-2210', price: 3890, rating: 4.8, reviews: 39, inStock: true, image: '/images/Commercial Kitchen Baking Showcase.png' },
    { id: 'bk-3', name: 'Stainless Steel Pastry Piping Tips & Turntable Kit', sub: 'DECORATING SUPPLIES', brand: 'iSi', sku: 'BK-3340', price: 225, rating: 4.7, reviews: 64, inStock: true, image: '/images/Professional Bakery Prep Counter.png' },
    { id: 'bk-4', name: 'Silicone Baking Mats & Perforated Sheet Tray Set', sub: 'BAKING TOOLS & UTENSILS', brand: 'Jiwins', sku: 'BK-4415', price: 195, rating: 4.9, reviews: 77, inStock: true, image: '/images/categories/Professional Baking Station with Muffins.png' },
  ],
  'precision-tool': [
    { id: 'pt-1', name: 'Infrared Laser Surface Thermometer Pro (-50°C to 550°C)', sub: 'TEMPERATURE & COOKING CONTROL', brand: 'Cooper-Atkins', sku: 'PT-8120', price: 295, rating: 4.9, reviews: 56, inStock: true, image: '/images/Infrared Thermometer Pro Product Set.png' },
    { id: 'pt-2', name: 'Digital Probe Thermometer & Precision Scale Set', sub: 'MEASUREMENT', brand: 'Cooper-Atkins', sku: 'PT-7033', price: 265, rating: 4.8, reviews: 89, inStock: true, image: '/images/Digital Kitchen Scale and Probe Thermometer Set.png' },
    { id: 'pt-3', name: 'Precision Plating Tweezers & Culinary Syringe Kit', sub: 'TOOLS FOR CHEFS', brand: 'iSi', sku: 'PT-8410', price: 155, rating: 4.7, reviews: 41, inStock: true, image: '/images/Photorealistic Professional Kitchen Panorama.png' },
    { id: 'pt-4', name: 'Japanese Mandoline Slicer with Adjustable Blades', sub: 'CUTTING & PREP TOOL', brand: 'Carlisle', sku: 'PT-8590', price: 380, rating: 4.9, reviews: 35, inStock: true, image: '/images/categories/Precision Tools Calibration Workbench.png' },
  ],
  hotel: [
    { id: 'ht-1', name: '400-Thread Count Egyptian Cotton Hotel Linen Set', sub: 'BED & BATH LINENS', brand: 'Hoteloop', sku: 'HT-5540', price: 890, rating: 5.0, reviews: 48, inStock: true, image: '/images/Luxury Egyptian Cotton Hotel Linen Set.png' },
    { id: 'ht-2', name: 'Luxury Botanical Hotel Guest Amenities Welcome Kit', sub: 'AMENITIES', brand: 'Hoteloop', sku: 'HT-6012', price: 240, rating: 4.8, reviews: 72, inStock: true, image: '/images/Luxury Hotel Welcome Setup.png' },
    { id: 'ht-3', name: 'Heavy-Duty Housekeeping Service Trolley Cart', sub: 'HOUSEKEEPING & CLEANING EQUIPMENT', brand: 'Carlisle', sku: 'HT-7105', price: 1650, rating: 4.9, reviews: 29, inStock: true, image: '/images/Hotel Amenities and Linens Display.png' },
    { id: 'ht-4', name: 'In-Room Cordless Kettle & Espresso Tray Set', sub: 'ESSENTIALS & ELECTRONICS', brand: 'Hoteloop', sku: 'HT-8220', price: 320, rating: 4.7, reviews: 41, inStock: true, image: '/images/categories/Luxurious Modern Hotel Bedroom.png' },
  ],
  hygiene: [
    { id: 'hy-1', name: 'Touchless Stainless Steel Foam Soap Dispenser', sub: 'WASHROOM & FACILITY', brand: 'Carlisle', sku: 'HY-3318', price: 210, rating: 4.8, reviews: 67, inStock: true, image: '/images/Stainless Steel Automatic Foam Dispenser.png' },
    { id: 'hy-2', name: 'Food-Safe Surface Sanitizer & Disinfectant 5L (4-Pack)', sub: 'SURFACE DISINFECTANTS & SANITIZERS', brand: 'Jiwins', sku: 'HY-4100', price: 190, rating: 4.9, reviews: 83, inStock: true, image: '/images/Commercial Restroom Cleaning Essentials.png' },
    { id: 'hy-3', name: 'Color-Coded Microfiber Mop & Wringer Bucket Cart', sub: 'CLEANING TOOLS & EQUIPMENT', brand: 'Carlisle', sku: 'HY-5220', price: 480, rating: 4.7, reviews: 45, inStock: true, image: '/images/categories/Commercial Restroom Cleaning Essentials.png' },
    { id: 'hy-4', name: 'Powder-Free Nitrile Food Prep Gloves (1000 Pcs)', sub: 'PROTECTIVE EQUIPMENT', brand: 'Jiwins', sku: 'HY-6310', price: 175, rating: 4.8, reviews: 94, inStock: true, image: '/images/Commercial Restroom Cleaning Essentials.png' },
  ],
};

function formatPrice(amount, currency) {
  return `${currency} ${amount.toLocaleString('en-AE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export default function CategoryPage({ slug, onNavigateHome }) {
  const { lang, t } = useLanguage();
  const [selectedSubs, setSelectedSubs] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  const [wishlist, setWishlist] = useState({});
  const [addedIds, setAddedIds] = useState({});

  const category =
    MAIN_CATEGORIES.find((c) => c.slug === slug) || MAIN_CATEGORIES[0];
  const products = useMemo(
    () => CATEGORY_PRODUCTS[category.slug] || [],
    [category.slug]
  );

  const maxCategoryPrice = useMemo(() => {
    const highest = products.reduce((m, p) => Math.max(m, p.price), 1000);
    return Math.ceil(highest / 100) * 100;
  }, [products]);

  const [priceRange, setPriceRange] = useState([0, maxCategoryPrice]);
  const [minVal, maxVal] = priceRange;

  const availableBrands = useMemo(() => {
    const counts = new Map();
    for (const p of products) {
      counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [products]);

  const filteredProducts = useMemo(() => {
    const list = products.filter((p) => {
      if (selectedSubs.length > 0 && !selectedSubs.includes(p.sub)) return false;
      if (selectedBrands.length > 0 && !selectedBrands.includes(p.brand)) return false;
      if (p.price < minVal || p.price > maxVal) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, selectedSubs, selectedBrands, minVal, maxVal, inStockOnly, sortBy]);

  const hasActiveFilters =
    selectedSubs.length > 0 ||
    selectedBrands.length > 0 ||
    minVal > 0 ||
    maxVal < maxCategoryPrice ||
    inStockOnly;

  const resetAllFilters = () => {
    setSelectedSubs([]);
    setSelectedBrands([]);
    setPriceRange([0, maxCategoryPrice]);
    setInStockOnly(false);
    setSortBy('featured');
  };

  const toggleSub = (subName) => {
    setSelectedSubs((prev) =>
      prev.includes(subName)
        ? prev.filter((s) => s !== subName)
        : [...prev, subName]
    );
  };

  const minPercent = Math.round((minVal / maxCategoryPrice) * 100);
  const maxPercent = Math.round((maxVal / maxCategoryPrice) * 100);

  const toggleBrand = (brandName) => {
    setSelectedBrands((prev) =>
      prev.includes(brandName)
        ? prev.filter((b) => b !== brandName)
        : [...prev, brandName]
    );
  };

  const categoryTitle = lang === 'ar' ? category.nameAr : category.name;
  const categoryDesc = lang === 'ar' ? category.descriptionAr : category.description;
  const currency = lang === 'ar' ? 'د.إ' : 'AED';

  const handleAddToCart = (id) => {
    setAddedIds((prev) => ({ ...prev, [id]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [id]: false }));
    }, 1500);
  };

  return (
    <div className="category-page">
      {/* Breadcrumb Bar */}
      <div className="cat-page-breadcrumb-bar">
        <div className="cat-page-container cat-page-breadcrumb-inner">
          <div className="cat-page-breadcrumb">
            <button
              type="button"
              className="cat-breadcrumb-link"
              onClick={onNavigateHome}
            >
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <ChevronRight size={14} className="rtl-flip" />
            <span>{t.categories.heading}</span>
            <ChevronRight size={14} className="rtl-flip" />
            <strong>{categoryTitle}</strong>
          </div>

          <button
            type="button"
            className="cat-back-btn"
            onClick={onNavigateHome}
          >
            <ArrowLeft size={15} className="rtl-flip" />
            <span>{lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </button>
        </div>
      </div>

      {/* Category Hero Banner */}
      <section className="cat-page-container cat-banner-wrap">
        <div className="cat-banner-card">
          <img
            src={category.bannerImage}
            alt={categoryTitle}
            className="cat-banner-img"
          />
          <div className="cat-banner-overlay" aria-hidden="true" />

          <div className="cat-banner-content">
            <div className="cat-banner-badge">
              <ShieldCheck size={14} strokeWidth={2.2} />
              <span>{t.banner.badge}</span>
            </div>

            <h1 className="cat-banner-title">{categoryTitle}</h1>
            <p className="cat-banner-desc">{categoryDesc}</p>

            <div className="cat-banner-meta">
              <span>
                {category.subcategories.length}{' '}
                {lang === 'ar' ? 'فئات فرعية' : 'Subcategories'}
              </span>
              <span>&bull;</span>
              <span>
                {lang === 'ar' ? 'توصيل لجميع أنحاء الإمارات' : 'UAE-Wide Delivery'}
              </span>
              <span>&bull;</span>
              <span>
                {lang === 'ar' ? 'أسعار جملة للشركات' : 'B2B Bulk Pricing'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* E-Commerce Sidebar Filter + Products Grid */}
      <section className="cat-page-container cat-body-layout">
        <aside className="cat-sidebar" aria-label="Product filters">
          <div className="cat-sidebar-header">
            <div className="cat-sidebar-title-wrap">
              <SlidersHorizontal size={16} strokeWidth={2.2} />
              <span>{lang === 'ar' ? 'تصفية المنتجات' : 'Filters'}</span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                className="cat-sidebar-reset"
                onClick={resetAllFilters}
              >
                {lang === 'ar' ? 'مسح الكل' : 'Clear All'}
              </button>
            )}
          </div>

          <div className="cat-filter-groups">
            {/* 1. Subcategories */}
            <div className="cat-filter-group">
              <h3 className="cat-filter-heading">
                {lang === 'ar' ? 'الفئات الفرعية' : 'Subcategories'}
              </h3>
              <ul className="cat-checkbox-list">
                {category.subcategories.map((sub) => {
                  const count = products.filter((p) => p.sub === sub.en).length;
                  const checked = selectedSubs.includes(sub.en);
                  return (
                    <li key={sub.en}>
                      <label className="cat-checkbox-row">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleSub(sub.en)}
                        />
                        <span className="cat-checkbox-label">
                          {lang === 'ar' ? sub.ar : sub.en}
                        </span>
                        <span className="cat-sidebar-count">{count}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 2. Price Range Slider Bar */}
            <div className="cat-filter-group">
              <h3 className="cat-filter-heading">
                {lang === 'ar' ? 'نطاق السعر (د.إ)' : 'Price Range (AED)'}
              </h3>

              <div className="cat-price-readout">
                <span>
                  {currency} {minVal.toLocaleString()}
                </span>
                <span>
                  {currency} {maxVal.toLocaleString()}
                </span>
              </div>

              <div className="cat-range-slider" dir="ltr">
                <div className="cat-range-track" />
                <div
                  className="cat-range-fill"
                  style={{
                    left: `${minPercent}%`,
                    width: `${Math.max(maxPercent - minPercent, 0)}%`,
                  }}
                />
                <input
                  type="range"
                  min={0}
                  max={maxCategoryPrice}
                  step={50}
                  value={minVal}
                  aria-label="Minimum price slider"
                  className="cat-range-input"
                  onChange={(e) => {
                    const nextMin = Math.min(Number(e.target.value), maxVal - 50);
                    setPriceRange([Math.max(0, nextMin), maxVal]);
                  }}
                />
                <input
                  type="range"
                  min={0}
                  max={maxCategoryPrice}
                  step={50}
                  value={maxVal}
                  aria-label="Maximum price slider"
                  className="cat-range-input"
                  onChange={(e) => {
                    const nextMax = Math.max(Number(e.target.value), minVal + 50);
                    setPriceRange([minVal, Math.min(maxCategoryPrice, nextMax)]);
                  }}
                />
              </div>

              <div className="cat-price-inputs">
                <input
                  type="number"
                  min={0}
                  max={maxVal}
                  value={minVal}
                  onChange={(e) => {
                    const val = Math.min(Math.max(0, Number(e.target.value) || 0), maxVal);
                    setPriceRange([val, maxVal]);
                  }}
                  aria-label="Minimum price"
                />
                <span>–</span>
                <input
                  type="number"
                  min={minVal}
                  max={maxCategoryPrice}
                  value={maxVal}
                  onChange={(e) => {
                    const val = Math.max(minVal, Math.min(maxCategoryPrice, Number(e.target.value) || 0));
                    setPriceRange([minVal, val]);
                  }}
                  aria-label="Maximum price"
                />
              </div>
            </div>

            {/* 3. Brands */}
            <div className="cat-filter-group">
              <h3 className="cat-filter-heading">
                {lang === 'ar' ? 'العلامات التجارية' : 'Brands'}
              </h3>
              <ul className="cat-checkbox-list">
                {availableBrands.map((brand) => {
                  const checked = selectedBrands.includes(brand.name);
                  return (
                    <li key={brand.name}>
                      <label className="cat-checkbox-row">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleBrand(brand.name)}
                        />
                        <span className="cat-checkbox-label">{brand.name}</span>
                        <span className="cat-sidebar-count">{brand.count}</span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* 4. Availability */}
            <div className="cat-filter-group">
              <h3 className="cat-filter-heading">
                {lang === 'ar' ? 'التوفر' : 'Availability'}
              </h3>
              <label className="cat-checkbox-row">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                />
                <span className="cat-checkbox-label">
                  {lang === 'ar' ? 'متوفر في المخزون فقط' : 'In Stock Only'}
                </span>
              </label>
            </div>
          </div>
        </aside>

        {/* Products Area */}
        <div className="cat-products-area">
          <div className="cat-results-bar">
            <div className="cat-results-left">
              <span className="cat-results-count">
                {lang === 'ar'
                  ? `عرض ${filteredProducts.length} من ${products.length} منتج`
                  : `Showing ${filteredProducts.length} of ${products.length} products`}
              </span>

              {selectedSubs.map((subName) => (
                <button
                  key={subName}
                  type="button"
                  className="cat-active-filter-chip"
                  onClick={() => toggleSub(subName)}
                >
                  <span>{subName}</span>
                  <X size={12} />
                </button>
              ))}

              {selectedBrands.map((b) => (
                <button
                  key={b}
                  type="button"
                  className="cat-active-filter-chip"
                  onClick={() => toggleBrand(b)}
                >
                  <span>{b}</span>
                  <X size={12} />
                </button>
              ))}
            </div>

            <div className="cat-sort-wrap">
              <label htmlFor="cat-sort-select">
                {lang === 'ar' ? 'ترتيب حسب:' : 'Sort by:'}
              </label>
              <select
                id="cat-sort-select"
                className="cat-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">
                  {lang === 'ar' ? 'المميزة' : 'Featured'}
                </option>
                <option value="price-asc">
                  {lang === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}
                </option>
                <option value="price-desc">
                  {lang === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}
                </option>
                <option value="rating">
                  {lang === 'ar' ? 'الأعلى تقييماً' : 'Top Rated'}
                </option>
              </select>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="cat-products-grid">
              {filteredProducts.map((product) => {
                const isWishlisted = Boolean(wishlist[product.id]);
                const isAdded = Boolean(addedIds[product.id]);

                return (
                  <article key={product.id} className="product-card">
                    <div className="product-media">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-img"
                      />
                      <div className="product-shade" aria-hidden="true" />

                      <span className="cat-product-brand-pill">{product.brand}</span>

                      <button
                        type="button"
                        className={`wishlist-btn ${isWishlisted ? 'is-active' : ''}`}
                        onClick={() =>
                          setWishlist((prev) => ({
                            ...prev,
                            [product.id]: !prev[product.id],
                          }))
                        }
                        aria-label={product.name}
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
                        <span className="product-category">{product.sub}</span>
                        <span className="product-sku" dir="ltr">
                          SKU: {product.sku}
                        </span>
                      </div>

                      <h3 className="product-title">
                        <a href={`#${product.id}`}>{product.name}</a>
                      </h3>

                      <div className="product-rating">
                        <Star size={14} className="rating-star" fill="currentColor" />
                        <span className="rating-score">{product.rating.toFixed(1)}</span>
                        <span className="rating-count">({product.reviews})</span>
                        {!product.inStock && (
                          <span className="cat-out-of-stock">
                            {lang === 'ar' ? 'نفد المخزون' : 'Out of Stock'}
                          </span>
                        )}
                      </div>

                      <div className="product-footer">
                        <div className="product-pricing">
                          <span className="product-price">
                            {formatPrice(product.price, currency)}
                          </span>
                        </div>

                        <button
                          type="button"
                          className={`add-to-cart-btn ${isAdded ? 'is-added' : ''}`}
                          onClick={() => handleAddToCart(product.id)}
                          disabled={!product.inStock}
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
          ) : (
            <div className="cat-empty-state">
              <p>
                {lang === 'ar'
                  ? 'لا توجد منتجات تطابق معايير التصفية المحددة.'
                  : 'No products match the selected filters.'}
              </p>
              <button
                type="button"
                className="add-to-cart-btn"
                onClick={resetAllFilters}
              >
                {lang === 'ar' ? 'إعادة ضبط جميع الفلاتر' : 'Reset All Filters'}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
