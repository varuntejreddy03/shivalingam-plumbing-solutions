import React, { useState, useEffect, useLayoutEffect, useCallback, useRef } from 'react';
import gsap from 'gsap';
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
  const mainRef = useRef(null);

  // Every page change: jump straight to top (instant, not smooth-scroll drift),
  // then GSAP page-enter animation.
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(mainRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      const blocks = mainRef.current.querySelectorAll('section, header, article');
      gsap.fromTo(
        blocks,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' }
      );
      const headings = mainRef.current.querySelectorAll('h1, h2');
      gsap.fromTo(
        headings,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.06, delay: 0.05, clearProps: 'transform' }
      );
    }, mainRef);
    return () => ctx.revert();
  }, [path]);

  useEffect(() => {
    const onPop = () => {
      setPath(window.location.pathname);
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
      <main ref={mainRef} className="flex-1">{page}</main>
      <FooterSection onSelectService={goToService} />
      <FloatingWhatsApp />
      <MobileActionBar onGetQuote={() => goToEnquiry()} />
    </div>
  );
}
