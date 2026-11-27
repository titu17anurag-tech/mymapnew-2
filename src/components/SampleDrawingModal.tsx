import React, { useState } from 'react';
import { X, Download, ZoomIn, Check, FileCheck, ArrowRight } from 'lucide-react';
import { HERO_IMAGES } from '../data/plansData';

interface SampleDrawingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceedToOrder: () => void;
}

export const SampleDrawingModal: React.FC<SampleDrawingModalProps> = ({
  isOpen,
  onClose,
  onProceedToOrder,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-[#2C2622]/80 dark:bg-[#100D0C]/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-white dark:bg-[#26211D] rounded-2xl shadow-2xl border border-[#574D46]/20 dark:border-[#F4F1EE]/15 overflow-hidden max-h-[94dvh] flex flex-col">
        
        {/* Modal Top Bar */}
        <div className="bg-[#574D46] dark:bg-[#1E1A17] text-[#F4F1EE] p-4 sm:p-5 flex items-center justify-between border-b border-[#574D46] dark:border-[#F4F1EE]/15 shrink-0">
          <div className="min-w-0 pr-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="bg-amber-400 text-[#2E2824] text-[10px] sm:text-xs font-black uppercase px-2 py-0.5 rounded">
                Official Sample
              </span>
              <h3 className="text-sm sm:text-lg font-bold text-[#F4F1EE]">
                Architectural 2D Working Blueprint Sample
              </h3>
            </div>
            <p className="text-xs text-[#F4F1EE]/80 mt-0.5">
              Approved format for municipal permissions, bank construction loans &amp; site engineers
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close sample drawing modal"
            className="w-8 h-8 rounded-lg bg-[#F4F1EE]/15 hover:bg-[#F4F1EE]/25 text-[#F4F1EE] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 space-y-6 flex-1 overflow-y-auto">
          
          {/* Blueprint High-Res Preview Canvas */}
          <div className="relative rounded-xl border border-slate-300 dark:border-[#F4F1EE]/15 bg-slate-100 dark:bg-[#1A1614] overflow-hidden group">
            <div className="overflow-auto max-h-[420px] flex items-center justify-center p-2 bg-[#f8fafc] dark:bg-[#1A1614]">
              <img
                src={HERO_IMAGES.blueprint2D}
                alt="Detailed 2D Residential House Floor Plan Architectural Drawing"
                className={`transition-all duration-300 cursor-zoom-in ${
                  isZoomed ? 'scale-150 transform' : 'w-full h-auto max-h-[400px] object-contain'
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  if (e.currentTarget.dataset.fb) return;
                  e.currentTarget.dataset.fb = '1';
                  e.currentTarget.src = HERO_IMAGES.isometric3D;
                }}
              />
            </div>

            <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-[#574D46]/90 backdrop-blur-sm text-[#F4F1EE] px-3 py-1.5 rounded-lg text-xs shadow-md">
              <button
                onClick={() => setIsZoomed(!isZoomed)}
                className="flex items-center gap-1 hover:text-amber-300 transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{isZoomed ? 'Reset Zoom' : 'Click to Zoom'}</span>
              </button>
            </div>
          </div>

          {/* Drawing Specifications breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div className="p-3.5 rounded-xl bg-[#F4F1EE]/70 dark:bg-[#332C27] border border-[#574D46]/15 dark:border-[#F4F1EE]/15">
              <div className="flex items-center gap-2 text-xs font-bold text-[#574D46] dark:text-[#F4F1EE] mb-1">
                <FileCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Technical Precision</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Clean CAD drawing with millimeter room dimensions, external wall thicknesses (9&quot; outer, 4.5&quot; partition), and column grid points.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F4F1EE]/70 dark:bg-[#332C27] border border-[#574D46]/15 dark:border-[#F4F1EE]/15">
              <div className="flex items-center gap-2 text-xs font-bold text-[#574D46] dark:text-[#F4F1EE] mb-1">
                <FileCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Door &amp; Window Schedule</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Complete opening schedules with exact sill heights, lintel clearances, and ventilation cross-paths for natural air movement.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F4F1EE]/70 dark:bg-[#332C27] border border-[#574D46]/15 dark:border-[#F4F1EE]/15">
              <div className="flex items-center gap-2 text-xs font-bold text-[#574D46] dark:text-[#F4F1EE] mb-1">
                <FileCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Print-Ready Delivery</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Delivered in standard A4/A3 vector PDF and high-res image format directly via WhatsApp for easy on-site reference.
              </p>
            </div>
          </div>

          {/* Quick Checklist */}
          <div className="bg-amber-500/10 border border-amber-500/25 rounded-xl p-4">
            <h4 className="text-xs font-extrabold text-amber-900 dark:text-amber-300 uppercase tracking-wider mb-2">
              Everything in this drawing is personalized for your plot:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-amber-950 dark:text-slate-200 font-medium">
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300 shrink-0" />
                <span>Customized to your exact plot dimensions</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300 shrink-0" />
                <span>100% Vastu Shastra compliant orientation</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300 shrink-0" />
                <span>Revisions until you are completely satisfied</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-amber-700 dark:text-amber-300 shrink-0" />
                <span>Delivered directly to your WhatsApp in 24 hours</span>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-[#F4F1EE] dark:bg-[#1E1A17] border-t border-[#574D46]/15 dark:border-[#F4F1EE]/15 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          <div className="text-xs text-slate-600 dark:text-slate-300">
            Want a drawing like this for your plot? Order for <span className="font-bold text-[#574D46] dark:text-amber-300">only ₹499/-</span>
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
                onProceedToOrder();
              }}
              className="w-1/2 sm:w-auto px-5 sm:px-6 py-2.5 bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 text-[#F4F1EE] dark:text-[#2E2824] font-heading font-black text-xs sm:text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Plan for ₹499</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
