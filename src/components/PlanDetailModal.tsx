import React, { useState } from 'react';
import { X, Check, Compass, Layers, Eye, ArrowRight, ShieldCheck, Download } from 'lucide-react';
import { FloorPlanItem } from '../types';
import { HERO_IMAGES } from '../data/plansData';

interface PlanDetailModalProps {
  plan: FloorPlanItem | null;
  onClose: () => void;
  onOrderPlan: (planTitle: string) => void;
}

export const PlanDetailModal: React.FC<PlanDetailModalProps> = ({
  plan,
  onClose,
  onOrderPlan,
}) => {
  const [activeView, setActiveView] = useState<'3d' | '2d' | 'elevation'>('3d');

  if (!plan) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-[#2C2622]/80 dark:bg-[#100D0C]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#26211D] rounded-2xl shadow-2xl border border-[#574D46]/20 dark:border-[#F4F1EE]/15 overflow-hidden max-h-[94dvh] flex flex-col">
        
        {/* Modal Header */}
        <div className="bg-[#574D46] dark:bg-[#1E1A17] text-[#F4F1EE] p-4 sm:p-5 flex items-center justify-between border-b border-[#574D46] dark:border-[#F4F1EE]/15 shrink-0">
          <div className="min-w-0 pr-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-amber-400 text-[#2E2824] text-xs font-black px-2 py-0.5 rounded uppercase">
                {plan.plotSize}
              </span>
              <span className="text-xs text-[#F4F1EE]/80 font-medium">
                {plan.totalArea}
              </span>
            </div>
            <h3 className="text-base sm:text-xl font-bold text-[#F4F1EE] mt-1">
              {plan.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close plan detail modal"
            className="w-8 h-8 rounded-lg bg-[#F4F1EE]/15 hover:bg-[#F4F1EE]/25 text-[#F4F1EE] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 space-y-6 flex-1 overflow-y-auto">
          
          {/* Perspective View Switcher */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveView('3d')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                activeView === '3d'
                  ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] border-[#574D46] dark:border-amber-400'
                  : 'bg-[#F4F1EE] dark:bg-[#332C27] text-[#574D46] dark:text-[#F4F1EE] border-[#574D46]/15 dark:border-[#F4F1EE]/15 hover:bg-[#E6E0D8] dark:hover:bg-[#3F3731]'
              }`}
            >
              3D Furnished Isometric
            </button>
            <button
              onClick={() => setActiveView('2d')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                activeView === '2d'
                  ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] border-[#574D46] dark:border-amber-400'
                  : 'bg-[#F4F1EE] dark:bg-[#332C27] text-[#574D46] dark:text-[#F4F1EE] border-[#574D46]/15 dark:border-[#F4F1EE]/15 hover:bg-[#E6E0D8] dark:hover:bg-[#3F3731]'
              }`}
            >
              2D Working CAD Blueprint
            </button>
            {plan.imageElevation && (
              <button
                onClick={() => setActiveView('elevation')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                  activeView === 'elevation'
                    ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] border-[#574D46] dark:border-amber-400'
                    : 'bg-[#F4F1EE] dark:bg-[#332C27] text-[#574D46] dark:text-[#F4F1EE] border-[#574D46]/15 dark:border-[#F4F1EE]/15 hover:bg-[#E6E0D8] dark:hover:bg-[#3F3731]'
                }`}
              >
                Front Exterior Elevation
              </button>
            )}
          </div>

          {/* Visual Showcase Frame */}
          <div className="rounded-xl overflow-hidden bg-[#463E38] aspect-16/9 relative border border-[#574D46]/20 dark:border-[#F4F1EE]/15">
            {activeView === '3d' && (
              <img
                src={plan.image3D}
                alt={plan.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (e.currentTarget.dataset.fb) return;
                  e.currentTarget.dataset.fb = '1';
                  e.currentTarget.src = HERO_IMAGES.isometric3D;
                }}
              />
            )}
            {activeView === '2d' && (
              <img
                src={plan.image2D}
                alt={plan.title}
                className="w-full h-full object-contain bg-white"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (e.currentTarget.dataset.fb) return;
                  e.currentTarget.dataset.fb = '1';
                  e.currentTarget.src = HERO_IMAGES.blueprint2D;
                }}
              />
            )}
            {activeView === 'elevation' && plan.imageElevation && (
              <img
                src={plan.imageElevation}
                alt={plan.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (e.currentTarget.dataset.fb) return;
                  e.currentTarget.dataset.fb = '1';
                  e.currentTarget.src = HERO_IMAGES.elevationDuplex;
                }}
              />
            )}
          </div>

          {/* Detailed Room Dimensions Table */}
          <div>
            <h4 className="text-sm font-extrabold text-[#574D46] dark:text-[#F4F1EE] uppercase tracking-wider mb-3 flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-500 dark:text-amber-300" />
              <span>Room Schedule &amp; Vastu Direction Alignment</span>
            </h4>

            <div className="border border-[#574D46]/15 dark:border-[#F4F1EE]/15 rounded-xl overflow-x-auto text-xs">
              <table className="w-full divide-y divide-slate-200 dark:divide-[#F4F1EE]/15">
                <thead className="bg-[#F4F1EE] dark:bg-[#332C27] text-[#574D46] dark:text-[#F4F1EE] font-bold">
                  <tr>
                    <th className="px-3 py-2 text-left">Room / Zone</th>
                    <th className="px-3 py-2 text-left font-mono">Dimensions</th>
                    <th className="px-3 py-2 text-left">Vastu Direction</th>
                    <th className="px-3 py-2 text-left hidden sm:table-cell">Key Specifications</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-[#F4F1EE]/10 bg-white dark:bg-[#26211D]">
                  {plan.rooms.map((room) => (
                    <tr key={room.name} className="hover:bg-[#F4F1EE]/40 dark:hover:bg-[#332C27]/60">
                      <td className="px-3 py-2 font-semibold text-[#574D46] dark:text-[#F4F1EE]">{room.name}</td>
                      <td className="px-3 py-2 font-mono font-medium text-slate-700 dark:text-slate-200">{room.dimensions}</td>
                      <td className="px-3 py-2 text-amber-700 dark:text-amber-300 font-medium">{room.vastuDirection}</td>
                      <td className="px-3 py-2 text-slate-500 dark:text-slate-300 hidden sm:table-cell">{room.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Guarantee */}
          <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F4F1EE]/70 dark:bg-[#332C27] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 text-xs text-slate-700 dark:text-slate-200">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              All CAD drawings are prepared according to standard Indian civil engineering codes with custom revisions included.
            </span>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-[#F4F1EE] dark:bg-[#1E1A17] border-t border-[#574D46]/15 dark:border-[#F4F1EE]/15 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-600 dark:text-slate-300">
            Price for custom drawing: <span className="font-extrabold text-base text-[#574D46] dark:text-amber-300">₹499/-</span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2 text-xs font-bold text-[#574D46]/75 dark:text-[#F4F1EE]/80 hover:text-[#574D46] dark:hover:text-[#F4F1EE] cursor-pointer"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onOrderPlan(plan.title);
              }}
              className="w-1/2 sm:w-auto px-5 sm:px-6 py-2.5 bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 text-[#F4F1EE] dark:text-[#2E2824] font-heading font-black text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Customize Layout ₹499</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
