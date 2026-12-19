import React from 'react';
import { Phone, MapPin, Check, ExternalLink } from 'lucide-react';
import Logo from './Logo';
import WhatsAppIcon from './WhatsAppIcon';
import { SERVICES } from '../data/servicesData';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

const QUICK_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact Us', href: '/contact' },
];

function SocialIconSvg({ name }) {
  switch (name) {
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
        </svg>
      );
    case 'YouTube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2 28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15.2V8.8L15.6 12 10 15.2z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.35 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
  }
}

export default function FooterSection({ onSelectService }) {
  return (
    <footer id="contact" className="bg-white border-t border-slate-200">
      {/* Main Multi-Column Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-7">
          {/* Column 1: Company Information */}
          <div className="lg:col-span-4 space-y-4">
            <Logo compact />
            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed max-w-xs">
              Your trusted partner for{' '}
              <span className="font-semibold text-[#0B2D4D]">
                plumbing, waterproofing
              </span>{' '}
              and complete construction solutions.
            </p>
            {SITE_CONFIG.socialLinks.length > 0 && (
            <div className="flex items-center gap-2.5 pt-1">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-8 h-8 rounded-full bg-[#0B2D4D] hover:bg-[#F59E0B] text-white flex items-center justify-center transition-colors duration-200"
                >
                  <SocialIconSvg name={social.name} />
                </a>
              ))}
            </div>
            )}
          </div>

          {/* Column 2 & 3 grouped neatly side-by-side on mobile */}
          <div className="grid grid-cols-2 gap-6 md:contents">
            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-sm font-bold text-[#0B2D4D] mb-3.5">
                Quick Links
              </h3>
              <ul className="space-y-2.5 sm:space-y-2">
                {QUICK_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-block py-0.5 text-[13px] text-slate-600 hover:text-[#F59E0B] transition-colors font-medium"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Our Services */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-sm font-bold text-[#0B2D4D] mb-3.5">
                Our Services
              </h3>
              <ul className="space-y-2.5 sm:space-y-2">
                {SERVICES.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectService(item)}
                      className="inline-flex items-start gap-1.5 py-0.5 text-left text-[13px] text-slate-600 hover:text-[#0B2D4D] transition-colors cursor-pointer group"
                    >
                      <Check className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                      <span className="group-hover:underline">{item.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-sm font-bold text-[#0B2D4D] mb-3.5">
              Contact Us
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-600">
              <li>
                <a
                  href={`tel:+${SITE_CONFIG.whatsappNumber}`}
                  className="inline-flex items-center gap-2 font-medium text-[#0B2D4D] hover:text-[#F59E0B] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  <span>{SITE_CONFIG.displayPhone}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-700 hover:text-[#16C45B] font-medium transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#16C45B] shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
              {SITE_CONFIG.locationLabel && (
                <li className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.locationLabel}</span>
                </li>
              )}
            </ul>

            {/* Google Maps embed — shown only once a real address is added */}
            {SITE_CONFIG.mapEmbedUrl && (
            <div className="mt-3 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-100">
              <iframe
                title="Shivalingam Plumbing Solutions Location Map"
                src={SITE_CONFIG.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-24 border-0"
              />
              <a
                href={SITE_CONFIG.mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1 bg-slate-50 hover:bg-slate-100 text-[11px] font-medium text-[#0B2D4D] py-1.5 border-t border-slate-200 transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3 text-[#F59E0B]" />
              </a>
            </div>
            )}
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar (extra bottom padding on mobile for sticky action bar) */}
      <div className="bg-[#0B2D4D] text-white pt-4 pb-20 sm:py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-200 sm:pr-20 text-center sm:text-left">
          <p>© 2026 {SITE_CONFIG.companyName}. All Rights Reserved. Website by StaffArc</p>
          <div className="flex items-center gap-2.5">
            <span className="h-[1px] w-8 bg-[#F59E0B]" />
            <span className="font-medium tracking-wide text-white">
              {SITE_CONFIG.tagline}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
