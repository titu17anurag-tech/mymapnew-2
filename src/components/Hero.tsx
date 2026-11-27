import React from 'react';
import {
  CheckCircle2,
  ArrowRight,
  FileText,
  Sun,
  Moon,
  Mail,
} from 'lucide-react';
import { HERO_IMAGES } from '../data/plansData';
import { useTheme } from '../context/ThemeContext';

interface HeroProps {
  onOpenRequirementModal: () => void;
  onOpenSampleModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenRequirementModal,
  onOpenSampleModal,
}) => {
  const { isNight, toggleTheme } = useTheme();

  return (
    <section className="relative overflow-hidden bg-[#EBE7E2] dark:bg-[#1A1614] text-[#2E2824] dark:text-[#F4F1EE] transition-colors">
      {/* Espresso Brown Horizontal Studio Strip matching reference header rhythm */}
      <div className="bg-[#574D46] dark:bg-[#2B2521] text-[#F4F1EE] border-b border-[#463E38] dark:border-[#F4F1EE]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 sm:gap-3 font-semibold tracking-wide text-[11px] sm:text-xs text-[#F4F1EE]/90">
            <span className="text-[#E8C547] font-bold">Architect for All</span>
            <span aria-hidden="true" className="text-[#F4F1EE]/40">·</span>
            <span>Floor Plans</span>
            <span aria-hidden="true" className="text-[#F4F1EE]/40">·</span>
            <span>3D Elevation</span>
            <span aria-hidden="true" className="text-[#F4F1EE]/40">·</span>
            <span className="hidden sm:inline">Custom CAD Design</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-xs font-medium text-[#F4F1EE]/85">
              24-Hour WhatsApp &amp; Email Delivery
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isNight ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#463E38] dark:bg-[#1A1614] hover:bg-[#38302B] border border-[#F4F1EE]/25 text-xs font-bold text-[#F4F1EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isNight ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#E8C547]" />
                  <span>Day Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#E8C547]" />
                  <span>Night Mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Warm Alabaster Editorial Split Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Architectural Visual Showcase + WhatsApp Blueprint Preview */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div className="relative rounded-lg overflow-hidden shadow-lg border border-[#574D46]/20 dark:border-[#F4F1EE]/15 bg-[#574D46] group">
                <img
                  src={HERO_IMAGES.modernVilla}
                  alt="Modern two-story bungalow architectural elevation"
                  className="w-full h-64 sm:h-80 object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = HERO_IMAGES.fallbackVilla;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2E2824]/85 via-[#2E2824]/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F4F1EE] bg-[#574D46]/90 px-2.5 py-1 rounded-sm border border-[#F4F1EE]/20">
                    Modern Luxury Elevation
                  </span>
                  <span className="text-[#E8C547] font-bold">2D CAD + 3D Ready</span>
                </div>
              </div>

              {/* Overlapping Smartphone Blueprint Delivery Preview */}
              <div className="relative mt-5 mx-auto sm:mx-0 sm:mt-0 sm:absolute sm:-bottom-8 sm:-right-3 w-full max-w-[248px] sm:w-60 rounded-2xl bg-[#2E2824] p-2 shadow-2xl border-2 border-[#574D46] z-20">
                <div className="rounded-xl bg-[#1A1614] overflow-hidden text-[11px] border border-[#574D46]/50">
                  <div className="bg-[#075e54] text-white px-3 py-2 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-[10px]">
                      MM
                    </div>
                    <div>
                      <div className="font-bold text-[11px] leading-tight">MyMap Architect</div>
                      <div className="text-[9px] text-emerald-200">Architect for All</div>
                    </div>
                  </div>

                  <div className="p-2.5 space-y-2 bg-[#0b141a]/95">
                    <div className="bg-[#005c4b] text-white p-2 rounded-lg rounded-tr-none ml-5">
                      <p className="leading-tight text-[10px]">
                        Need a 3 BHK plan for my 30x40 ft East facing plot.
                      </p>
                    </div>
                    <div className="bg-[#202c33] text-slate-100 p-2 rounded-lg rounded-tl-none mr-4">
                      <p className="font-medium text-[#E8C547] text-[10px] mb-1">
                        Sample drawing ready!
                      </p>
                      <div className="rounded-sm overflow-hidden border border-slate-700 bg-white">
                        <img
                          src={HERO_IMAGES.blueprint2D}
                          alt="CAD plan preview"
                          className="w-full h-14 object-cover"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src = HERO_IMAGES.fallbackBlueprint;
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-1.5 bg-[#202c33] border-t border-slate-800">
                    <button
                      type="button"
                      onClick={onOpenRequirementModal}
                      className="w-full py-1.5 px-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md font-bold text-[10px] flex items-center justify-center gap-1 transition-colors cursor-pointer"
                    >
                      <span>Send on WhatsApp</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Headline, Tagline & Outlined/Solid Actions */}
          <div className="lg:col-span-6 space-y-5 lg:pl-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#736860] dark:text-[#E8C547]">
              <span>Architect for All</span>
              <span aria-hidden="true">·</span>
              <span>Starting at ₹499/-</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#2E2824] dark:text-[#F4F1EE] leading-tight tracking-tight text-balance">
              Get your complete house floor plan <span className="text-[#574D46] dark:text-[#E8C547] underline decoration-[#E8C547] decoration-2 underline-offset-4">online</span>, in just a few clicks.
            </h1>

            <p className="text-[#574D46] dark:text-[#F4F1EE]/80 text-sm sm:text-base leading-relaxed max-w-xl">
              Professional civil and architectural CAD drawings tailored to your exact plot dimensions (feet &amp; inches) and family requirements. Delivered to your WhatsApp and Email in 24 hours.
            </p>

            {/* Transparent Price Strip */}
            <div className="inline-flex flex-wrap items-center gap-3 bg-white dark:bg-[#26211D] border border-[#574D46]/20 dark:border-[#F4F1EE]/15 rounded-lg px-4 py-2.5 shadow-2xs">
              <span className="bg-[#E8C547] text-[#2E2824] px-2.5 py-1 rounded-sm font-heading font-black text-xs uppercase tracking-wide">
                House Floor Plan
              </span>
              <div className="flex items-baseline gap-2 font-mono tabular-nums">
                <span className="text-xs font-bold uppercase text-[#736860] dark:text-[#F4F1EE]/70">
                  Only
                </span>
                <span className="text-3xl sm:text-4xl font-extrabold text-[#574D46] dark:text-[#E8C547]">
                  ₹499/-
                </span>
                <span className="text-xs line-through text-[#736860] dark:text-[#F4F1EE]/50">
                  ₹1,499
                </span>
              </div>
            </div>

            {/* 4 Checkmark Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {[
                '2D Floor Plan (As per your requirements)',
                'Use for approval, construction or renovation',
                'High quality, professional CAD drawing',
                'Quick & easy 100% online delivery',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-[#2E2824] dark:text-[#F4F1EE]/90 font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Actions: Solid Espresso Primary + Crisp Outlined Editorial Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenRequirementModal}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#574D46] dark:bg-[#E8C547] hover:bg-[#463E38] dark:hover:bg-[#F0D15E] text-[#F4F1EE] dark:text-[#2E2824] font-heading font-bold text-sm sm:text-base rounded-md shadow-sm transition-colors cursor-pointer"
              >
                <span>Send Requirement (WhatsApp / Email)</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={onOpenSampleModal}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/80 dark:bg-transparent hover:bg-white dark:hover:bg-[#2B2521] text-[#574D46] dark:text-[#F4F1EE] border border-[#574D46]/45 dark:border-[#F4F1EE]/35 rounded-md font-semibold text-sm transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#574D46] dark:text-[#E8C547]" />
                <span>View Sample Drawing</span>
              </button>
            </div>

            {/* Direct Support Links */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#736860] dark:text-[#F4F1EE]/75 pt-1">
              <a
                href="https://wa.me/917706966000?text=Hi%20mymap.co.in%20Support!%20I%20have%20a%20query%20regarding%20house%20floor%20plans."
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#574D46] dark:text-[#E8C547] hover:underline"
              >
                Chat on WhatsApp
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="mailto:plans@mymap.co.in?subject=House%20Floor%20Plan%20Requirement%20-%20mymap.co.in"
                className="inline-flex items-center gap-1 font-semibold text-[#574D46] dark:text-[#F4F1EE] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>plans@mymap.co.in</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Reference 3-Column Asymmetric Editorial Feature Band: Taupe | White | Photo ("OUR SERVICE") */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#574D46]/15 dark:border-[#F4F1EE]/15 shadow-sm overflow-hidden rounded-lg">
          {/* Column 1: Warm Stone Taupe (#736860) Latest Highlights */}
          <div className="lg:col-span-4 bg-[#736860] dark:bg-[#2B2521] text-[#F4F1EE] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-white">
                Popular Plot Highlights
              </h2>
              <div className="mt-4 space-y-4">
                <button
                  type="button"
                  onClick={onOpenRequirementModal}
                  className="w-full text-left flex items-start gap-3 group cursor-pointer"
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-white group-hover:text-[#E8C547] transition-colors">
                      30x40 East Facing 3 BHK Plan
                    </div>
                    <p className="text-xs text-[#F4F1EE]/80 mt-0.5 line-clamp-2">
                      Complete Vastu layout with car porch, utility, and pooja room.
                    </p>
                  </div>
                  <img
                    src={HERO_IMAGES.blueprint2D}
                    alt="30x40 2D floor plan thumbnail"
                    className="w-16 h-12 object-cover rounded-sm border border-white/25 shrink-0"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = HERO_IMAGES.fallbackBlueprint;
                    }}
                  />
                </button>

                <div className="border-t border-white/15 pt-4">
                  <button
                    type="button"
                    onClick={onOpenRequirementModal}
                    className="w-full text-left flex items-start gap-3 group cursor-pointer"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold text-white group-hover:text-[#E8C547] transition-colors">
                        20x50 Linear Duplex Design
                      </div>
                      <p className="text-xs text-[#F4F1EE]/80 mt-0.5 line-clamp-2">
                        Lightwell courtyard ventilation for narrow urban plots.
                      </p>
                    </div>
                    <img
                      src={HERO_IMAGES.elevationDuplex}
                      alt="Duplex front elevation thumbnail"
                      className="w-16 h-12 object-cover rounded-sm border border-white/25 shrink-0"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = HERO_IMAGES.fallbackDuplex;
                      }}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Crisp White (#FFFFFF) "Architect for All" Editorial Promise */}
          <div className="lg:col-span-4 bg-white dark:bg-[#26211D] text-[#2E2824] dark:text-[#F4F1EE] p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-[#574D46] dark:text-[#F4F1EE]">
                Architect for All
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#574D46]/85 dark:text-[#F4F1EE]/80 leading-relaxed">
                Every family deserves a thoughtfully planned, Vastu-aligned home. Share your plot size in feet &amp; inches plus reference photos—our engineers deliver accurate CAD blueprints without steep agency retainers.
              </p>
            </div>
            <div>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center px-4 py-2 border border-[#574D46]/45 dark:border-[#F4F1EE]/35 text-xs font-bold text-[#574D46] dark:text-[#F4F1EE] hover:bg-[#574D46] hover:text-white dark:hover:bg-[#E8C547] dark:hover:text-[#2E2824] rounded-sm transition-colors"
              >
                Explore Packages (₹499)
              </a>
            </div>
          </div>

          {/* Column 3: Full-bleed Architectural 3D Cutaway with Crisp Centered "OUR SERVICE" Frame */}
          <a
            href="#viewer"
            className="lg:col-span-4 relative min-h-[220px] bg-[#463E38] overflow-hidden group block"
          >
            <img
              src={HERO_IMAGES.isometric3D}
              alt="3D isometric furnished house cutaway showcase"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.src = HERO_IMAGES.fallbackIsometric;
              }}
            />
            <div className="absolute inset-0 bg-[#2E2824]/35 group-hover:bg-[#2E2824]/25 transition-colors flex items-center justify-center p-4">
              <div className="border-2 border-white px-6 py-4 text-center bg-[#2E2824]/35 backdrop-blur-[2px]">
                <div className="text-sm sm:text-base font-extrabold tracking-widest uppercase text-white">
                  OUR SERVICE
                </div>
                <div className="text-[11px] font-semibold text-[#E8C547] mt-1">
                  2D CAD &amp; 3D Isometric
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
