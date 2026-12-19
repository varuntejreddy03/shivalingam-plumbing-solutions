import React from 'react';
import { Check, Phone, ArrowRight, ArrowLeft } from 'lucide-react';
import SafeImage from './components/SafeImage';
import WhatsAppIcon from './components/WhatsAppIcon';
import EnquiryForm from './components/EnquiryForm';
import { SERVICES } from './data/servicesData';
import { SITE_CONFIG, getWhatsAppUrl } from './config/siteConfig';

export function PageHeader({ title, subtitle }) {
  return (
    <section className="bg-[#0B2D4D] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">Shivalingam Plumbing Solutions</p>
        <h1 className="mt-2 font-heading text-3xl sm:text-4xl font-bold">{title}</h1>
        {subtitle && <p className="mt-2 text-sm sm:text-base text-slate-200 max-w-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}

export function ServiceDetailPage({ service, onRequestQuote }) {
  if (!service) return <NotFoundPage />;
  const others = SERVICES.filter((s) => s.id !== service.id);
  return (
    <>
      <PageHeader title={service.title} subtitle={service.shortDesc} />
      <section className="py-10 sm:py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-start">
          <div className="rounded-2xl overflow-hidden shadow-lg aspect-[4/3] bg-slate-100">
            <SafeImage src={service.image} alt={service.alt} className="w-full h-full object-cover" />
          </div>
          <div>
            <a href="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B2D4D] hover:text-[#F59E0B]"><ArrowLeft className="w-4 h-4" /> All Services</a>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">{service.fullDesc}</p>
            <ul className="mt-5 space-y-2.5">
              {service.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" /><span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => onRequestQuote(service.title)} className="inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#e59007] text-white font-semibold text-sm px-5 py-3 rounded-full cursor-pointer">Get a Quote <ArrowRight className="w-4 h-4" /></button>
              <a href={getWhatsAppUrl(`Hello Shivalingam Plumbing Solutions, I would like to enquire about ${service.title}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#16C45B] hover:bg-[#13ae50] text-white font-semibold text-sm px-5 py-3 rounded-full"><WhatsAppIcon className="w-4 h-4" /> WhatsApp Us</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <h2 className="font-heading text-xl font-bold text-[#0B2D4D] mb-4">Other Services</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((s) => (
              <a key={s.id} href={`/services/${s.id}`} className="px-4 py-2 rounded-full bg-[#F5F7FA] hover:bg-[#0B2D4D] hover:text-white text-sm font-medium text-[#0B2D4D] transition-colors">{s.title}</a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage({ preselectedService }) {
  return (
    <>
      <PageHeader title="Contact Us" subtitle="Call, WhatsApp or send an enquiry — we will get back to you." />
      <section className="py-10 sm:py-14 bg-[#F5F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-4">
            <a href={`tel:+${SITE_CONFIG.whatsappNumber}`} className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <span className="w-11 h-11 rounded-full bg-[#0B2D4D] text-white flex items-center justify-center shrink-0"><Phone className="w-5 h-5" /></span>
              <span><span className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">Call Us</span><span className="block font-heading font-bold text-[#0B2D4D]">{SITE_CONFIG.displayPhone}</span></span>
            </a>
            <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <span className="w-11 h-11 rounded-full bg-[#16C45B] text-white flex items-center justify-center shrink-0"><WhatsAppIcon className="w-5 h-5" /></span>
              <span><span className="block text-xs uppercase tracking-wider text-slate-500 font-semibold">WhatsApp</span><span className="block font-heading font-bold text-[#0B2D4D]">Chat with us now</span></span>
            </a>
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <h2 className="font-heading font-bold text-[#0B2D4D] mb-3">Our Services</h2>
              <div className="flex flex-wrap gap-2">
                {SERVICES.map((s) => (
                  <a key={s.id} href={`/services/${s.id}`} className="px-3.5 py-1.5 rounded-full bg-[#F5F7FA] hover:bg-[#0B2D4D] hover:text-white text-[13px] font-medium text-[#0B2D4D] transition-colors">{s.title}</a>
                ))}
              </div>
            </div>
          </div>
          <EnquiryForm preselectedService={preselectedService} />
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <section className="py-16 bg-white text-center px-4">
      <h1 className="font-heading text-3xl font-bold text-[#0B2D4D]">Page Not Found</h1>
      <p className="mt-2 text-slate-600 text-sm">The page you are looking for does not exist.</p>
      <a href="/" className="mt-6 inline-flex items-center gap-2 bg-[#F59E0B] hover:bg-[#e59007] text-white font-semibold text-sm px-5 py-3 rounded-full">Go to Home <ArrowRight className="w-4 h-4" /></a>
    </section>
  );
}
