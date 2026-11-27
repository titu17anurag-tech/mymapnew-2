import React, { useState } from 'react';
import { Layers, Eye, Compass, Maximize2, Check, ArrowRight, Sparkles } from 'lucide-react';
import { SAMPLE_PLANS, HERO_IMAGES } from '../data/plansData';

interface InteractiveViewerProps {
  onSelectPlanForRequirement: (planTitle: string) => void;
}

export const InteractiveViewer: React.FC<InteractiveViewerProps> = ({
  onSelectPlanForRequirement,
}) => {
  const currentPlan = SAMPLE_PLANS[0]; // 30x40 3 BHK Duplex
  const [activeTab, setActiveTab] = useState<'3d' | '2d' | 'elevation'>('3d');
  const [selectedRoomIndex, setSelectedRoomIndex] = useState<number>(0);
  const [showVastuInfo, setShowVastuInfo] = useState<boolean>(true);

  const selectedRoom = currentPlan.rooms[selectedRoomIndex];

  return (
    <section id="viewer" className="py-16 lg:py-24 bg-white dark:bg-[#221D1A] border-y border-[#574D46]/15 dark:border-[#F4F1EE]/15 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="text-xs font-bold uppercase tracking-wider text-[#574D46] dark:text-amber-300 mb-2">
            Interactive Architectural Inspection
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#574D46] dark:text-[#F4F1EE] tracking-tight text-balance">
            Explore 2D Technical Blueprints & 3D Cutaways
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            See exactly how your custom floor plan is delivered. Switch perspectives to inspect millimeter CAD dimensions, furnished room layouts, and Vastu directional orientations.
          </p>
        </div>

        {/* View Switcher Tabs (Segmented control - mobile friendly) */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex flex-wrap sm:inline-flex justify-center max-w-full gap-1 p-1 bg-[#F4F1EE] dark:bg-[#1A1614] rounded-xl border border-[#574D46]/15 dark:border-[#F4F1EE]/15 shadow-inner">
            <button
              onClick={() => setActiveTab('3d')}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === '3d'
                  ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] shadow-xs'
                  : 'text-[#574D46]/75 dark:text-slate-300 hover:text-[#574D46] dark:hover:text-[#F4F1EE]'
              }`}
            >
              <Eye className="w-4 h-4 text-amber-400" />
              <span>3D Isometric Cutaway</span>
            </button>

            <button
              onClick={() => setActiveTab('2d')}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === '2d'
                  ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] shadow-xs'
                  : 'text-[#574D46]/75 dark:text-slate-300 hover:text-[#574D46] dark:hover:text-[#F4F1EE]'
              }`}
            >
              <Layers className="w-4 h-4 text-sky-400" />
              <span>2D Technical CAD Blueprint</span>
            </button>

            <button
              onClick={() => setActiveTab('elevation')}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'elevation'
                  ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] shadow-xs'
                  : 'text-[#574D46]/75 dark:text-slate-300 hover:text-[#574D46] dark:hover:text-[#F4F1EE]'
              }`}
            >
              <Maximize2 className="w-4 h-4 text-emerald-400" />
              <span>3D Front Elevation</span>
            </button>
          </div>
        </div>

        {/* Main Display Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left/Center Visual Canvas */}
          <div className="lg:col-span-8 bg-[#463E38] rounded-2xl p-2 sm:p-4 border border-[#574D46] shadow-xl overflow-hidden relative">
            <div className="relative rounded-xl overflow-hidden bg-[#2E2824] aspect-4/3 sm:aspect-16/10 flex items-center justify-center">
              
              {/* Active Image */}
              {activeTab === '3d' && (
                <img
                  src={currentPlan.image3D}
                  alt="3D Isometric Cutaway Plan"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (e.currentTarget.dataset.fb) return;
                    e.currentTarget.dataset.fb = '1';
                    e.currentTarget.src = HERO_IMAGES.isometric3D;
                  }}
                />
              )}

              {activeTab === '2d' && (
                <img
                  src={currentPlan.image2D}
                  alt="2D Technical CAD Floor Plan Blueprint"
                  className="w-full h-full object-contain bg-white"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (e.currentTarget.dataset.fb) return;
                    e.currentTarget.dataset.fb = '1';
                    e.currentTarget.src = HERO_IMAGES.blueprint2D;
                  }}
                />
              )}

              {activeTab === 'elevation' && (
                <img
                  src={currentPlan.imageElevation}
                  alt="3D Modern House Elevation"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    if (e.currentTarget.dataset.fb) return;
                    e.currentTarget.dataset.fb = '1';
                    e.currentTarget.src = HERO_IMAGES.elevationDuplex;
                  }}
                />
              )}

              {/* Badges on the canvas */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <span className="bg-[#574D46]/90 backdrop-blur-md text-[#F4F1EE] text-xs font-bold px-3 py-1 rounded-md border border-[#F4F1EE]/20">
                  {currentPlan.plotSize} ({currentPlan.totalArea})
                </span>
                <span className="bg-amber-400 text-[#2E2824] text-xs font-black px-2.5 py-1 rounded-md">
                  {currentPlan.facing} Facing
                </span>
              </div>

              {/* Vastu Compass indicator */}
              <div className="absolute bottom-4 left-4 bg-[#2E2824]/85 backdrop-blur-md border border-[#F4F1EE]/20 rounded-xl p-2.5 flex items-center gap-3 text-xs text-[#F4F1EE]">
                <Compass className="w-5 h-5 text-amber-400 animate-spin-slow" />
                <div>
                  <div className="font-bold text-[11px] text-amber-300">Vastu Verified</div>
                  <div className="text-[10px] text-[#F4F1EE]/80">Main Entry: East / Ishanya</div>
                </div>
              </div>
            </div>

            {/* Quick Room Selector Chips */}
            <div className="mt-4 pt-3 border-t border-[#F4F1EE]/15 flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-xs text-[#F4F1EE]/75 font-semibold uppercase tracking-wider shrink-0 mr-1">
                Inspect Room:
              </span>
              {currentPlan.rooms.map((room, idx) => (
                <button
                  key={room.name}
                  onClick={() => setSelectedRoomIndex(idx)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedRoomIndex === idx
                      ? 'bg-amber-400 text-[#2E2824] font-bold shadow-xs'
                      : 'bg-[#574D46] text-[#F4F1EE]/85 hover:bg-[#373E7E] hover:text-[#F4F1EE]'
                  }`}
                >
                  {room.name}
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Active Room Technical Breakdown & Action */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Room Detail Card */}
            <div className="bg-[#F4F1EE]/75 dark:bg-[#2B2521] rounded-2xl p-6 border border-[#574D46]/15 dark:border-[#F4F1EE]/15 shadow-xs">
              <div className="flex items-center justify-between pb-3 border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15">
                <span className="text-xs font-bold text-[#574D46] dark:text-amber-300 uppercase tracking-wider">
                  Room Specification
                </span>
                <span className="text-xs font-mono font-bold text-[#574D46] dark:text-[#F4F1EE] bg-white dark:bg-[#1A1614] px-2 py-0.5 rounded border border-[#574D46]/15 dark:border-[#F4F1EE]/15">
                  {selectedRoom.dimensions}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-extrabold text-[#574D46] dark:text-[#F4F1EE]">
                {selectedRoom.name}
              </h3>

              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedRoom.details}
              </p>

              {/* Vastu Shastra Alignment */}
              <div className="mt-4 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25">
                <div className="flex items-center gap-2 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Vastu Shastra Position</span>
                </div>
                <p className="mt-1 text-xs text-amber-950 dark:text-amber-100 font-medium">
                  {selectedRoom.vastuDirection}
                </p>
              </div>

              {/* Key Features included in Drawing */}
              <div className="mt-4 space-y-2">
                <div className="text-xs font-bold text-[#574D46] dark:text-[#F4F1EE] uppercase tracking-wider">
                  Included in ₹499 Package:
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Exact internal wall & plaster dimensions</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Door swing, window placement & cross-ventilation</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>Optimal furniture & appliance ergonomic layout</span>
                </div>
              </div>
            </div>

            {/* Quick Action Box */}
            <div className="p-5 rounded-2xl bg-[#574D46] dark:bg-[#332C27] text-[#F4F1EE] border border-[#463E38] dark:border-[#F4F1EE]/15 shadow-md">
              <div className="text-xs font-semibold text-[#F4F1EE]/75">
                Need a layout like this for your plot?
              </div>
              <div className="mt-1 text-base font-extrabold text-[#F4F1EE]">
                Get Your Customized Plan at ₹499/-
              </div>
              <p className="mt-1 text-xs text-[#F4F1EE]/85">
                Provide your plot size (e.g. 30x40, 20x50, 40x60) and get instant draft blueprints.
              </p>

              <button
                onClick={() => onSelectPlanForRequirement(currentPlan.title)}
                className="mt-4 w-full py-3 px-4 bg-[#F4F1EE] hover:bg-[#E6E0D8] text-[#574D46] font-heading font-black text-xs sm:text-sm rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span>Customize for My Plot</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
