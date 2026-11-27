import React, { useState } from 'react';
import { PRICING_PACKAGES } from '../data/plansData';
import { Check, ArrowRight, ShieldCheck, Clock, Zap, Lock, Package, QrCode, Copy, Smartphone } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { PackageId, PaymentMode } from '../types';
import { useAuth } from '../context/AuthContext';

interface PricingPackagesProps {
  onSelectPackage: (packageName: string, packageId: PackageId, mode?: PaymentMode) => void;
  onOpenMyOrders: () => void;
}

export const PricingPackages: React.FC<PricingPackagesProps> = ({
  onSelectPackage,
  onOpenMyOrders,
}) => {
  const { user } = useAuth();
  const [qrPkgId, setQrPkgId] = useState<PackageId>('starter');
  const [copiedUpi, setCopiedUpi] = useState(false);

  const activeQrPkg =
    PRICING_PACKAGES.find((p) => p.id === qrPkgId) || PRICING_PACKAGES[0];
  const upiUri = `upi://pay?pa=7706966000@upi&pn=MyMap.co.in&am=${activeQrPkg.price}&cu=INR&tn=${encodeURIComponent(
    `${activeQrPkg.name} Floor Plan`,
  )}`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText('7706966000@upi');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-white dark:bg-[#221D1A] border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs font-bold uppercase tracking-wider text-[#574D46]/75 dark:text-amber-300 mb-2">
            Transparent Pricing · No Hidden Fees
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#574D46] dark:text-[#F4F1EE] tracking-tight text-balance">
            House Floor Plans Starting at Only ₹499/-
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            Choose the package that fits your stage of construction. Order on WhatsApp, Email, or pay prepaid online via UPI QR with your account login.
          </p>
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={onOpenMyOrders}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#574D46]/20 dark:border-[#F4F1EE]/20 bg-[#F4F1EE] dark:bg-[#332C27] hover:bg-[#E6E0D8] dark:hover:bg-[#3F3731] text-xs font-bold text-[#574D46] dark:text-[#F4F1EE] transition-colors cursor-pointer"
            >
              <Package className="w-4 h-4 text-[#574D46] dark:text-amber-300" />
              <span>{user ? `My Prepaid Orders (${user.displayName || 'Account'})` : 'Sign In / View My Prepaid Orders'}</span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                pkg.popular
                  ? 'bg-[#574D46] dark:bg-[#38302B] text-[#F4F1EE] shadow-2xl ring-2 ring-amber-400 lg:-translate-y-2'
                  : 'bg-[#F4F1EE]/70 dark:bg-[#2B2521] text-[#574D46] dark:text-[#F4F1EE] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 shadow-sm hover:shadow-lg'
              }`}
            >
              {/* Popular Flag */}
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-950 text-xs font-black uppercase px-4 py-1 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>Most Popular</span>
                </div>
              )}

              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200/40 dark:border-[#F4F1EE]/15 gap-2">
                  <h3 className="text-xl font-bold tracking-tight">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center gap-1 text-xs opacity-80 whitespace-nowrap shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{pkg.deliveryTime}</span>
                  </div>
                </div>

                <p className={`mt-3 text-xs sm:text-sm leading-relaxed ${pkg.popular ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}`}>
                  {pkg.tagline}
                </p>

                {/* Price Display */}
                <div className="my-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-extrabold font-heading tracking-tight font-mono tabular-nums">
                      ₹{pkg.price.toLocaleString()}
                    </span>
                    <span className={`text-sm ${pkg.popular ? 'text-slate-400' : 'text-slate-500 dark:text-slate-400'}`}>
                      /-
                    </span>
                    <span className="text-xs line-through text-slate-400 ml-2 font-mono tabular-nums">
                      ₹{pkg.originalPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 mt-1 tabular-nums">
                    Save ₹{(pkg.originalPrice - pkg.price).toLocaleString()} today
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 pt-2">
                  <div className={`text-xs font-bold uppercase tracking-wider ${pkg.popular ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
                    What&apos;s Included:
                  </div>
                  {pkg.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2.5 text-xs sm:text-sm">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${pkg.popular ? 'text-amber-400' : 'text-emerald-600 dark:text-emerald-400'}`} />
                      <span className={pkg.popular ? 'text-slate-200' : 'text-slate-700 dark:text-slate-200'}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-slate-200/40 dark:border-[#F4F1EE]/15 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.name, pkg.id, 'whatsapp')}
                  className={`w-full py-3.5 px-4 font-heading font-black text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                    pkg.popular
                      ? 'bg-[#F4F1EE] hover:bg-white text-[#574D46]'
                      : 'bg-[#574D46] dark:bg-[#F4F1EE] hover:bg-[#463E38] dark:hover:bg-white text-[#F4F1EE] dark:text-[#574D46]'
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg.name, pkg.id, 'prepaid')}
                  className={`w-full py-2.5 px-4 text-xs font-bold rounded-xl border transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                    pkg.popular
                      ? 'border-[#F4F1EE]/25 bg-[#463E38] hover:bg-[#38302B] text-[#F4F1EE]'
                      : 'border-[#574D46]/25 dark:border-[#F4F1EE]/20 bg-white dark:bg-[#332C27] hover:bg-[#F4F1EE] dark:hover:bg-[#3F3731] text-[#574D46] dark:text-[#F4F1EE]'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5 text-amber-500" />
                  <span>Pay Prepaid Online (QR / Login)</span>
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Instant UPI QR Payment Section */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#F4F1EE] dark:bg-[#2B2521] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#574D46] dark:text-amber-300">
              <QrCode className="w-4 h-4" />
              <span>Instant UPI Scan &amp; Pay QR Code</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#574D46] dark:text-[#F4F1EE] tracking-tight">
              Scan QR with GPay, PhonePe, Paytm or BHIM UPI
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Select your desired floor plan package to update the exact QR amount, scan from any UPI app, and confirm your prepaid order with your Google account login to track delivery.
            </p>

            {/* Package Amount Selector */}
            <div className="flex flex-wrap gap-2">
              {PRICING_PACKAGES.map((pkg) => {
                const active = pkg.id === qrPkgId;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => setQrPkgId(pkg.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] border-[#574D46] dark:border-amber-400 shadow-xs'
                        : 'bg-white dark:bg-[#332C27] text-[#574D46] dark:text-[#F4F1EE] border-[#574D46]/20 dark:border-[#F4F1EE]/20 hover:bg-white/80'
                    }`}
                  >
                    {pkg.name} · ₹{pkg.price.toLocaleString()}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#1A1614] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 text-xs flex items-center gap-2">
                <span className="text-slate-500 dark:text-slate-400">UPI ID:</span>
                <span className="font-mono font-bold text-[#574D46] dark:text-[#F4F1EE]">7706966000@upi</span>
                <button
                  type="button"
                  onClick={handleCopyUpi}
                  className="ml-1 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#F4F1EE] dark:bg-[#332C27] text-[#574D46] dark:text-[#F4F1EE] font-bold hover:opacity-80 cursor-pointer"
                >
                  {copiedUpi ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedUpi ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onSelectPackage(activeQrPkg.name, activeQrPkg.id, 'prepaid')}
                className="px-4 py-2.5 rounded-xl bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 text-[#F4F1EE] dark:text-[#2E2824] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Submit UTR &amp; Order Now</span>
              </button>
            </div>
          </div>

          {/* Scannable QR Box */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-5 rounded-2xl bg-white dark:bg-[#332C27] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 text-center space-y-3 shadow-xs">
            <div className="p-3 bg-white rounded-xl border border-[#574D46]/15 shadow-2xs">
              <QRCodeSVG
                value={upiUri}
                size={168}
                bgColor="#FFFFFF"
                fgColor="#574D46"
                level="M"
              />
            </div>
            <div>
              <div className="text-sm font-extrabold text-[#574D46] dark:text-[#F4F1EE] font-mono tabular-nums">
                Pay ₹{activeQrPkg.price.toLocaleString()}/- · {activeQrPkg.name}
              </div>
              <a
                href={upiUri}
                className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors sm:hidden"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Open UPI App on Mobile</span>
              </a>
              <p className="text-[11px] text-slate-500 dark:text-slate-300 mt-1">
                Verified Merchant: MyMap.co.in (7706966000@upi)
              </p>
            </div>
          </div>
        </div>

        {/* 100% Satisfaction Guarantee Bar */}
        <div className="mt-8 p-6 rounded-2xl bg-[#F4F1EE] dark:bg-[#2B2521] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-[#574D46] dark:text-amber-300 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-[#574D46] dark:text-[#F4F1EE]">100% Satisfaction &amp; Revision Promise</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                We make modifications to your layout until you and your family are completely confident in the design before site execution.
              </p>
            </div>
          </div>
          <div className="text-xs font-bold text-[#574D46] dark:text-amber-300 whitespace-nowrap">
            WhatsApp &amp; Email Support: 7 Days a Week
          </div>
        </div>

      </div>
    </section>
  );
};
