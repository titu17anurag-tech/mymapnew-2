import React from 'react';
import { Compass, Sparkles, CheckCircle2, ShieldAlert } from 'lucide-react';

export const VastuGuide: React.FC = () => {
  const vastuZones = [
    {
      direction: 'North-East (Ishanya)',
      title: 'Pooja Room & Main Gate',
      color: 'border-[#6EA3CA] dark:border-[#6EA3CA]/55 bg-[#EBF3F9] dark:bg-[#1D2832] text-[#2E2824] dark:text-[#F4F1EE]',
      badge: 'Spiritual Peace',
      description: 'The most sacred zone. Ideal for Mandir, meditation niche, and underground water sump. Must remain light and clutter-free.',
    },
    {
      direction: 'South-East (Agni Corner)',
      title: 'Kitchen & Cooking Zone',
      color: 'border-[#E8C547] dark:border-[#E8C547]/55 bg-[#FDF7DF] dark:bg-[#2E281B] text-[#2E2824] dark:text-[#F4F1EE]',
      badge: 'Health & Vitality',
      description: 'Ruled by Fire (Agni). Platform facing East ensures morning light while cooking. Electrical inverter & meter location.',
    },
    {
      direction: 'South-West (Nairutya)',
      title: 'Master Bedroom Suite',
      color: 'border-emerald-500/70 dark:border-emerald-500/45 bg-emerald-50 dark:bg-emerald-950/35 text-[#2E2824] dark:text-[#F4F1EE]',
      badge: 'Stability & Wealth',
      description: 'The heaviest quadrant of the house. Ideal for the master of the house, heavy wardrobes, and reinforced structural columns.',
    },
    {
      direction: 'North-West (Vayu)',
      title: 'Guest Room & Car Parking',
      color: 'border-[#736860] dark:border-[#736860]/60 bg-white dark:bg-[#2B2521] text-[#2E2824] dark:text-[#F4F1EE]',
      badge: 'Movement & Social',
      description: 'Governed by Air. Perfect for children’s study room, guest bedroom, vehicle parking, and septic tank placements.',
    },
  ];

  return (
    <section id="vastu" className="py-14 lg:py-24 bg-[#F4F1EE] dark:bg-[#1A1614] border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="text-xs font-bold uppercase tracking-wider text-[#574D46]/75 dark:text-amber-300 mb-2 flex items-center justify-center gap-1.5">
            <Compass className="w-4 h-4 text-[#574D46] dark:text-amber-300" />
            <span>Traditional Wisdom Meets Civil Engineering</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#574D46] dark:text-[#F4F1EE] tracking-tight text-balance">
            100% Vastu Shastra Compliant Floor Plans
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Every home designed by MyMap balances Vedic directional energy with modern spatial ergonomics, maximizing cross-ventilation, natural sunlight, and harmonious living.
          </p>
        </div>

        {/* 4 Directional Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {vastuZones.map((zone) => (
            <div
              key={zone.direction}
              className={`p-5 sm:p-6 rounded-2xl border-2 ${zone.color} shadow-xs flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-white/85 dark:bg-[#1A1614]/80 text-slate-900 dark:text-[#F4F1EE] px-2 py-0.5 rounded shadow-2xs">
                    {zone.badge}
                  </span>
                </div>

                <div className="text-xs font-extrabold opacity-80 uppercase tracking-wide">
                  {zone.direction}
                </div>

                <h3 className="text-lg font-bold text-slate-900 dark:text-[#F4F1EE] mt-1 mb-2">
                  {zone.title}
                </h3>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {zone.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-300/40 dark:border-white/15 flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Verified in our ₹499 plan</span>
              </div>
            </div>
          ))}
        </div>

        {/* Central Brahmasthan Note */}
        <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#26211D] border border-slate-200 dark:border-[#F4F1EE]/15 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-400/15 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900 dark:text-[#F4F1EE]">
                The Central Brahmasthan Harmony
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl leading-relaxed">
                We ensure the center of your house is never choked with heavy columns or toilets. Our layouts introduce open dining halls or skylight shafts that invite positive energy and natural breezes.
              </p>
            </div>
          </div>
          <div className="text-xs font-bold text-slate-500 dark:text-slate-200 whitespace-nowrap bg-slate-100 dark:bg-[#332C27] px-3 py-2 rounded-lg">
            NBC Bye-Laws &amp; Vastu Certified
          </div>
        </div>

      </div>
    </section>
  );
};
