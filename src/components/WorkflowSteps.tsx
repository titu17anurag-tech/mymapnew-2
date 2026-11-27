import React from 'react';
import {
  MessageSquare,
  Compass,
  Edit3,
  CheckCircle,
  Clock,
  Mail,
  ArrowRight,
  PlayCircle,
} from 'lucide-react';
import { HERO_IMAGES } from '../data/plansData';

interface WorkflowStepsProps {
  onOpenRequirementModal: () => void;
}

export const WorkflowSteps: React.FC<WorkflowStepsProps> = ({
  onOpenRequirementModal,
}) => {
  const steps = [
    {
      num: '01',
      icon: MessageSquare,
      title: 'Send Requirement',
      desc: 'Share plot dimensions (ft & in), facing & reference images on WhatsApp or Email.',
    },
    {
      num: '02',
      icon: Compass,
      title: 'Architect Drafts Plan',
      desc: 'Civil design engineers prepare your Vastu-compliant 2D blueprint in 24 hours.',
    },
    {
      num: '03',
      icon: Edit3,
      title: 'Modify as You Want',
      desc: 'Review room sizes, doors, or parking and request revisions until satisfied.',
    },
    {
      num: '04',
      icon: CheckCircle,
      title: 'Online Delivery',
      desc: 'Receive crisp PDF CAD drawings ready for site engineers and bank approval.',
    },
  ];

  return (
    <section className="bg-[#F4F1EE] dark:bg-[#1A1614] transition-colors duration-200">
      {/* Row 1: Reference Split Mustard Gold (#E8C547) Showcase + Espresso (#463E38) 4 White Circle Icons */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-t-lg border border-[#574D46]/15 dark:border-[#F4F1EE]/15 shadow-sm">
          {/* Left 40%: Warm Mustard Gold Feature Showcase */}
          <div className="lg:col-span-4 bg-[#E8C547] dark:bg-[#B8962A] text-[#2E2824] dark:text-[#1A1614] p-6 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#2E2824]/80 mb-1">
                Architect for All
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#2E2824] dark:text-[#1A1614]">
                How It Works in 4 Steps
              </h2>
              <div className="mt-4 relative rounded-md overflow-hidden border border-[#2E2824]/20 bg-[#2E2824] group">
                <img
                  src={HERO_IMAGES.isometric3D}
                  alt="3D architectural floor plan cutaway preview"
                  className="w-full h-36 object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = HERO_IMAGES.fallbackIsometric;
                  }}
                />
                <div className="absolute inset-0 bg-[#2E2824]/35 flex flex-col items-center justify-center text-white p-3 text-center">
                  <PlayCircle className="w-9 h-9 text-[#E8C547] mb-1" />
                  <span className="text-xs font-bold">
                    2D CAD + 3D Furnished Blueprints
                  </span>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenRequirementModal}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#2E2824]/50 hover:bg-[#2E2824] hover:text-[#F4F1EE] text-[#2E2824] dark:text-[#1A1614] dark:hover:text-[#F4F1EE] font-bold text-xs rounded-sm transition-colors cursor-pointer"
              >
                <span>Start Plan for ₹499/-</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right 60%: Deep Espresso (#463E38) with 4 Crisp White Circular Icon Steps */}
          <div className="lg:col-span-8 bg-[#463E38] dark:bg-[#221D1A] text-[#F4F1EE] p-6 sm:p-10 flex items-center">
            <div className="w-full grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
              {steps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="flex flex-col items-center group"
                  >
                    <div className="w-20 h-20 rounded-full bg-white text-[#574D46] shadow-md flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="text-[11px] font-mono tabular-nums font-bold text-[#E8C547] mb-1">
                      Step {step.num}
                    </div>
                    <h3 className="text-sm font-bold text-white leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[11px] text-[#F4F1EE]/75 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Row 2: Reference Split Warm Taupe (#736860) Desk Hours + Sky Steel Blue (#4B81A8) Architect Support */}
        <div className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-b-lg border-x border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15 shadow-sm mb-10 lg:mb-14">
          {/* Left 40%: Warm Stone Taupe Desk Hours & Pricing */}
          <div className="lg:col-span-4 bg-[#736860] dark:bg-[#2B2521] text-white p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-base font-extrabold tracking-tight text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E8C547]" />
                <span>Architect Support Desk</span>
              </h3>
              <div className="mt-3 space-y-1 text-xs text-white/85">
                <div>Mon – Sun: 9:00 AM – 10:00 PM</div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#E8C547]" />
                  <span>plans@mymap.co.in</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/15">
              <div className="text-[11px] uppercase tracking-wider text-white/75">
                Custom 2D Floor Plan
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold font-mono tabular-nums text-white mt-0.5">
                ONLY ₹499/-
              </div>
            </div>
          </div>

          {/* Right 60%: Sky Steel Blue Architect Team Banner */}
          <div className="lg:col-span-8 bg-[#4B81A8] dark:bg-[#284860] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#E8C547]">
                Architect for All
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug text-balance">
                India&apos;s Dedicated Civil &amp; Vastu Drafting Team Builds Your Home Blueprint
              </h3>
              <p className="text-xs sm:text-sm text-white/90">
                No endless office visits or high consultant retainers. Send your plot size on WhatsApp &amp; Email today.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenRequirementModal}
              className="px-5 py-2.5 border border-white/80 hover:bg-white hover:text-[#2E2824] text-white text-xs sm:text-sm font-bold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Send Requirement Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
