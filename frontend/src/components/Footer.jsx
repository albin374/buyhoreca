import { useState } from 'react';
import { Phone, Mail, ArrowRight, ShoppingCart } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a href="#top" className="footer-logo-card" aria-label="BuyHoReCa.com home">
              {!logoError ? (
                <img
                  src="/images/buyhoreca-logo-header.png"
                  alt="BuyHoReCa.com"
                  className="footer-logo-img"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="footer-logo-fallback">
                  <ShoppingCart size={24} strokeWidth={2.2} />
                  <span>BUYHORECA.COM</span>
                </span>
              )}
            </a>

            <p className="footer-description">{t.footer.description}</p>
            <p className="footer-meta">{t.footer.meta}</p>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">{t.footer.shopHeading}</h3>
            <ul className="footer-links">
              {t.footer.shopLinks.map((label) => (
                <li key={label}>
                  <a href="#shop" className="footer-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">{t.footer.supportHeading}</h3>
            <ul className="footer-links">
              {t.footer.supportLinks.map((label) => (
                <li key={label}>
                  <a href="#support" className="footer-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">{t.footer.legalHeading}</h3>
            <ul className="footer-links">
              {t.footer.legalLinks.map((label) => (
                <li key={label}>
                  <a href="#legal" className="footer-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">{t.footer.reachHeading}</h3>
            <ul className="footer-contact-list">
              <li>
                <a href="tel:+971509936806" className="footer-contact-link" dir="ltr">
                  <Phone size={15} strokeWidth={1.9} />
                  <span>+971 50 993 6806</span>
                </a>
              </li>
              <li>
                <a href="tel:+971565334464" className="footer-contact-link" dir="ltr">
                  <Phone size={15} strokeWidth={1.9} />
                  <span>+971 56 533 4464</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@buyhoreca.com" className="footer-contact-link" dir="ltr">
                  <Mail size={15} strokeWidth={1.9} />
                  <span>info@buyhoreca.com</span>
                </a>
              </li>
            </ul>

            <a href="#quote" className="footer-quote-btn">
              <span>{t.footer.requestQuote}</span>
              <ArrowRight size={15} strokeWidth={2.2} className="rtl-flip" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
