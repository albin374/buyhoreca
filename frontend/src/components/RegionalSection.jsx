import {
  Handshake,
  Building2,
  ConciergeBell,
  Calendar,
  Layers,
  MapPin,
} from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import './RegionalSection.css';

function FlagIcon({ code }) {
  if (code === 'AE') {
    return (
      <svg className="market-flag" viewBox="0 0 24 24" aria-hidden="true">
        <clipPath id="flag-ae">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
        <g clipPath="url(#flag-ae)">
          <rect x="0" y="0" width="24" height="8" fill="#00732F" />
          <rect x="0" y="8" width="24" height="8" fill="#FFFFFF" />
          <rect x="0" y="16" width="24" height="8" fill="#000000" />
          <rect x="0" y="0" width="7" height="24" fill="#FF0000" />
        </g>
      </svg>
    );
  }
  if (code === 'SA') {
    return (
      <svg className="market-flag" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="12" fill="#006C35" />
        <rect x="6" y="15" width="12" height="1.6" rx="0.8" fill="#FFFFFF" />
        <path
          d="M7 10.5C8.5 9.5 10.5 11.5 12 10.5C13.5 9.5 15.5 11 17 10"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }
  return (
    <svg className="market-flag" viewBox="0 0 24 24" aria-hidden="true">
      <clipPath id="flag-in">
        <circle cx="12" cy="12" r="12" />
      </clipPath>
      <g clipPath="url(#flag-in)">
        <rect x="0" y="0" width="24" height="8" fill="#FF9933" />
        <rect x="0" y="8" width="24" height="8" fill="#FFFFFF" />
        <rect x="0" y="16" width="24" height="8" fill="#138808" />
        <circle cx="12" cy="12" r="2.6" fill="none" stroke="#000080" strokeWidth="1.1" />
      </g>
    </svg>
  );
}

export default function RegionalSection() {
  const { t } = useLanguage();

  return (
    <section className="regional-section" aria-label="Regional customer base and expansion">
      <div className="regional-container">
        <div className="regional-grid">
          <article className="regional-card regional-card-light">
            <img
              src="/images/Elegant Restaurant Table Setting.png"
              alt={t.regional.customerImgAlt}
              className="regional-card-bg"
              loading="lazy"
            />
            <div className="regional-fade-light" aria-hidden="true" />

            <div className="regional-card-content">
              <div className="regional-eyebrow-row">
                <span className="regional-icon-badge is-light" aria-hidden="true">
                  <Handshake size={18} strokeWidth={1.9} />
                </span>
                <span className="regional-eyebrow-text is-green">
                  {t.regional.customerEyebrow}
                </span>
              </div>

              <h2 className="regional-title is-dark">{t.regional.customerTitle}</h2>
              <p className="regional-desc is-dark">{t.regional.customerDesc}</p>

              <div className="regional-stat-pills">
                <div className="regional-stat-pill">
                  <span className="regional-stat-pill-icon" aria-hidden="true">
                    <Building2 size={22} strokeWidth={1.7} />
                  </span>
                  <div>
                    <div className="regional-stat-pill-value">
                      {t.regional.hotelsValue}
                    </div>
                    <div className="regional-stat-pill-label">
                      {t.regional.hotelsLabel}
                    </div>
                  </div>
                </div>

                <div className="regional-stat-pill">
                  <span className="regional-stat-pill-icon" aria-hidden="true">
                    <ConciergeBell size={22} strokeWidth={1.7} />
                  </span>
                  <div>
                    <div className="regional-stat-pill-value">
                      {t.regional.restaurantsValue}
                    </div>
                    <div className="regional-stat-pill-label">
                      {t.regional.restaurantsLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <article className="regional-card regional-card-dark">
            <img
              src="/images/Dubai Skyline at Golden Dusk.png"
              alt={t.regional.expansionImgAlt}
              className="regional-card-bg"
              loading="lazy"
            />
            <div className="regional-fade-dark" aria-hidden="true" />

            <div className="regional-card-content">
              <div className="regional-eyebrow-row">
                <span className="regional-icon-badge is-dark" aria-hidden="true">
                  <Building2 size={18} strokeWidth={1.9} />
                </span>
                <span className="regional-eyebrow-text is-white">
                  {t.regional.expansionEyebrow}
                </span>
              </div>

              <h2 className="regional-title is-white">{t.regional.expansionTitle}</h2>
              <p className="regional-desc is-white">{t.regional.expansionDesc}</p>

              <div className="expansion-bottom-row">
                <div className="expansion-stats">
                  <div className="expansion-stat">
                    <div className="expansion-stat-top">
                      <Calendar size={17} strokeWidth={1.8} className="expansion-stat-icon" />
                      <span className="expansion-stat-value">
                        {t.regional.yearsValue}
                      </span>
                    </div>
                    <span className="expansion-stat-label">
                      {t.regional.yearsLabel}
                    </span>
                  </div>

                  <div className="expansion-stat">
                    <div className="expansion-stat-top">
                      <Layers size={17} strokeWidth={1.8} className="expansion-stat-icon" />
                      <span className="expansion-stat-value">
                        {t.regional.ksaValue}
                      </span>
                    </div>
                    <span className="expansion-stat-label">
                      {t.regional.ksaLabel}
                    </span>
                  </div>
                </div>

                <div className="expansion-divider" aria-hidden="true" />

                <div className="expansion-markets">
                  <div className="expansion-markets-heading">
                    <MapPin size={14} strokeWidth={2} />
                    <span>{t.regional.marketsLabel}</span>
                  </div>
                  <div className="expansion-market-pills">
                    {t.regional.markets.map((market) => (
                      <span key={market.code} className="market-pill">
                        <FlagIcon code={market.code} />
                        <span>{market.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
