import React, { useState } from 'react';
import {
  Smartphone,
  X,
  Download,
  Share,
  PlusSquare,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export type AppPlatform = 'ios' | 'android';

interface FloatingWhatsAppProps {
  onClick: () => void;
  appModalPlatform?: AppPlatform | null;
  onChangeAppModalPlatform?: (platform: AppPlatform | null) => void;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  onClick,
  appModalPlatform: controlledPlatform,
  onChangeAppModalPlatform,
}) => {
  const [internalPlatform, setInternalPlatform] = useState<AppPlatform | null>(null);
  const [installHintActive, setInstallHintActive] = useState(false);
  const [copiedAppLink, setCopiedAppLink] = useState(false);

  const { isInstallable, isInstalled, install } = usePWAInstall();

  const appModalPlatform =
    controlledPlatform !== undefined ? controlledPlatform : internalPlatform;

  const setAppModalPlatform = (platform: AppPlatform | null) => {
    setInstallHintActive(false);
    if (onChangeAppModalPlatform) {
      onChangeAppModalPlatform(platform);
    } else {
      setInternalPlatform(platform);
    }
  };

  const appUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://mymap.co.in';

  const handleCopyAppUrl = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(appUrl);
      setCopiedAppLink(true);
      setTimeout(() => setCopiedAppLink(false), 2000);
    }
  };

  const handleInstallAndroid = async () => {
    if (isInstallable) {
      await install();
      return;
    }
    setInstallHintActive(true);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'MyMap.co.in — House Floor Plans App',
          text: 'Open in Chrome on Android and tap Install App:',
          url: appUrl,
        });
      } catch {
        // User cancelled share sheet; inline Chrome steps remain highlighted
      }
    }
  };

  const handleInstallIOS = async () => {
    setInstallHintActive(true);
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'MyMap.co.in — House Floor Plans App',
          text: 'Install MyMap on iPhone/iPad: tap Share then Add to Home Screen.',
          url: appUrl,
        });
      } catch {
        // User cancelled share sheet; inline Safari steps remain highlighted
      }
    }
  };

  return (
    <>
      {/* Right Bottom Corner Dock: iOS / Android App + WhatsApp Support */}
      <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-row sm:flex-col items-center sm:items-end gap-2 max-w-[calc(100vw-24px)]">
        {/* iOS & Android App Install Dock */}
        <div className="flex items-center gap-1 sm:gap-1.5 bg-[#574D46] dark:bg-[#332C27] text-[#F4F1EE] border border-[#F4F1EE]/20 rounded-full px-2.5 py-1.5 sm:px-3 sm:py-2 shadow-xl">
          <span className="hidden md:inline text-[11px] font-bold tracking-tight text-[#F4F1EE]/85 pr-1">
            {isInstalled ? 'App Ready:' : 'Install App:'}
          </span>

          <button
            type="button"
            onClick={() => setAppModalPlatform('ios')}
            aria-label="Install app on iOS iPhone or iPad"
            title="Install MyMap on iOS (iPhone & iPad)"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4F1EE]/15 hover:bg-[#F4F1EE] text-[#F4F1EE] hover:text-[#574D46] text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {/* Apple Icon */}
            <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
            </svg>
            <span>iOS</span>
          </button>

          <button
            type="button"
            onClick={() => setAppModalPlatform('android')}
            aria-label="Install app on Android phone"
            title="Install MyMap on Android"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400 hover:bg-amber-300 text-[#2E2824] text-[11px] font-black transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {/* Android Icon */}
            <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.523 15.341c-.551 0-.998-.447-.998-.998s.447-.998.998-.998.998.447.998.998-.447.998-.998.998m-11.046 0c-.551 0-.998-.447-.998-.998s.447-.998.998-.998.998.447.998.998-.447.998-.998.998m11.404-6.02l1.997-3.46a.416.416 0 00-.152-.567.416.416 0 00-.568.152l-2.022 3.503C15.656 8.273 13.896 7.89 12 7.89s-3.656.383-5.136 1.059L4.842 5.446a.417.417 0 00-.568-.152.416.416 0 00-.152.567l1.997 3.46C2.688 11.186.343 14.659 0 18.761h24c-.344-4.102-2.689-7.575-6.119-9.44" />
            </svg>
            <span>Android</span>
          </button>
        </div>

        {/* WhatsApp Customer Support Button */}
        <button
          type="button"
          onClick={onClick}
          aria-label="Customer Support on WhatsApp"
          title="WhatsApp Customer Support"
          className="group relative flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-full shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer shrink-0"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full animate-subtle-pulse group-hover:animate-none motion-reduce:animate-none"
          />
          <div className="w-5 h-5 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.976.533 1.942.825 3.149.825 3.182 0 5.767-2.587 5.767-5.766.001-3.182-2.585-5.767-5.767-5.767zm7.621 5.766c-.001 4.209-3.424 7.632-7.621 7.632-1.282 0-2.483-.319-3.534-.881l-4.507 1.182 1.206-4.398c-.658-1.109-1.034-2.399-1.033-3.766.001-4.209 3.424-7.632 7.621-7.632 4.21 0 7.622 3.423 7.622 7.632z" />
            </svg>
          </div>

          <div className="flex flex-col text-left">
            <span className="hidden sm:block text-[10px] text-emerald-100 font-medium leading-none">
              Customer Support
            </span>
            <span className="text-xs font-black uppercase tracking-tight leading-tight sm:mt-0.5 whitespace-nowrap">
              <span className="sm:hidden">WhatsApp</span>
              <span className="hidden sm:inline">Chat on WhatsApp</span>
            </span>
          </div>
        </button>
      </div>

      {/* iOS / Android Mobile App Install Modal */}
      {appModalPlatform && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-[#2C2622]/80 dark:bg-[#100D0C]/85 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-md bg-white dark:bg-[#26211D] text-[#574D46] dark:text-[#F4F1EE] rounded-2xl shadow-2xl border border-[#574D46]/20 dark:border-[#F4F1EE]/15 overflow-hidden max-h-[94dvh] flex flex-col">
            {/* Header */}
            <div className="bg-[#574D46] dark:bg-[#1E1A17] text-[#F4F1EE] px-5 py-4 flex items-center justify-between border-b border-[#F4F1EE]/15 shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#F4F1EE] text-[#574D46] flex items-center justify-center shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold leading-tight">
                    Install MyMap Phone App
                  </h3>
                  <p className="text-xs text-[#F4F1EE]/80 mt-0.5">
                    1-Tap App Access on iOS &amp; Android
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAppModalPlatform(null)}
                aria-label="Close app install dialog"
                className="w-9 h-9 rounded-lg bg-[#F4F1EE]/15 hover:bg-[#F4F1EE]/25 text-[#F4F1EE] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-4 flex-1 overflow-y-auto">
              {/* Platform Tabs */}
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F4F1EE] dark:bg-[#1A1614] border border-[#574D46]/15 dark:border-[#F4F1EE]/15">
                <button
                  type="button"
                  onClick={() => {
                    setAppModalPlatform('android');
                    setInstallHintActive(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    appModalPlatform === 'android'
                      ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] shadow-xs'
                      : 'text-[#574D46]/75 dark:text-slate-300'
                  }`}
                >
                  Android App
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAppModalPlatform('ios');
                    setInstallHintActive(false);
                  }}
                  className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    appModalPlatform === 'ios'
                      ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] shadow-xs'
                      : 'text-[#574D46]/75 dark:text-slate-300'
                  }`}
                >
                  iOS (iPhone / iPad)
                </button>
              </div>

              {isInstalled && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700/40 text-xs font-semibold text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>MyMap app is installed on this phone. Scan below to install on another phone.</span>
                </div>
              )}

              {/* Primary 1-Tap Install App Action for Selected Platform */}
              {appModalPlatform === 'android' ? (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => void handleInstallAndroid()}
                    className="w-full py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>
                      {isInstallable
                        ? 'Install App on Android Now'
                        : 'Install App on Phone (Android)'}
                    </span>
                  </button>

                  <div
                    className={`p-3.5 rounded-xl border space-y-2 text-xs transition-colors ${
                      installHintActive
                        ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-400 text-slate-800 dark:text-[#F4F1EE]'
                        : 'bg-slate-50 dark:bg-[#1A1614] border-slate-200 dark:border-[#F4F1EE]/15 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <div className="font-bold text-[#574D46] dark:text-[#F4F1EE]">
                      Android Install Steps (Chrome):
                    </div>
                    <ol className="list-decimal list-inside space-y-1">
                      <li>Open mymap.co.in on your Android Chrome browser (scan QR below if on PC).</li>
                      <li>Tap the top-right browser menu (⋮).</li>
                      <li>
                        Tap <strong>&ldquo;Install app&rdquo;</strong> or{' '}
                        <strong>&ldquo;Add to Home screen&rdquo;</strong>.
                      </li>
                    </ol>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={() => void handleInstallIOS()}
                    className="w-full py-3.5 px-4 bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 text-[#F4F1EE] dark:text-[#2E2824] text-xs sm:text-sm font-black rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Install App on Phone (iOS)</span>
                  </button>

                  <div
                    className={`p-3.5 rounded-xl border space-y-2 text-xs transition-colors ${
                      installHintActive
                        ? 'bg-amber-50 dark:bg-amber-950/35 border-amber-400 text-slate-800 dark:text-[#F4F1EE]'
                        : 'bg-slate-50 dark:bg-[#1A1614] border-slate-200 dark:border-[#F4F1EE]/15 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <div className="font-bold text-[#574D46] dark:text-[#F4F1EE]">
                      iOS Install Steps (iPhone &amp; iPad Safari):
                    </div>
                    <ol className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-[#574D46] dark:text-amber-300">1.</span>
                        <span>Open this page in Safari on your iPhone/iPad (or scan QR below).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-[#574D46] dark:text-amber-300">2.</span>
                        <span className="flex items-center gap-1 flex-wrap">
                          Tap the <Share className="w-3.5 h-3.5 inline text-[#574D46] dark:text-amber-300" />{' '}
                          <strong>Share</strong> button in Safari toolbar.
                        </span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="font-bold text-[#574D46] dark:text-amber-300">3.</span>
                        <span className="flex items-center gap-1 flex-wrap">
                          Tap <PlusSquare className="w-3.5 h-3.5 inline text-[#574D46] dark:text-amber-300" />{' '}
                          <strong>Add to Home Screen</strong> to install the app.
                        </span>
                      </li>
                    </ol>
                  </div>
                </div>
              )}

              {/* Scannable QR Code + Copy Direct Phone Link */}
              <div className="flex flex-col items-center text-center p-4 rounded-xl bg-[#F4F1EE] dark:bg-[#332C27] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 space-y-2.5">
                <div className="p-2.5 bg-white rounded-xl border border-[#574D46]/10 shadow-xs">
                  <QRCodeSVG
                    value={appUrl}
                    size={128}
                    bgColor="#FFFFFF"
                    fgColor="#574D46"
                    level="M"
                  />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#574D46] dark:text-[#F4F1EE]">
                    Scan QR with Phone Camera to Install
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                    Works offline after install · 2D/3D Floor Plans &amp; BOQ
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAppUrl}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-[#1A1614] border border-[#574D46]/20 dark:border-[#F4F1EE]/20 text-[11px] font-bold text-[#574D46] dark:text-[#F4F1EE] hover:bg-slate-50 dark:hover:bg-[#26211D] transition-colors cursor-pointer"
                >
                  {copiedAppLink ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedAppLink ? 'Link Copied' : 'Copy Phone App Link'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
