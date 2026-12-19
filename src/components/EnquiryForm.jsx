import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { SERVICES } from '../data/servicesData';
import { SITE_CONFIG, getWhatsAppUrl } from '../config/siteConfig';

export default function EnquiryForm({ preselectedService }) {
  const [service, setService] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setSubmittedData(null);
      setErrorMsg('');
    }
  }, [preselectedService]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[\s\-()]/g, '');
    if (!service) return setErrorMsg('Please select a service.');
    if (trimmedName.length < 2) return setErrorMsg('Please enter your name (at least 2 characters).');
    if (!/^\+?\d{10,14}$/.test(cleanedPhone)) return setErrorMsg('Please enter a valid 10-digit phone number.');
    setIsSubmitting(true);
    window.open(
      getWhatsAppUrl(`Hello Shivalingam Plumbing Solutions, my name is ${trimmedName} (${cleanedPhone}). I would like to enquire about ${service}.`),
      '_blank', 'noopener,noreferrer'
    );
    try {
      if (SITE_CONFIG.enquiryEndpoint) {
        await fetch(SITE_CONFIG.enquiryEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ service, name: trimmedName, phone: cleanedPhone, source: 'website-enquiry-form', submittedAt: new Date().toISOString() }),
        });
      }
      setSubmittedData({ service, name: trimmedName, phone: cleanedPhone });
      setService(''); setName(''); setPhone('');
    } catch {
      setSubmittedData({ service, name: trimmedName, phone: cleanedPhone });
    } finally { setIsSubmitting(false); }
  };

  const inputCls = 'w-full rounded-lg bg-white text-[#0B2D4D] placeholder:text-slate-400 text-base sm:text-sm px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]';
  return (
    <div id="enquiry-form" className="bg-[#0B2D4D] rounded-2xl p-5 sm:p-6 text-white shadow-xl">
      <h3 className="font-heading text-base sm:text-lg font-bold text-white mb-3.5">Enquiry Form</h3>
      {submittedData ? (
        <div className="bg-[#123E63] rounded-xl p-4 border border-white/10 space-y-3">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#16C45B] shrink-0 mt-0.5" />
            <div className="text-sm leading-relaxed">
              <p className="font-semibold text-white">Thank you, {submittedData.name}!</p>
              <p className="text-slate-200 mt-1">Your enquiry for <span className="text-[#F59E0B] font-semibold">{submittedData.service}</span> has been sent on WhatsApp. If WhatsApp did not open, tap the button below.</p>
            </div>
          </div>
          <a href={getWhatsAppUrl(`Hello Shivalingam Plumbing Solutions, my name is ${submittedData.name} (${submittedData.phone}). I would like to enquire about ${submittedData.service}.`)} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-2 bg-[#16C45B] hover:bg-[#13ae50] text-white font-semibold text-sm py-2.5 px-4 rounded-lg transition-colors">
            <WhatsAppIcon className="w-4 h-4" /><span>Open WhatsApp Again</span>
          </a>
          <button type="button" onClick={() => setSubmittedData(null)} className="w-full text-xs text-slate-300 hover:text-white underline cursor-pointer">Submit another enquiry</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
          <label htmlFor="enquiry-service" className="sr-only">Select Service</label>
          <select id="enquiry-service" value={service} onChange={(e) => setService(e.target.value)} required className={inputCls + ' font-medium'}>
            <option value="">Select Service</option>
            {SERVICES.map((item) => <option key={item.id} value={item.title}>{item.title}</option>)}
            <option value="General Construction Enquiry">General Construction Enquiry</option>
          </select>
          <label htmlFor="enquiry-name" className="sr-only">Your Name</label>
          <input id="enquiry-name" type="text" placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} required className={inputCls} />
          <label htmlFor="enquiry-phone" className="sr-only">Phone Number</label>
          <input id="enquiry-phone" type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required className={inputCls} />
          {errorMsg && (
            <div role="alert" className="flex items-start gap-1.5 text-xs text-amber-300 bg-red-950/40 rounded-lg px-2.5 py-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" /><span>{errorMsg}</span>
            </div>
          )}
          <button type="submit" disabled={isSubmitting} className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 bg-[#F59E0B] hover:bg-[#e59007] disabled:opacity-60 text-white font-semibold text-sm py-2.5 px-4 rounded-lg shadow transition-colors cursor-pointer">
            <span>{isSubmitting ? 'Opening WhatsApp...' : 'Submit on WhatsApp'}</span><ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      )}
    </div>
  );
}
