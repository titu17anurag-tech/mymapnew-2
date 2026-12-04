import React, { useEffect, useState } from 'react';
import {
  Home,
  Menu,
  X,
  Send,
  Mail,
  Package,
  Compass,
  Calculator,
  Layers,
  CreditCard,
  Users,
  HelpCircle,
  LogIn,
  LogOut,
  ArrowRight,
  Sun,
  Moon,
  Download,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { AppPlatform } from './FloatingWhatsApp';

interface NavbarProps {
  onOpenRequirementModal: () => void;
  onOpenMyOrders: () => void;
  onOpenAppInstall?: (platform: AppPlatform) => void;
}

const MENU_NAV_ITEMS = [
  { label: 'Floor Plans Catalog', href: '#plans', icon: Compass },
  { label: '3D & 2D Viewer', href: '#viewer', icon: Layers },
  { label: 'Cost & BOQ Estimator', href: '#calculator', icon: Calculator },
  { label: 'Pricing Packages', href: '#pricing', icon: CreditCard },
  { label: 'Vastu Guidelines', href: '#vastu', icon: Compass },
  { label: 'Associate Partner', href: '#partner', icon: Users },
  { label: 'FAQs & Support', href: '#faq', icon: HelpCircle },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenRequirementModal,
  onOpenMyOrders,
  onOpenAppInstall,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {
    user,
    authLoading,
    authError,
    canTryRedirectFallback,
    isInIframe,
    signInWithGoogle,
    signInWithGoogleRedirect,
    logout,
  } = useAuth();
  const { theme, setTheme } = useTheme();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  // Lock background page scroll cleanly while menu drawer is open so drawer scrolls smoothly to the bottom
  useEffect(() => {
    if (!isMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuOpen]);

  const handleInstallFromMenu = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) {
        setIsMenuOpen(false);
        return;
      }
    }
    setIsMenuOpen(false);
    onOpenAppInstall?.(isIOS ? 'ios' : 'android');
  };

  const quickEmailHref = `mailto:plans@mymap.co.in?subject=${encodeURIComponent(
    'Custom House Floor Plan Requirement - mymap.co.in',
  )}&body=${encodeURIComponent(
    'Hello mymap.co.in Architects,\n\nI would like to share my house floor plan requirements:\n- Plot Size (Width x Length): \n- Facing: \n- Bedrooms (BHK): \n- Preferred Style: \n- Contact Number: \n\nPlease share a sample drawing and next steps.',
  )}`;

  const quickWhatsAppHref = `https://wa.me/917706966000?text=${encodeURIComponent(
    'Hello mymap.co.in Architects! I would like to share my house floor plan requirements.',
  )}`;

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#221D1A]/95 backdrop-blur-md border-b border-slate-200 dark:border-[#F4F1EE]/15 shadow-xs transition-colors">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-6 px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#"
            className="flex items-center gap-2 sm:gap-2.5 text-slate-900 dark:text-[#F4F1EE] group whitespace-nowrap shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#574D46] dark:bg-[#F4F1EE] flex items-center justify-center text-[#F4F1EE] dark:text-[#574D46] shadow-xs group-hover:opacity-90 transition-opacity">
              <Home className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div className="flex items-baseline">
              <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-[#F4F1EE]">
                mymap<span className="text-[#574D46] dark:text-amber-300 font-black">.co.in</span>
              </span>
            </div>
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <a
              href="#plans"
              className="hover:text-[#574D46] dark:hover:text-[#F4F1EE] transition-colors whitespace-nowrap shrink-0"
            >
              Floor Plans
            </a>
            <a
              href="#viewer"
              className="hover:text-[#574D46] dark:hover:text-[#F4F1EE] transition-colors whitespace-nowrap shrink-0"
            >
              3D Viewer
            </a>
            <a
              href="#calculator"
              className="hover:text-[#574D46] dark:hover:text-[#F4F1EE] transition-colors whitespace-nowrap shrink-0"
            >
              Cost &amp; BOQ
            </a>
            <a
              href="#pricing"
              className="hover:text-[#574D46] dark:hover:text-[#F4F1EE] transition-colors whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
            <a
              href="#partner"
              className="text-[#574D46] dark:text-amber-300 hover:opacity-80 font-bold transition-opacity whitespace-nowrap shrink-0"
            >
              Partner
            </a>
          </nav>

          {/* Zone 3: Login / Previous Maps + Menu + Primary Action */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenMyOrders}
              aria-label={user ? 'View Previous Maps and Sent Requirements' : 'Client Login and Previous Maps'}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-bold text-[#574D46] dark:text-[#F4F1EE] bg-[#F4F1EE] dark:bg-[#332C27] hover:bg-[#E6E0D8] dark:hover:bg-[#3F3731] border border-[#574D46]/20 dark:border-[#F4F1EE]/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {user ? (
                <>
                  <UserCheck className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                  <span className="hidden sm:inline">My Maps</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span className="hidden sm:inline">Login</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-expanded={isMenuOpen}
              aria-label="Open menu tab"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-bold text-[#574D46] dark:text-[#F4F1EE] bg-[#F4F1EE] dark:bg-[#332C27] hover:bg-[#E6E0D8] dark:hover:bg-[#3F3731] border border-[#574D46]/20 dark:border-[#F4F1EE]/20 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
              <span>Menu</span>
            </button>

            <button
              type="button"
              onClick={onOpenRequirementModal}
              className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-[#F4F1EE] dark:text-[#2E2824] bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 active:scale-95 transition-all rounded-lg shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="sm:hidden">Send Plan</span>
              <span className="hidden sm:inline">Send Requirement</span>
            </button>
          </div>
        </div>
      </header>

      {/* Slide-Over Menu Tab Panel with Frozen Header & Smooth Scroll to Bottom */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#2E2824]/60 backdrop-blur-xs">
          <div
            className="fixed inset-0"
            aria-hidden="true"
            onClick={() => setIsMenuOpen(false)}
          />
          <aside className="relative z-10 w-full max-w-sm h-[100dvh] bg-[#F4F1EE] dark:bg-[#221D1A] text-[#574D46] dark:text-[#F4F1EE] shadow-2xl flex flex-col overflow-hidden border-l border-[#574D46]/15 dark:border-[#F4F1EE]/15">
            {/* Frozen Drawer Top Header */}
            <div className="shrink-0 bg-[#574D46] dark:bg-[#332C27] text-[#F4F1EE] px-5 py-4 flex items-center justify-between border-b border-[#F4F1EE]/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#F4F1EE] text-[#574D46] flex items-center justify-center">
                  <Home className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base font-extrabold tracking-tight leading-none">
                    mymap.co.in
                  </div>
                  <div className="text-[11px] text-[#E8C547] font-semibold mt-0.5">
                    Architect for All
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-[#F4F1EE] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body Area (Scrolls smoothly all the way to bottom) */}
            <div className="flex-1 overflow-y-auto overscroll-contain flex flex-col justify-between">
              <div>
                {/* Day / Night Mode Switcher */}
                <div className="px-5 py-3.5 border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15 flex items-center justify-between gap-3 bg-white/60 dark:bg-[#2B2521]">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#574D46]/75 dark:text-[#F4F1EE]/75">
                    Theme Mode
                  </span>
                  <div className="inline-flex p-1 rounded-xl bg-[#F4F1EE] dark:bg-[#1A1614] border border-[#574D46]/15 dark:border-[#F4F1EE]/15">
                    <button
                      type="button"
                      onClick={() => setTheme('day')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        theme === 'day'
                          ? 'bg-[#574D46] text-[#F4F1EE] shadow-xs'
                          : 'text-[#574D46]/70 dark:text-slate-300'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" />
                      <span>Day</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme('night')}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        theme === 'night'
                          ? 'bg-amber-400 text-[#2E2824] shadow-xs'
                          : 'text-[#574D46]/70 dark:text-slate-300'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" />
                      <span>Night</span>
                    </button>
                  </div>
                </div>

                {/* Client Login & Previous Maps / Sent Requirements Quick Box */}
                <div className="px-5 py-4 border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15 bg-white/40 dark:bg-[#26211D] space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#574D46]/70 dark:text-[#F4F1EE]/70">
                    Client Account &amp; Saved Plans
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onOpenMyOrders();
                    }}
                    className="w-full py-2.5 px-3.5 bg-white dark:bg-[#332C27] hover:bg-slate-50 dark:hover:bg-[#3F3731] border border-[#574D46]/20 dark:border-[#F4F1EE]/20 text-[#574D46] dark:text-[#F4F1EE] text-xs font-bold rounded-xl flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Package className="w-4 h-4 text-amber-600 dark:text-amber-300" />
                      <span>Previous Maps &amp; Sent Requirements</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  {user ? (
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#574D46] dark:text-[#F4F1EE] truncate">
                          {user.displayName || 'Verified Customer'}
                        </div>
                        <div className="text-[11px] text-[#574D46]/75 dark:text-slate-300 truncate">
                          {user.email}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => void logout()}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F4F1EE] dark:bg-[#1A1614] border border-[#574D46]/20 dark:border-[#F4F1EE]/20 text-[11px] font-bold text-[#574D46] dark:text-[#F4F1EE] hover:bg-white shrink-0 cursor-pointer"
                      >
                        <LogOut className="w-3 h-3" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {authError && (
                        <div className="p-2.5 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-700/40 text-[11px] text-red-700 dark:text-red-300 space-y-2">
                          <p className="leading-snug">{authError}</p>
                          {canTryRedirectFallback && (
                            <div className="flex flex-wrap gap-2">
                              <button
                                type="button"
                                disabled={authLoading}
                                onClick={() => void signInWithGoogleRedirect()}
                                className="px-2.5 py-1 rounded bg-[#574D46] text-white font-semibold hover:opacity-90 cursor-pointer"
                              >
                                Use Redirect Sign-In
                              </button>
                              {isInIframe && (
                                <a
                                  href={typeof window !== 'undefined' ? window.location.href : '#'}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-2.5 py-1 rounded border border-[#574D46]/30 text-[#574D46] dark:text-[#F4F1EE] font-semibold hover:bg-white/60"
                                >
                                  Open in New Tab
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      <button
                        type="button"
                        disabled={authLoading}
                        onClick={() => void signInWithGoogle()}
                        className="w-full py-2.5 px-3.5 bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 text-[#F4F1EE] dark:text-[#2E2824] text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        <LogIn className="w-3.5 h-3.5" />
                        <span>{authLoading ? 'Signing in...' : 'Sign In with Google'}</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Direct Send Requirement Actions */}
                <div className="p-5 space-y-2.5 border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#574D46]/70 dark:text-[#F4F1EE]/70">
                    Send Your Requirement
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onOpenRequirementModal();
                    }}
                    className="w-full py-3 px-4 bg-[#574D46] hover:bg-[#463E38] text-[#F4F1EE] text-xs font-bold rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-sm"
                  >
                    <span>Open Requirement Form (4 Easy Steps)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={quickWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={quickEmailHref}
                      className="py-2.5 px-3 bg-white dark:bg-[#332C27] hover:bg-slate-50 dark:hover:bg-[#3F3731] text-[#574D46] dark:text-[#F4F1EE] border border-[#574D46]/25 dark:border-[#F4F1EE]/20 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Email Us</span>
                    </a>
                  </div>
                </div>

                {/* Navigation Tabs List */}
                <nav className="p-4 space-y-1">
                  <div className="px-2 pb-1 text-xs font-bold uppercase tracking-wider text-[#574D46]/70 dark:text-[#F4F1EE]/70">
                    Sections
                  </div>
                  {MENU_NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-[#574D46] dark:text-[#F4F1EE] hover:bg-white dark:hover:bg-[#332C27] transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#574D46]/80 dark:text-amber-300 shrink-0" />
                        <span>{item.label}</span>
                      </a>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom Install App Area */}
              {!isInstalled && (
                <div className="p-5 bg-white/75 dark:bg-[#2B2521] border-t border-[#574D46]/15 dark:border-[#F4F1EE]/15">
                  <button
                    type="button"
                    onClick={() => void handleInstallFromMenu()}
                    className="w-full py-2.5 px-3.5 bg-amber-400 hover:bg-amber-300 text-[#2E2824] text-xs font-black rounded-xl flex items-center justify-between transition-colors cursor-pointer shadow-xs"
                  >
                    <span className="flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      <span>Install Phone App (iOS / Android)</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </>
  );
};
