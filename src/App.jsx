import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import ProjectsGallerySection from './components/ProjectsGallerySection';
import HowWeWorkSection from './components/HowWeWorkSection';
import FooterSection from './components/FooterSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileActionBar from './components/MobileActionBar';
import { PageHeader, ServiceDetailPage, ContactPage, NotFoundPage } from './pages';
import { SERVICES } from './data/servicesData';
import { navigate } from './router';

const TITLES = {
  '/': 'Shivalingam Plumbing Solutions | Build • Fix • Improve',
  '/about': 'About Us | Shivalingam Plumbing Solutions',
  '/services': 'Our Services | Shivalingam Plumbing Solutions',
  '/projects': 'Our Projects | Shivalingam Plumbing Solutions',
  '/contact': 'Contact Us | Shivalingam Plumbing Solutions',
};

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [enquiryService, setEnquiryService] = useState('');

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPop);
    // Intercept internal links for SPA navigation (real URLs, no reload)
    const onClick = (e) => {
      const a = e.target.closest('a[href^="/"]');
      if (!a || a.target === '_blank' || e.metaKey || e.ctrlKey) return;
      const href = a.getAttribute('href');
      if (href.startsWith('//')) return;
      e.preventDefault();
      navigate(href);
    };
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPop);
      document.removeEventListener('click', onClick);
    };
  }, []);

  useEffect(() => {
    const service = SERVICES.find((s) => path === `/services/${s.id}`);
    document.title = service
      ? `${service.title} | Shivalingam Plumbing Solutions`
      : TITLES[path] || 'Shivalingam Plumbing Solutions';
  }, [path]);

  const goToService = useCallback((service) => navigate(`/services/${service.id}`), []);

  const goToEnquiry = useCallback((serviceTitle = '') => {
    if (serviceTitle) setEnquiryService(serviceTitle);
    navigate('/contact');
    setTimeout(() => {
      const formEl = document.getElementById('enquiry-form');
      if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const nameEl = document.getElementById('enquiry-name');
      if (nameEl) nameEl.focus({ preventScroll: true });
    }, 150);
  }, []);

  const serviceMatch = SERVICES.find((s) => path === `/services/${s.id}`);

  let page;
  if (path === '/') {
    page = (
      <>
        <HeroBanner onSelectService={goToService} />
        <ServicesSection onKnowMore={goToService} />
        <WhyChooseUsSection />
        <ProjectsGallerySection />
        <HowWeWorkSection />
      </>
    );
  } else if (path === '/about') {
    page = (
      <>
        <PageHeader title="About Us" subtitle="Plumbing, waterproofing and complete construction solutions you can trust." />
        <AboutSection />
        <WhyChooseUsSection />
        <HowWeWorkSection />
      </>
    );
  } else if (path === '/services') {
    page = (
      <>
        <PageHeader title="Our Services" subtitle="Plumbing, waterproofing, core & slab cutting, house plans, centring and construction." />
        <ServicesSection onKnowMore={goToService} />
        <HowWeWorkSection />
      </>
    );
  } else if (serviceMatch) {
    page = <ServiceDetailPage service={serviceMatch} onRequestQuote={goToEnquiry} />;
  } else if (path === '/projects') {
    page = (
      <>
        <PageHeader title="Our Projects" subtitle="Real bathroom and kitchen work shared by our team." />
        <ProjectsGallerySection />
      </>
    );
  } else if (path === '/contact') {
    page = <ContactPage preselectedService={enquiryService} />;
  } else {
    page = <NotFoundPage />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar path={path} onSelectService={goToService} />
      <main className="flex-1">{page}</main>
      <FooterSection onSelectService={goToService} />
      <FloatingWhatsApp />
      <MobileActionBar onGetQuote={() => goToEnquiry()} />
    </div>
  );
}
