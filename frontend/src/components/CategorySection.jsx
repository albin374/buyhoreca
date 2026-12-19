import { useState } from 'react';
import {
  Utensils,
  Wrench,
  ChefHat,
  Flame,
  Pizza,
  Coffee,
  Croissant,
  Gauge,
  BedDouble,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { MAIN_CATEGORIES } from '../data/categories';
import { useLanguage } from '../context/useLanguage';
import './CategorySection.css';

const CATEGORY_ICONS = {
  1: Utensils,
  2: Wrench,
  3: ChefHat,
  4: Flame,
  5: Pizza,
  6: Coffee,
  7: Croissant,
  8: Gauge,
  9: BedDouble,
  10: Sparkles,
};

function CategoryCard({ category, lang, onSelectCategory }) {
  const [imgError, setImgError] = useState(false);
  const Icon = CATEGORY_ICONS[category.id] || Utensils;
  const displayName = lang === 'ar' ? category.nameAr : category.name;

  return (
    <a
      href={`/category/${category.slug}`}
      className="category-card"
      onClick={(e) => {
        if (onSelectCategory) {
          e.preventDefault();
          onSelectCategory(category.slug);
        }
      }}
    >
      <div className="category-card-media">
        {!imgError ? (
          <img
            src={category.image}
            alt={displayName}
            className="category-card-img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="category-card-placeholder" aria-hidden="true">
            <div className="category-placeholder-icon">
              <Icon size={28} strokeWidth={1.75} />
            </div>
            <span className="category-placeholder-hint">Image placeholder</span>
          </div>
        )}
      </div>

      <div className="category-card-body">
        <h3 className="category-card-title">{displayName}</h3>
        <span className="category-card-arrow" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={2} className="rtl-flip" />
        </span>
      </div>
    </a>
  );
}

export default function CategorySection({ onSelectCategory }) {
  const { lang, t } = useLanguage();

  return (
    <section className="category-section" aria-labelledby="main-categories-heading">
      <div className="category-header">
        <div>
          <h2 id="main-categories-heading" className="category-heading">
            {t.categories.heading}
          </h2>
          <p className="category-subheading">{t.categories.subheading}</p>
        </div>
        <a href="#all-categories" className="category-view-all">
          <span>{t.categories.viewAll}</span>
          <ArrowRight size={15} strokeWidth={2.2} className="rtl-flip" />
        </a>
      </div>

      <div className="category-grid">
        {MAIN_CATEGORIES.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            lang={lang}
            onSelectCategory={onSelectCategory}
          />
        ))}
      </div>
    </section>
  );
}
