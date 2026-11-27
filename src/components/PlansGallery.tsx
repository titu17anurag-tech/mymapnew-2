import React, { useState } from 'react';
import { SAMPLE_PLANS, HERO_IMAGES } from '../data/plansData';
import { FloorPlanItem } from '../types';
import { ArrowRight, Compass, Home, Layers, Check, Sparkles } from 'lucide-react';

interface PlansGalleryProps {
  onSelectPlan: (plan: FloorPlanItem) => void;
  onOpenRequirementForPlan: (planTitle: string) => void;
}

export const PlansGallery: React.FC<PlansGalleryProps> = ({
  onSelectPlan,
  onOpenRequirementForPlan,
}) => {
  const [filter, setFilter] = useState<string>('all');

  const filteredPlans = SAMPLE_PLANS.filter((p) => {
    if (filter === 'all') return true;
    if (filter === '30x40') return p.plotSize.includes('30 x 40');
    if (filter === '20x50') return p.plotSize.includes('20 x 50');
    if (filter === '40x60') return p.plotSize.includes('40 x 60');
    if (filter === 'single') return p.floors.includes('Ground');
    return true;
  });

  return (
    <section id="plans" className="py-16 lg:py-24 bg-[#F4F1EE] dark:bg-[#1A1614] border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#574D46] dark:text-amber-300 mb-2">
              Standard Plot Library
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#574D46] dark:text-[#F4F1EE] tracking-tight text-balance">
              Popular House Floor Plans & Layouts
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-xl">
              Engineered by certified architects for standard Indian plot sizes. Every design can be customized to match your exact plot boundary and road orientation.
            </p>
          </div>

          {/* Interactive filter tabs */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1 bg-[#F4F1EE] dark:bg-[#1A1614] rounded-xl max-w-full sm:overflow-x-auto shrink-0 border border-[#574D46]/15 dark:border-[#F4F1EE]/15">
            {[
              { id: 'all', label: 'All Layouts' },
              { id: '30x40', label: '30x40 (1200 sqft)' },
              { id: '20x50', label: '20x50 Linear' },
              { id: '40x60', label: '40x60 Bungalow' },
              { id: 'single', label: 'Ground Floor' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] shadow-xs'
                    : 'text-[#574D46]/75 dark:text-slate-300 hover:text-[#574D46] dark:hover:text-[#F4F1EE]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredPlans.map((plan) => (
            <div
              key={plan.id}
              className="group bg-white dark:bg-[#26211D] rounded-lg border border-[#574D46]/15 dark:border-[#F4F1EE]/15 overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual Thumbnail Switcher */}
                <div className="relative aspect-16/10 overflow-hidden bg-[#463E38]">
                  <img
                    src={plan.image3D}
                    alt={plan.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      if (e.currentTarget.dataset.fb) return;
                      e.currentTarget.dataset.fb = '1';
                      e.currentTarget.src = HERO_IMAGES.isometric3D;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2E2824]/85 via-transparent to-transparent" />
                  
                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="bg-amber-400 text-[#2E2824] font-black text-xs px-2.5 py-1 rounded-md shadow-md">
                      {plan.plotSize}
                    </span>
                    <span className="bg-[#574D46]/85 backdrop-blur-md text-[#F4F1EE] text-xs font-semibold px-2 py-0.5 rounded border border-[#F4F1EE]/20">
                      {plan.bhk}
                    </span>
                  </div>

                  {/* Vastu Badge */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs text-amber-300 font-semibold bg-[#2E2824]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-[#F4F1EE]/15">
                    <Compass className="w-3.5 h-3.5 text-amber-400" />
                    <span>{plan.facing} Facing (Vastu Compliant)</span>
                  </div>
                </div>

                {/* Plan Content */}
                <div className="p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-[#574D46] dark:text-[#F4F1EE] group-hover:text-[#2E2824] dark:group-hover:text-amber-300 transition-colors">
                    {plan.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2">
                    {plan.description}
                  </p>

                  {/* Rooms list preview */}
                  <div className="mt-4 pt-4 border-t border-[#574D46]/15 dark:border-[#F4F1EE]/15 grid grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-200">
                    {plan.rooms.slice(0, 4).map((room) => (
                      <div key={room.name} className="flex items-center gap-1.5 truncate">
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <span className="truncate">{room.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Actions Strip */}
              <div className="p-4 sm:p-5 bg-white dark:bg-[#26211D] border-t border-[#574D46]/15 dark:border-[#F4F1EE]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 block uppercase font-bold">Standard Plan Fee</span>
                  <span className="text-lg font-heading font-extrabold text-[#574D46] dark:text-[#F4F1EE] font-mono">
                    ₹499<span className="text-xs text-slate-500 dark:text-slate-400 font-normal">/-</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:flex items-center gap-2">
                  <button
                    onClick={() => onSelectPlan(plan)}
                    className="px-3.5 py-2.5 text-xs font-bold text-[#574D46] dark:text-[#F4F1EE] bg-[#F4F1EE] dark:bg-[#332C27] hover:bg-[#E6E0D8] dark:hover:bg-[#3F3731] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 rounded-lg transition-colors cursor-pointer text-center"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => onOpenRequirementForPlan(plan.title)}
                    className="px-4 py-2.5 text-xs font-bold text-[#F4F1EE] dark:text-[#2E2824] bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 rounded-lg transition-all shadow-xs flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Order Plan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Centered Warm Taupe Gallery CTA Bar matching reference theme */}
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenRequirementForPlan('Custom Plot Floor Plan')}
            className="w-full max-w-xs py-2.5 px-6 bg-[#736860] hover:bg-[#574D46] dark:bg-[#332C27] dark:hover:bg-[#3F3731] text-white text-xs sm:text-sm font-bold rounded-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <span>+ Request Custom Plot Plan</span>
          </button>
        </div>

      </div>
    </section>
  );
};
