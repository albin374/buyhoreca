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
import Footer from './components/Footer';
import AdminDashboard from './admin/AdminDashboard';

function isAdminRoute() {
  return (
    window.location.pathname.startsWith('/admin') ||
    window.location.hash === '#admin'
  );
}

export default function App() {
  const [showAdmin, setShowAdmin] = useState(isAdminRoute);

  useEffect(() => {
    const handlePop = () => setShowAdmin(isAdminRoute());
    window.addEventListener('popstate', handlePop);
    window.addEventListener('hashchange', handlePop);
    return () => {
      window.removeEventListener('popstate', handlePop);
      window.removeEventListener('hashchange', handlePop);
    };
  }, []);

  const navigateToStore = () => {
    window.history.pushState({}, '', '/');
    setShowAdmin(false);
  };

  if (showAdmin) {
    return <AdminDashboard onBackToStore={navigateToStore} />;
  }

  return (
    <LanguageProvider>
      <Header />
      <main>
        <BannerSection />
        <CategorySection />
        <BestSellersSection />
        <NewInSection />
        <BrandsSection />
        <AboutPartnerSection />
        <RegionalSection />
        <BlogSection />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
