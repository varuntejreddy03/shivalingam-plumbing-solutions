import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Award, ThumbsUp, HardHat } from 'lucide-react';
import SafeImage from './SafeImage';

const ABOUT_HIGHLIGHTS = [
  {
    icon: Award,
    title: 'Quality Workmanship',
  },
  {
    icon: ThumbsUp,
    title: 'Customer-Focused Approach',
  },
  {
    icon: HardHat,
    title: 'Reliable Service',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-14 sm:py-16 lg:py-20 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-9 items-center">
          {/* Left: Construction Worker Image with Orange Decorative Corner Accents */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-4 relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl bg-[#0B2D4D] aspect-[4/3] lg:aspect-[5/4]">
              <SafeImage
                src="/media/bathroom-8.webp"
                alt="Construction worker inspecting and tying structural steel rebar on site"
                className="w-full h-full object-cover"
              />
              {/* Orange Top-Left Decorative Corner Wedge */}
              <div
                className="pointer-events-none absolute top-0 left-0 w-24 h-24 bg-[#F59E0B]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
                aria-hidden="true"
              />
              {/* Orange Bottom-Right Subtle Corner Accent */}
              <div
                className="pointer-events-none absolute bottom-0 right-0 w-14 h-14 bg-[#F59E0B]/90"
                style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                aria-hidden="true"
              />
              {/* Floating Quality Tag */}
              <div className="absolute bottom-3 left-3 bg-[#0B2D4D]/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full border border-white/15 shadow-md flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#16C45B]" />
                <span className="text-[11px] font-semibold tracking-wide">
                  Quality Assured Execution
                </span>
              </div>
            </div>
          </motion.div>

          {/* Center: About Us Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#0B2D4D]">
              <span className="w-7 h-[2px] bg-[#F59E0B]" />
              <span>About Us</span>
            </div>

            <h2 className="mt-2.5 font-heading text-2xl sm:text-3xl font-bold text-[#0B2D4D] leading-tight">
              Building Trust Through Quality Work
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              Shivalingam Plumbing Solutions provides plumbing, waterproofing and
              construction-related services with a focus on quality workmanship,
              reliable service and customer satisfaction. From individual
              plumbing requirements to complete construction projects, we aim to
              deliver dependable solutions for every client.
            </p>

            <div className="mt-6">
              <a
                href="#why-choose-us"
                className="inline-flex items-center gap-2 bg-[#0B2D4D] hover:bg-[#123E63] text-white font-semibold text-sm px-6 py-3 rounded-full shadow-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right: Separate Light-Colored Feature Card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="lg:col-span-3"
          >
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-[0_6px_26px_rgba(11,45,77,0.07)] border border-slate-100 space-y-4">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`flex items-center gap-3.5 ${
                      idx !== ABOUT_HIGHLIGHTS.length - 1
                        ? 'pb-4 border-b border-slate-100'
                        : ''
                    }`}
                  >
                    <div className="w-11 h-11 rounded-full bg-amber-50 border border-amber-200/70 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#F59E0B]" />
                    </div>
                    <span className="font-heading text-sm font-semibold text-[#0B2D4D] leading-snug">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
