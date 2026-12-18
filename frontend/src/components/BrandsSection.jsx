import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import './BrandsSection.css';

const BRANDS = [
  { name: 'Borgonovo', logo: '/images/Brands/borgonovo_blogo.avif' },
  { name: 'Bunn', logo: '/images/Brands/brand-bunn-logo.avif' },
  { name: 'Cal-Mil', logo: '/images/Brands/CAL_MIL_Red_Badge_Logo.avif' },
  { name: 'Carlisle', logo: '/images/Brands/carlisle-vector-logo.png' },
  { name: 'Cooper-Atkins', logo: '/images/Brands/cooper-atkins-corporation-logo-vector.png' },
  { name: 'Cristema', logo: '/images/Brands/cristema_blogo.avif' },
  { name: 'Ditting', logo: '/images/Brands/ditting_b_logo.avif' },
  { name: 'Hoteloop', logo: '/images/Brands/Hoteloop_e84bbbbd-ba12-4f37-a6e2-41c9e85ce7f6.avif' },
  { name: 'iSi', logo: '/images/Brands/isi_blogo.avif' },
  { name: 'JB Products Jinglao', logo: '/images/Brands/JB_Products_Jinglao_Logo.avif' },
  { name: 'Jiwins', logo: '/images/Brands/JIWINS_Red_Oval_Logo.avif' },
  { name: 'Partner Brand', logo: '/images/Brands/logo.avif' },
  { name: 'Brewing Edge', logo: '/images/Brands/Logo_Brewing_Edge.avif' },
  { name: 'Edhard', logo: '/images/Brands/Logo_Edhard.avif' },
  { name: 'Gi.Metal', logo: '/images/Brands/Logo_Gimetal.avif' },
  { name: 'Cambro', logo: '/images/Brands/logo-cambro-ed77fd713f21cf0024a9a2b571e55fffb541df36b756a5b9eee1b3a0be7d8b2c.avif' },
  { name: 'Hospitality Brand', logo: '/images/Brands/New_Project_-_2023-05-18T104803.830.avif' },
  { name: 'Featured Brand', logo: '/images/Brands/New_Project_69.avif' },
];

function BrandCard({ brand }) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href={`#brand-${brand.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
      className="brand-card"
      aria-label={brand.name}
    >
      {!imgError ? (
        <img
          src={brand.logo}
          alt={brand.name}
          className="brand-card-img"
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="brand-card-fallback">{brand.name}</span>
      )}
    </a>
  );
}

export default function BrandsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="shop-by-brand"
      className="brands-section"
      aria-labelledby="our-brands-heading"
    >
      <div className="brands-header">
        <div>
          <h2 id="our-brands-heading" className="brands-heading">
            {t.brands.heading}
          </h2>
          <p className="brands-subheading">{t.brands.subheading}</p>
        </div>

        <a href="#all-brands" className="brands-view-all">
          <span>{t.brands.viewAll}</span>
          <ArrowRight size={15} strokeWidth={2.2} className="rtl-flip" />
        </a>
      </div>

      <div className="brands-grid">
        {BRANDS.map((brand) => (
          <BrandCard key={brand.logo} brand={brand} />
        ))}
      </div>
    </section>
  );
}
