import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Logo({ compact = false }) {
  return (
    <a href="#home" className="inline-flex items-center shrink-0 focus:outline-none" aria-label={`${SITE_CONFIG.companyName} - Home`}>
      <img src="/media/logo.webp" alt={SITE_CONFIG.companyName} className={`${compact ? 'h-11' : 'h-12 sm:h-14'} w-auto object-contain`} />
    </a>
  );
}
