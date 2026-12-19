import { useEffect, useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import BannerSection from './components/BannerSection';
import CategorySection from './components/CategorySection';
import BestSellersSection from './components/BestSellersSection';
import NewInSection from './components/NewInSection';
import BrandsSection from './components/BrandsSection';
import AboutPartnerSection from './components/AboutPartnerSection';
import RegionalSection from './components/RegionalSection';
import BlogSection from './components/BlogSection';
import CategoryPage from './components/CategoryPage';
import Footer from './components/Footer';
import AdminDashboard from './admin/AdminDashboard';

function getRouteFromLocation() {
  const path = window.location.pathname;
  if (path.startsWith('/admin') || window.location.hash === '#admin') {
    return { type: 'admin' };
  }
  if (path.startsWith('/category/')) {
    const slug = path.replace('/category/', '').replace(/\/+$/, '');
    if (slug) return { type: 'category', slug };
  }
  return { type: 'home' };
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromLocation);

  useEffect(() => {
    const handlePop = () => setRoute(getRouteFromLocation());
    window.addEventListener('popstate', handlePop);
    window.addEventListener('hashchange', handlePop);
    return () => {
      window.removeEventListener('popstate', handlePop);
      window.removeEventListener('hashchange', handlePop);
    };
  }, []);

  const navigateHome = () => {
    window.history.pushState({}, '', '/');
    setRoute({ type: 'home' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToCategory = (slug) => {
    window.history.pushState({}, '', `/category/${slug}`);
    setRoute({ type: 'category', slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (route.type === 'admin') {
    return <AdminDashboard onBackToStore={navigateHome} />;
  }

  return (
    <LanguageProvider>
      <Header
        onNavigateHome={navigateHome}
        onSelectCategory={navigateToCategory}
      />
      <main>
        {route.type === 'category' ? (
          <CategoryPage
            key={route.slug}
            slug={route.slug}
            onNavigateHome={navigateHome}
            onSelectCategory={navigateToCategory}
          />
        ) : (
          <>
            <BannerSection />
            <CategorySection onSelectCategory={navigateToCategory} />
            <BestSellersSection />
            <NewInSection />
            <BrandsSection />
            <AboutPartnerSection />
            <RegionalSection />
            <BlogSection />
          </>
        )}
      </main>
      <Footer />
    </LanguageProvider>
  );
}
