import { useState } from 'react';
import { ShieldCheck, ArrowRight, FileText, Copy, Check } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import './BannerSection.css';

export default function BannerSection() {
  const { t } = useLanguage();
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedCode(code);
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2000);
  };

  return (
    <section className="banner-section" aria-label="Hospitality supply promotions">
      <div className="banner-grid">
        <div className="hero-card">
          <img
            src="/images/hero-main.jpg"
            alt="Commercial restaurant kitchen with stainless steel cookware and shelving"
            className="card-bg-image"
          />
          <div className="hero-overlay" aria-hidden="true" />

          <div className="hero-content">
            <div className="hero-main">
              <div className="hero-badge">
                <ShieldCheck size={14} strokeWidth={2.2} />
                <span>{t.banner.badge}</span>
              </div>

              <h1 className="hero-title">
                {t.banner.headlineLine1}
                <br />
                {t.banner.headlineLine2}
                <br />
                {t.banner.headlineLine3}
              </h1>

              <p className="hero-subtitle">{t.banner.subtitle}</p>

              <div className="hero-actions">
                <a href="#products" className="btn-primary">
                  <span>{t.banner.shopAll}</span>
                  <ArrowRight size={16} strokeWidth={2.2} className="rtl-flip" />
                </a>
                <a href="#quote" className="btn-secondary">
                  <span>{t.banner.getQuote}</span>
                  <FileText size={15} strokeWidth={2} />
                </a>
              </div>
            </div>

            <ul className="hero-trust-list">
              {t.banner.trustItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="promo-stack">
          {t.banner.promos.map((card) => {
            const isCopied = copiedCode === card.code;
            return (
              <article key={card.id} className="promo-card">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="card-bg-image"
                />
                <div className="promo-overlay" aria-hidden="true" />

                <div className="promo-content">
                  <span className="promo-eyebrow">{card.eyebrow}</span>
                  <h2 className="promo-title">{card.title}</h2>
                  <button
                    type="button"
                    className={`copy-code-btn ${isCopied ? 'is-copied' : ''}`}
                    onClick={() => handleCopyCode(card.code)}
                    aria-label={`${t.banner.copyCode} ${card.code}`}
                  >
                    {isCopied ? (
                      <Check size={14} strokeWidth={2.4} />
                    ) : (
                      <Copy size={14} strokeWidth={2} />
                    )}
                    <span>{isCopied ? t.banner.copied : t.banner.copyCode}</span>
                    <strong className="promo-code" dir="ltr">
                      {card.code}
                    </strong>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
