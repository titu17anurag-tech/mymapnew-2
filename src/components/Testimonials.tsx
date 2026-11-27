import React from 'react';
import { TESTIMONIALS } from '../data/plansData';
import { Star, MapPin, Quote } from 'lucide-react';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-14 lg:py-24 bg-white dark:bg-[#221D1A] border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-[#574D46] dark:text-amber-300 mb-2">
            Homeowner Stories
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#574D46] dark:text-[#F4F1EE] tracking-tight text-balance">
            Trusted by 5,000+ Families Across India
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            From plot registration to concrete casting—hear from genuine home builders who built their dream houses using MyMap floor plans.
          </p>
        </div>

        {/* Testimonials 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="bg-[#F4F1EE]/75 dark:bg-[#2B2521] rounded-2xl p-6 sm:p-8 border border-[#574D46]/15 dark:border-[#F4F1EE]/15 shadow-xs flex flex-col justify-between hover:border-[#574D46] dark:hover:border-amber-400/60 transition-colors"
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#574D46]/15 dark:border-[#F4F1EE]/15">
                <div className="font-bold text-[#574D46] dark:text-[#F4F1EE] text-sm">
                  {t.name}
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-300 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#574D46]/60 dark:text-amber-300" />
                  <span>{t.city}</span>
                </div>
                <div className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 mt-1">
                  Plot: {t.plot}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quantified Trust Strip */}
        <div className="mt-12 sm:mt-16 pt-8 border-t border-[#574D46]/15 dark:border-[#F4F1EE]/15 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[#574D46] dark:text-[#F4F1EE] font-mono tabular-nums">5,200+</div>
            <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">Floor Plans Delivered</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[#574D46] dark:text-[#F4F1EE] font-mono tabular-nums">24 Hrs</div>
            <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">Average Turnaround</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[#574D46] dark:text-[#F4F1EE] font-mono tabular-nums">4.9 / 5</div>
            <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">Homeowner Satisfaction</div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold font-heading text-[#574D46] dark:text-[#F4F1EE] font-mono tabular-nums">100%</div>
            <div className="text-xs text-slate-500 dark:text-slate-300 mt-1">Vastu Compliant Design</div>
          </div>
        </div>

      </div>
    </section>
  );
};
