import {
  Users,
  Warehouse,
  Store,
  Boxes,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import './AboutPartnerSection.css';

const STAT_ICONS = {
  staff: Users,
  warehouse: Warehouse,
  showroom: Store,
  stock: Boxes,
};

export default function AboutPartnerSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="about-partner-section"
      aria-labelledby="about-partner-heading"
    >
      <div className="about-bg-wrap" aria-hidden="true">
        <img
          src="/images/Modern Hospitality Kitchen Showcase.png"
          alt={t.about.imageAlt}
          className="about-bg-image"
          loading="lazy"
        />
        <div className="about-bg-fade" />
      </div>

      <div className="about-container">
        <div className="about-content">
          <div className="about-eyebrow-row">
            <span className="about-eyebrow-text">{t.about.eyebrow}</span>
          </div>

          <h2 id="about-partner-heading" className="about-heading">
            <span className="about-heading-dark">{t.about.titleLine1}</span>
            <br />
            <span className="about-heading-green">{t.about.titleLine2}</span>
          </h2>

          <div className="about-accent-bar" aria-hidden="true" />

          <p className="about-description">{t.about.description}</p>

          <div className="about-stats-grid">
            {t.about.stats.map((stat) => {
              const Icon = STAT_ICONS[stat.id] || Boxes;
              return (
                <div key={stat.id} className="about-stat-item">
                  <span className="about-stat-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <div className="about-stat-value">{stat.value}</div>
                  <div className="about-stat-label">{stat.label}</div>
                </div>
              );
            })}
          </div>

          <div className="about-actions">
            <a href="#about-page" className="about-btn-primary">
              <span>{t.about.aboutBtn}</span>
              <ArrowRight size={16} strokeWidth={2.2} className="rtl-flip" />
            </a>
            <a href="#contact" className="about-btn-secondary">
              <MessageCircle size={16} strokeWidth={2} />
              <span>{t.about.talkBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
