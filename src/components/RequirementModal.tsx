import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Send,
  Copy,
  Check,
  Compass,
  ShieldCheck,
  Upload,
  Trash2,
  Image as ImageIcon,
  Lock,
  LogIn,
  LogOut,
  CreditCard,
  Smartphone,
  Landmark,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  ChevronDown,
  ChevronUp,
  Package,
  Mail,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  HouseStyle,
  PackageId,
  PaymentMethod,
  PaymentMode,
  PlanOrderRecord,
  ReferenceImageCategory,
  ReferenceImageItem,
  UserRequirement,
} from '../types';
import { PRICING_PACKAGES } from '../data/plansData';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

interface RequirementModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPlan?: string;
  initialPackageId?: PackageId;
  initialPaymentMode?: PaymentMode;
  initialOrderData?: PlanOrderRecord | null;
  onOpenMyOrders?: () => void;
}

const IMAGE_DELIVERABLE_OPTIONS = [
  {
    id: '2D Dimensioned Floor Plan',
    title: '2D Dimensioned Floor Plan',
    desc: 'Room sizes, doors, windows & wall layout',
  },
  {
    id: '3D Isometric Cutaway',
    title: '3D Isometric Cutaway',
    desc: 'Furnished top-down 3D interior view',
  },
  {
    id: '3D Front Elevation Render',
    title: '3D Front Elevation Render',
    desc: 'Realistic exterior look & facade design',
  },
  {
    id: 'Vastu Energy Grid Image',
    title: 'Vastu Energy Grid Image',
    desc: 'Directional zone & room placement map',
  },
  {
    id: 'Furniture & Lighting Layout',
    title: 'Furniture & Lighting Layout',
    desc: 'Bed, sofa, kitchen & switchboard guide',
  },
  {
    id: 'Structural Column Grid',
    title: 'Structural Column Grid',
    desc: 'Engineer-ready column & beam markings',
  },
];

const QUICK_PLOT_PRESETS = [
  { label: '20 × 40 ft', width: 20, length: 40 },
  { label: '25 × 40 ft', width: 25, length: 40 },
  { label: '30 × 40 ft', width: 30, length: 40 },
  { label: '30 × 50 ft', width: 30, length: 50 },
  { label: '40 × 60 ft', width: 40, length: 60 },
];

const FACING_HINTS: Record<'East' | 'North' | 'West' | 'South', string> = {
  East: 'Morning Sun',
  North: 'Kubera Side',
  West: 'Evening Light',
  South: 'Custom Vastu',
};

const STEPS = [
  { id: 1, label: 'Plot & Home' },
  { id: 2, label: 'Image Options' },
  { id: 3, label: 'Package & Info' },
  { id: 4, label: 'Pay / Send' },
] as const;

export const RequirementModal: React.FC<RequirementModalProps> = ({
  isOpen,
  onClose,
  initialPlan,
  initialPackageId,
  initialPaymentMode,
  initialOrderData,
  onOpenMyOrders,
}) => {
  const {
    user,
    authLoading,
    authError,
    canTryRedirectFallback,
    isInIframe,
    clearAuthError,
    signInWithGoogle,
    signInWithGoogleRedirect,
    logout,
  } = useAuth();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [form, setForm] = useState<UserRequirement>({
    plotLength: 40,
    plotLengthInches: 0,
    plotWidth: 30,
    plotWidthInches: 0,
    unit: 'ft',
    facing: 'East',
    bhk: '3 BHK',
    floors: 'G+1 (Duplex)',
    vastuPriority: true,
    parkingNeeded: true,
    poojaRoomNeeded: true,
    additionalNotes: initialPlan ? `Reference: ${initialPlan}` : '',
    clientName: '',
    clientCity: '',
    clientPhone: '',
    clientEmail: '',
    style: 'All Styles',
    selectedPackageId: initialPackageId || 'starter',
    imageDeliverables: ['2D Dimensioned Floor Plan', 'Vastu Energy Grid Image'],
  });

  const [referenceImages, setReferenceImages] = useState<ReferenceImageItem[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [paymentMode, setPaymentMode] = useState<PaymentMode>(initialPaymentMode || 'whatsapp');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking'>('UPI');
  const [paymentRef, setPaymentRef] = useState('');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [submittingPrepaid, setSubmittingPrepaid] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [whatsappSent, setWhatsappSent] = useState(false);
  const [savedRequirementId, setSavedRequirementId] = useState<string | null>(null);
  const [savingRequirement, setSavingRequirement] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [showMessagePreview, setShowMessagePreview] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const previewUrlsRef = useRef<string[]>([]);

  // Sync props when modal opens
  useEffect(() => {
    if (isOpen) {
      setConfirmedOrderId(null);
      setWhatsappSent(false);
      setSavedRequirementId(null);
      setCheckoutError(null);
      clearAuthError();

      if (initialOrderData) {
        setForm((prev) => ({
          ...prev,
          plotWidth: initialOrderData.plotWidthFt,
          plotWidthInches: initialOrderData.plotWidthIn,
          plotLength: initialOrderData.plotLengthFt,
          plotLengthInches: initialOrderData.plotLengthIn,
          unit: 'ft',
          facing: initialOrderData.facing,
          bhk: (initialOrderData.bhk as UserRequirement['bhk']) || prev.bhk,
          floors: (initialOrderData.floors as UserRequirement['floors']) || prev.floors,
          style: initialOrderData.style || 'All Styles',
          vastuPriority: initialOrderData.vastuPriority,
          parkingNeeded: initialOrderData.parkingNeeded,
          poojaRoomNeeded: initialOrderData.poojaRoomNeeded,
          selectedPackageId: initialOrderData.packageId,
          imageDeliverables:
            initialOrderData.imageDeliverables.length > 0
              ? initialOrderData.imageDeliverables
              : prev.imageDeliverables,
          clientName: initialOrderData.clientName || prev.clientName,
          clientCity: initialOrderData.clientCity || prev.clientCity,
          clientPhone: initialOrderData.clientPhone || prev.clientPhone,
          clientEmail: initialOrderData.userEmail || prev.clientEmail,
          additionalNotes: initialOrderData.notes || '',
        }));
        setPaymentMode(initialOrderData.paymentMode || 'whatsapp');
        setStep(1);
        return;
      }

      if (initialPackageId) {
        setForm((prev) => ({
          ...prev,
          selectedPackageId: initialPackageId,
          additionalNotes: initialPlan ? `Reference: ${initialPlan}` : prev.additionalNotes,
        }));
      } else if (initialPlan) {
        setForm((prev) => ({
          ...prev,
          additionalNotes: `Reference: ${initialPlan}`,
        }));
      }

      if (initialPaymentMode) {
        setPaymentMode(initialPaymentMode);
        setStep(initialPaymentMode === 'prepaid' ? 4 : 1);
      } else {
        setStep(1);
      }
    }
  }, [isOpen, initialPlan, initialPackageId, initialPaymentMode, initialOrderData]);

  // Pre-fill client name and email from authenticated user
  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        clientName: prev.clientName || user.displayName || '',
        clientEmail: prev.clientEmail || user.email || '',
      }));
    }
  }, [user]);

  // Revoke object URLs on unmount
  useEffect(() => {
    return () => {
      previewUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  if (!isOpen) return null;

  const safeWidthFt = Math.min(500, Math.max(5, Number(form.plotWidth) || 0));
  const safeWidthIn = Math.min(11, Math.max(0, Math.floor(Number(form.plotWidthInches) || 0)));
  const safeLengthFt = Math.min(500, Math.max(5, Number(form.plotLength) || 0));
  const safeLengthIn = Math.min(11, Math.max(0, Math.floor(Number(form.plotLengthInches) || 0)));

  const totalPlotArea = (safeLengthFt + safeLengthIn / 12) * (safeWidthFt + safeWidthIn / 12);

  const selectedPackage =
    PRICING_PACKAGES.find((p) => p.id === form.selectedPackageId) || PRICING_PACKAGES[0];

  const handleToggleDeliverable = (id: string) => {
    setForm((prev) => {
      const exists = prev.imageDeliverables.includes(id);
      if (exists && prev.imageDeliverables.length === 1) {
        return prev; // Keep at least 1 deliverable selected
      }
      const next = exists
        ? prev.imageDeliverables.filter((item) => item !== id)
        : [...prev.imageDeliverables, id].slice(0, 6);
      return { ...prev, imageDeliverables: next };
    });
  };

  const handleImageUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadError(null);

    const remainingSlots = 4 - referenceImages.length;
    if (remainingSlots <= 0) {
      setUploadError('You can attach up to 4 reference images.');
      return;
    }

    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    const added: ReferenceImageItem[] = [];

    Array.from(files)
      .slice(0, remainingSlots)
      .forEach((file) => {
        if (!validTypes.includes(file.type)) {
          setUploadError('Please upload JPG, PNG, or WEBP images only.');
          return;
        }
        if (file.size > 5 * 1024 * 1024) {
          setUploadError('Each image must be smaller than 5 MB.');
          return;
        }

        const previewUrl = URL.createObjectURL(file);
        previewUrlsRef.current.push(previewUrl);
        const sizeKB = Math.max(1, Math.round(file.size / 1024));
        const sizeLabel = sizeKB >= 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;

        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          fileName: file.name,
          category: 'Plot Sketch',
          note: '',
          sizeLabel,
          previewUrl,
        });
      });

    if (added.length > 0) {
      setReferenceImages((prev) => [...prev, ...added]);
    }
  };

  const handleRemoveImage = (id: string) => {
    setReferenceImages((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  };

  const updateReferenceImage = (
    id: string,
    patch: Partial<Pick<ReferenceImageItem, 'category' | 'note'>>,
  ) => {
    setReferenceImages((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    );
  };

  const referenceImageSummaries = referenceImages.map((img) =>
    `${img.category} | ${img.fileName}${img.note.trim() ? ` | ${img.note.trim()}` : ''}`.slice(
      0,
      200,
    ),
  );

  const generatedWhatsAppMessage = `Hello mymap.co.in Architects!
I would like to order: ${selectedPackage.name} (Rs.${selectedPackage.price}/-)
Plot Size: ${safeWidthFt}ft ${safeWidthIn}in x ${safeLengthFt}ft ${safeLengthIn}in (${totalPlotArea.toFixed(2)} sq.ft)
Facing: ${form.facing} Facing
Configuration: ${form.bhk} | ${form.floors} | Style: ${form.style}
Features: ${form.parkingNeeded ? 'Car Parking, ' : ''}${form.poojaRoomNeeded ? 'Pooja Room, ' : ''}${form.vastuPriority ? 'Vastu Compliant' : 'Standard'}
Image Outputs Needed: ${form.imageDeliverables.join(', ')}
${referenceImageSummaries.length > 0 ? `Attached Reference Images (${referenceImageSummaries.length}): ${referenceImageSummaries.join('; ')}\n` : ''}${form.additionalNotes.trim() ? `Notes: ${form.additionalNotes.trim()}\n` : ''}${form.clientName.trim() ? `Name: ${form.clientName.trim()} (${form.clientCity.trim() || 'India'})\n` : ''}${form.clientPhone.trim() ? `Phone: +91 ${form.clientPhone.trim()}\n` : ''}${form.clientEmail.trim() ? `Email: ${form.clientEmail.trim()}\n` : ''}${confirmedOrderId ? `Prepaid Order ID: ${confirmedOrderId} (${paymentMethod} Ref: ${paymentRef})\n` : ''}Please share a sample drawing and start my plan!`;

  const emailSubject = confirmedOrderId
    ? `Prepaid Order ${confirmedOrderId} - ${selectedPackage.name} (${safeWidthFt}x${safeLengthFt} ft)`
    : `Custom House Floor Plan Requirement - ${safeWidthFt}x${safeLengthFt} ft ${form.bhk}`;

  const mailtoUrl = `mailto:plans@mymap.co.in?${
    form.clientEmail.trim() ? `cc=${encodeURIComponent(form.clientEmail.trim())}&` : ''
  }subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(generatedWhatsAppMessage)}`;

  const saveClientRequirementRecord = async (channel: 'WhatsApp' | 'Email') => {
    if (!user || !user.email || savingRequirement || savedRequirementId) return;
    setSavingRequirement(true);
    const reqId = `REQ-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const reqPath = `orders/${reqId}`;
    const cleanName = (form.clientName.trim() || user.displayName || 'Customer').slice(0, 120);
    const cleanPhone = form.clientPhone.replace(/\D/g, '').slice(0, 20);
    const payload = {
      orderId: reqId,
      userId: user.uid,
      userEmail: user.email.slice(0, 254),
      clientName: cleanName,
      clientPhone: cleanPhone,
      clientCity: form.clientCity.trim().slice(0, 120),
      packageId: selectedPackage.id,
      packageName: selectedPackage.name.slice(0, 120),
      amountInr: selectedPackage.price,
      paymentMode: 'whatsapp' as const,
      paymentMethod: channel as PaymentMethod,
      paymentReference: `${channel.toUpperCase()}-${Date.now().toString().slice(-6)}`,
      paymentStatus: 'requirement_sent' as const,
      plotWidthFt: safeWidthFt,
      plotWidthIn: safeWidthIn,
      plotLengthFt: safeLengthFt,
      plotLengthIn: safeLengthIn,
      totalAreaSqFt: Number(totalPlotArea.toFixed(2)),
      facing: form.facing,
      bhk: form.bhk,
      floors: form.floors,
      style: form.style,
      vastuPriority: form.vastuPriority,
      parkingNeeded: form.parkingNeeded,
      poojaRoomNeeded: form.poojaRoomNeeded,
      imageDeliverables: form.imageDeliverables.slice(0, 6).map((d) => d.slice(0, 80)),
      referenceImageSummaries: referenceImageSummaries.slice(0, 4),
      notes: form.additionalNotes.trim().slice(0, 1000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'orders', reqId), payload);
      setSavedRequirementId(reqId);
    } catch (err) {
      console.error('Failed to save sent requirement to account history:', err);
      if (err instanceof Error && err.message.includes('Missing or insufficient permissions')) {
        handleFirestoreError(err, OperationType.CREATE, reqPath);
      }
    } finally {
      setSavingRequirement(false);
    }
  };

  const handleSendWhatsApp = () => {
    void saveClientRequirementRecord('WhatsApp');
    const encodedText = encodeURIComponent(generatedWhatsAppMessage);
    const whatsappUrl = `https://wa.me/917706966000?text=${encodedText}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setWhatsappSent(true);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedWhatsAppMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyUpi = () => {
    navigator.clipboard.writeText('7706966000@upi');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleGenerateReferenceCode = () => {
    const code = `PRE-${Date.now().toString().slice(-6)}-${Math.random()
      .toString(36)
      .slice(2, 5)
      .toUpperCase()}`;
    setPaymentRef(code);
    setCheckoutError(null);
  };

  const handlePlacePrepaidOrder = async () => {
    setCheckoutError(null);

    if (!user || !user.email) {
      setCheckoutError('Please sign in with your login credentials to continue with Prepaid Payment.');
      return;
    }

    const cleanName = form.clientName.trim() || user.displayName || '';
    if (!cleanName) {
      setCheckoutError('Please enter your full name.');
      return;
    }

    const cleanPhone = form.clientPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setCheckoutError('Please enter a valid 10-digit mobile / WhatsApp number.');
      return;
    }

    const cleanRef = paymentRef.trim();
    if (cleanRef.length < 4) {
      setCheckoutError(
        'Please enter your UPI/Payment transaction reference (or click Auto-fill Reference).',
      );
      return;
    }

    setSubmittingPrepaid(true);
    const orderId = `MM-${Date.now()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const orderPath = `orders/${orderId}`;

    const payload = {
      orderId,
      userId: user.uid,
      userEmail: user.email.slice(0, 254),
      clientName: cleanName.slice(0, 120),
      clientPhone: cleanPhone.slice(0, 20),
      clientCity: form.clientCity.trim().slice(0, 120),
      packageId: selectedPackage.id,
      packageName: selectedPackage.name.slice(0, 120),
      amountInr: selectedPackage.price,
      paymentMode: 'prepaid' as const,
      paymentMethod: paymentMethod as PaymentMethod,
      paymentReference: cleanRef.slice(0, 120),
      paymentStatus: 'prepaid_submitted' as const,
      plotWidthFt: safeWidthFt,
      plotWidthIn: safeWidthIn,
      plotLengthFt: safeLengthFt,
      plotLengthIn: safeLengthIn,
      totalAreaSqFt: Number(totalPlotArea.toFixed(2)),
      facing: form.facing,
      bhk: form.bhk,
      floors: form.floors,
      style: form.style,
      vastuPriority: form.vastuPriority,
      parkingNeeded: form.parkingNeeded,
      poojaRoomNeeded: form.poojaRoomNeeded,
      imageDeliverables: form.imageDeliverables.slice(0, 6).map((d) => d.slice(0, 80)),
      referenceImageSummaries,
      notes: form.additionalNotes.trim().slice(0, 1000),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    try {
      await setDoc(doc(db, 'orders', orderId), payload);
      setConfirmedOrderId(orderId);
    } catch (error) {
      setSubmittingPrepaid(false);
      handleFirestoreError(error, OperationType.CREATE, orderPath);
    } finally {
      setSubmittingPrepaid(false);
    }
  };

  const upiUri = `upi://pay?pa=7706966000@upi&pn=MyMap.co.in&am=${selectedPackage.price}&cu=INR&tn=${encodeURIComponent(
    `${selectedPackage.name} Floor Plan`,
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#2C2622]/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#26211D] text-[#574D46] dark:text-[#F4F1EE] rounded-2xl shadow-2xl border border-[#574D46]/20 dark:border-[#F4F1EE]/15 overflow-hidden my-2 sm:my-4 max-h-[94dvh] flex flex-col">
        {/* Header */}
        <div className="bg-[#574D46] dark:bg-[#332C27] text-[#F4F1EE] px-4 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-3 border-b border-[#574D46] dark:border-[#F4F1EE]/15 shrink-0">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-[#F4F1EE] truncate">
              Design Your Custom House Plan
            </h3>
            <p className="text-xs text-[#F4F1EE]/80 mt-0.5 truncate">
              {selectedPackage.name} · ₹{selectedPackage.price.toLocaleString()} · {selectedPackage.deliveryTime}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {onOpenMyOrders && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenMyOrders();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F1EE]/15 hover:bg-[#F4F1EE]/25 text-xs font-semibold text-[#F4F1EE] transition-colors cursor-pointer"
              >
                <Package className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">My Orders</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="w-9 h-9 rounded-lg bg-[#F4F1EE]/15 hover:bg-[#F4F1EE]/25 text-[#F4F1EE] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Simple Clickable 4-Step Progress Bar */}
        <div className="bg-[#F4F1EE] dark:bg-[#1E1A17] border-b border-[#574D46]/15 dark:border-[#F4F1EE]/15 px-3 sm:px-6 py-2.5 shrink-0">
          <div className="grid grid-cols-4 gap-1.5">
            {STEPS.map((s) => {
              const active = step === s.id;
              const completed = step > s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (!confirmedOrderId) setStep(s.id);
                  }}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] shadow-xs'
                      : completed
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-700/40'
                        : 'text-[#574D46]/70 dark:text-slate-300 hover:bg-white dark:hover:bg-[#332C27]'
                  }`}
                >
                  <span className="font-mono tabular-nums">{s.id}.</span>
                  <span className="hidden sm:inline truncate">{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-5 dark:[&_label]:text-slate-200 dark:[&_input]:bg-[#1A1614] dark:[&_input]:text-[#F4F1EE] dark:[&_input]:border-[#F4F1EE]/20 dark:[&_select]:bg-[#1A1614] dark:[&_select]:text-[#F4F1EE] dark:[&_select]:border-[#F4F1EE]/20 dark:[&_textarea]:bg-[#1A1614] dark:[&_textarea]:text-[#F4F1EE] dark:[&_textarea]:border-[#F4F1EE]/20">
          {/* STEP 1: Plot & House Basics */}
          {step === 1 && (
            <div className="space-y-5">
              {/* Quick Tap Plot Presets */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Quick Plot Size Presets
                  </label>
                  <span className="text-xs font-mono tabular-nums font-bold text-amber-700 dark:text-amber-300">
                    {totalPlotArea.toFixed(2)} sq.ft
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {QUICK_PLOT_PRESETS.map((preset) => {
                    const isSelected =
                      form.plotWidth === preset.width &&
                      form.plotLength === preset.length &&
                      form.plotWidthInches === 0 &&
                      form.plotLengthInches === 0;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() =>
                          setForm({
                            ...form,
                            plotWidth: preset.width,
                            plotWidthInches: 0,
                            plotLength: preset.length,
                            plotLengthInches: 0,
                          })
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-amber-400 text-slate-950 border-amber-500 font-bold'
                            : 'bg-white dark:bg-[#332C27] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#F4F1EE]/15 hover:bg-slate-50 dark:hover:bg-[#3F3731]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Exact Feet + Inches Inputs */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Exact Dimensions (Feet &amp; Inches)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">Width (ft)</span>
                    <input
                      type="number"
                      min={5}
                      max={500}
                      value={form.plotWidth}
                      onChange={(e) => setForm({ ...form, plotWidth: Number(e.target.value) })}
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">Width (in)</span>
                    <input
                      type="number"
                      min={0}
                      max={11}
                      value={form.plotWidthInches}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          plotWidthInches: Math.min(11, Math.max(0, Number(e.target.value))),
                        })
                      }
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">Length (ft)</span>
                    <input
                      type="number"
                      min={5}
                      max={500}
                      value={form.plotLength}
                      onChange={(e) => setForm({ ...form, plotLength: Number(e.target.value) })}
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 mb-1 block">Length (in)</span>
                    <input
                      type="number"
                      min={0}
                      max={11}
                      value={form.plotLengthInches}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          plotLengthInches: Math.min(11, Math.max(0, Number(e.target.value))),
                        })
                      }
                      className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>
              </div>

              {/* Road Facing */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Main Road Facing
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['East', 'North', 'West', 'South'] as const).map((direction) => {
                    const selected = form.facing === direction;
                    return (
                      <button
                        key={direction}
                        type="button"
                        onClick={() => setForm({ ...form, facing: direction })}
                        className={`p-2.5 rounded-xl text-left border transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] border-[#574D46] dark:border-amber-400'
                            : 'bg-white dark:bg-[#332C27] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#F4F1EE]/15 hover:bg-[#F4F1EE]/60 dark:hover:bg-[#3F3731]'
                        }`}
                      >
                        <div className={`text-xs font-bold ${selected ? 'text-amber-300 dark:text-[#2E2824]' : 'text-[#574D46] dark:text-[#F4F1EE]'}`}>
                          {direction} Facing
                        </div>
                        <div className={`text-[11px] mt-0.5 ${selected ? 'text-[#F4F1EE]/80 dark:text-[#2E2824]/80' : 'text-slate-500 dark:text-slate-400'}`}>
                          {FACING_HINTS[direction]}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* BHK, Floors, Style */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Bedrooms
                  </label>
                  <select
                    value={form.bhk}
                    onChange={(e) =>
                      setForm({ ...form, bhk: e.target.value as UserRequirement['bhk'] })
                    }
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="1 BHK">1 BHK (Compact)</option>
                    <option value="2 BHK">2 BHK (Standard)</option>
                    <option value="3 BHK">3 BHK (Family)</option>
                    <option value="4 BHK">4 BHK (Spacious)</option>
                    <option value="Duplex / Villa">Duplex / Villa</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Floors
                  </label>
                  <select
                    value={form.floors}
                    onChange={(e) =>
                      setForm({ ...form, floors: e.target.value as UserRequirement['floors'] })
                    }
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="Ground Floor">Ground Floor</option>
                    <option value="G+1 (Duplex)">G+1 (Duplex)</option>
                    <option value="G+2">G+2 (3 Storey)</option>
                    <option value="G+3">G+3 (4 Storey)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Home Style
                  </label>
                  <select
                    value={form.style}
                    onChange={(e) => setForm({ ...form, style: e.target.value as HouseStyle })}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm font-medium text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  >
                    <option value="All Styles">All Styles</option>
                    <option value="Villa">Villa</option>
                    <option value="Modern">Modern</option>
                    <option value="Kerala Heritage">Kerala Heritage</option>
                    <option value="Minimalist">Minimalist</option>
                  </select>
                </div>
              </div>

              {/* Priority Must-Haves */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Must-Have Elements
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-[#F4F1EE]/15 bg-slate-50 dark:bg-[#332C27] cursor-pointer hover:bg-slate-100 dark:hover:bg-[#3F3731] transition-colors">
                    <input
                      type="checkbox"
                      checked={form.vastuPriority}
                      onChange={(e) => setForm({ ...form, vastuPriority: e.target.checked })}
                      className="rounded text-amber-500 focus:ring-amber-400"
                    />
                    <span className="text-xs font-semibold text-slate-800 dark:text-[#F4F1EE]">100% Vastu</span>
                  </label>

                  <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-[#F4F1EE]/15 bg-slate-50 dark:bg-[#332C27] cursor-pointer hover:bg-slate-100 dark:hover:bg-[#3F3731] transition-colors">
                    <input
                      type="checkbox"
                      checked={form.parkingNeeded}
                      onChange={(e) => setForm({ ...form, parkingNeeded: e.target.checked })}
                      className="rounded text-amber-500 focus:ring-amber-400"
                    />
                    <span className="text-xs font-semibold text-slate-800 dark:text-[#F4F1EE]">Car / Bike Porch</span>
                  </label>

                  <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200 dark:border-[#F4F1EE]/15 bg-slate-50 dark:bg-[#332C27] cursor-pointer hover:bg-slate-100 dark:hover:bg-[#3F3731] transition-colors">
                    <input
                      type="checkbox"
                      checked={form.poojaRoomNeeded}
                      onChange={(e) => setForm({ ...form, poojaRoomNeeded: e.target.checked })}
                      className="rounded text-amber-500 focus:ring-amber-400"
                    />
                    <span className="text-xs font-semibold text-slate-800 dark:text-[#F4F1EE]">Pooja Mandir</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Image Requirements & Reference Upload */}
          {step === 2 && (
            <div className="space-y-5">
              {/* Image Deliverables */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    What Drawing Images Do You Need?
                  </label>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {form.imageDeliverables.length} selected
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {IMAGE_DELIVERABLE_OPTIONS.map((opt) => {
                    const checked = form.imageDeliverables.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleToggleDeliverable(opt.id)}
                        className={`p-3 rounded-xl border text-left transition-colors flex items-start gap-2.5 cursor-pointer ${
                          checked
                            ? 'bg-amber-50 dark:bg-amber-400/15 border-amber-400 text-slate-900 dark:text-[#F4F1EE]'
                            : 'bg-white dark:bg-[#332C27] border-slate-200 dark:border-[#F4F1EE]/15 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#3F3731]'
                        }`}
                      >
                        <div
                          className={`w-4 h-4 mt-0.5 rounded flex items-center justify-center shrink-0 border ${
                            checked
                              ? 'bg-amber-500 border-amber-500 text-white'
                              : 'border-slate-300 dark:border-[#F4F1EE]/25 bg-white dark:bg-[#1A1614]'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-slate-900 dark:text-[#F4F1EE]">{opt.title}</div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-300 mt-0.5">{opt.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Upload Reference Images */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Upload Plot Sketch / Inspiration Images (Optional)
                  </label>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    {referenceImages.length} / 4
                  </span>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    handleImageUpload(e.target.files);
                    e.target.value = '';
                  }}
                />

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={referenceImages.length >= 4}
                  className="w-full p-5 rounded-xl border-2 border-dashed border-slate-300 dark:border-[#F4F1EE]/20 hover:border-amber-400 bg-slate-50 dark:bg-[#332C27]/70 hover:bg-amber-50/40 dark:hover:bg-[#332C27] transition-colors flex flex-col items-center justify-center text-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#1A1614] border border-slate-200 dark:border-[#F4F1EE]/15 text-amber-600 dark:text-amber-300 flex items-center justify-center shadow-xs">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-800 dark:text-[#F4F1EE]">
                      Tap to upload rough sketch, site photo, or elevation look
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-300 mt-0.5">
                      JPG, PNG or WEBP · Up to 4 images (max 5 MB each)
                    </div>
                  </div>
                </button>

                {uploadError && (
                  <p className="mt-2 text-xs text-red-600 dark:text-red-300 font-medium">{uploadError}</p>
                )}

                {referenceImages.length > 0 && (
                  <div className="mt-3 space-y-2.5">
                    {referenceImages.map((img) => (
                      <div
                        key={img.id}
                        className="p-3 rounded-xl border border-slate-200 dark:border-[#F4F1EE]/15 bg-white dark:bg-[#332C27] flex items-start gap-3"
                      >
                        <img
                          src={img.previewUrl}
                          alt={img.fileName}
                          referrerPolicy="no-referrer"
                          className="w-16 h-16 rounded-lg object-cover border border-slate-200 dark:border-[#F4F1EE]/15 shrink-0"
                        />
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-800 dark:text-[#F4F1EE] truncate">
                              {img.fileName}
                            </span>
                            <span className="text-[11px] text-slate-400 font-mono tabular-nums shrink-0">
                              {img.sizeLabel}
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <select
                              value={img.category}
                              onChange={(e) =>
                                updateReferenceImage(img.id, {
                                  category: e.target.value as ReferenceImageCategory,
                                })
                              }
                              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-800 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            >
                              <option value="Plot Sketch">Plot Sketch</option>
                              <option value="Site Photo">Site Photo</option>
                              <option value="Elevation Inspiration">Elevation Inspiration</option>
                              <option value="Survey Map">Survey Map</option>
                            </select>
                            <input
                              type="text"
                              value={img.note}
                              maxLength={80}
                              onChange={(e) =>
                                updateReferenceImage(img.id, { note: e.target.value })
                              }
                              placeholder="Short note (e.g. East road side)"
                              className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(img.id)}
                          aria-label={`Remove ${img.fileName}`}
                          className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Additional Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Special Requirements or Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  maxLength={1000}
                  value={form.additionalNotes}
                  onChange={(e) => setForm({ ...form, additionalNotes: e.target.value })}
                  placeholder="e.g. Need open kitchen, outside staircase for rental floor, or extra balcony"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>
          )}

          {/* STEP 3: Choose Package & Contact Info */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Select Your Plan Package
                </label>
                <div className="space-y-2.5">
                  {PRICING_PACKAGES.map((pkg) => {
                    const selected = form.selectedPackageId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setForm({ ...form, selectedPackageId: pkg.id })}
                        className={`w-full p-3.5 rounded-xl border text-left transition-colors flex items-center justify-between gap-4 cursor-pointer ${
                          selected
                            ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] border-[#574D46] dark:border-amber-400 shadow-sm'
                            : 'bg-white dark:bg-[#332C27] text-[#574D46] dark:text-[#F4F1EE] border-slate-200 dark:border-[#F4F1EE]/15 hover:bg-[#F4F1EE]/60 dark:hover:bg-[#3F3731]'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold truncate">{pkg.name}</span>
                            {pkg.popular && (
                              <span className={`text-[11px] font-semibold ${selected ? 'text-amber-300 dark:text-[#2E2824]' : 'text-amber-600 dark:text-amber-300'}`}>
                                · Most Popular
                              </span>
                            )}
                          </div>
                          <div
                            className={`text-xs mt-0.5 ${
                              selected ? 'text-[#F4F1EE]/80 dark:text-[#2E2824]/80' : 'text-slate-500 dark:text-slate-300'
                            }`}
                          >
                            Delivery: {pkg.deliveryTime} · {pkg.tagline}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div
                            className={`text-base font-extrabold font-mono tabular-nums ${
                              selected ? 'text-amber-400 dark:text-[#2E2824]' : 'text-slate-900 dark:text-[#F4F1EE]'
                            }`}
                          >
                            ₹{pkg.price.toLocaleString()}
                          </div>
                          <div className={`text-[11px] line-through font-mono tabular-nums ${selected ? 'text-slate-300 dark:text-[#2E2824]/60' : 'text-slate-400'}`}>
                            ₹{pkg.originalPrice.toLocaleString()}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={form.clientName}
                    onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                    placeholder="e.g. Ramesh Patel"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    WhatsApp / Mobile Number
                  </label>
                  <div className="relative">
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 absolute left-3 top-3">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={form.clientPhone}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          clientPhone: e.target.value.replace(/\D/g, '').slice(0, 10),
                        })
                      }
                      placeholder="10-digit mobile number"
                      className="w-full pl-11 pr-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address (Optional, for copy)
                  </label>
                  <input
                    type="email"
                    maxLength={120}
                    value={form.clientEmail}
                    onChange={(e) => setForm({ ...form, clientEmail: e.target.value })}
                    placeholder="e.g. ramesh@gmail.com"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#574D46]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    City / Town / State (Optional)
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={form.clientCity}
                    onChange={(e) => setForm({ ...form, clientCity: e.target.value })}
                    placeholder="e.g. Lucknow, Uttar Pradesh"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#574D46]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Confirm & Choose WhatsApp vs Prepaid (Login Required) */}
          {step === 4 && (
            <div className="space-y-5">
              {/* Compact Summary Strip */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#332C27] border border-slate-200 dark:border-[#F4F1EE]/15 text-xs text-slate-700 dark:text-slate-200 space-y-1">
                <div className="flex items-center justify-between font-bold text-slate-900 dark:text-[#F4F1EE]">
                  <span>{selectedPackage.name}</span>
                  <span className="font-mono tabular-nums text-sm">
                    ₹{selectedPackage.price.toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-600 dark:text-slate-300">
                  <span className="font-mono tabular-nums">
                    {safeWidthFt}ft {safeWidthIn}in × {safeLengthFt}ft {safeLengthIn}in
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{form.facing} Facing</span>
                  <span aria-hidden="true">·</span>
                  <span>{form.bhk}</span>
                  <span aria-hidden="true">·</span>
                  <span>{form.style}</span>
                  <span aria-hidden="true">·</span>
                  <span>{form.imageDeliverables.length} image outputs</span>
                  {referenceImages.length > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-amber-700 dark:text-amber-300 font-semibold">
                        {referenceImages.length} ref image(s)
                      </span>
                    </>
                  )}
                </div>
              </div>

              {confirmedOrderId ? (
                /* Prepaid Order Success View */
                <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-700/40 text-center space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-bold text-slate-900 dark:text-[#F4F1EE]">
                      Prepaid Order Submitted
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Your order is saved to your account for priority drafting.
                    </p>
                  </div>
                  <div className="bg-white dark:bg-[#1A1614] rounded-xl border border-emerald-200 dark:border-emerald-700/40 p-3 text-xs font-mono tabular-nums text-slate-800 dark:text-slate-200 space-y-1">
                    <div>
                      <strong>Order ID:</strong> {confirmedOrderId}
                    </div>
                    <div>
                      <strong>Amount:</strong> ₹{selectedPackage.price.toLocaleString()} ({paymentMethod})
                    </div>
                    <div>
                      <strong>Reference:</strong> {paymentRef}
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1 flex-wrap">
                    <button
                      type="button"
                      onClick={handleSendWhatsApp}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send on WhatsApp</span>
                    </button>
                    <a
                      href={mailtoUrl}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#F4F1EE] dark:bg-[#332C27] hover:bg-[#E6E0D8] dark:hover:bg-[#3F3731] text-[#574D46] dark:text-[#F4F1EE] border border-[#574D46]/25 dark:border-[#F4F1EE]/20 text-xs font-bold rounded-xl transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send on Email</span>
                    </a>
                    {onOpenMyOrders && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenMyOrders();
                        }}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#574D46] hover:bg-[#463E38] text-[#F4F1EE] text-xs font-bold rounded-xl transition-colors cursor-pointer"
                      >
                        <Package className="w-4 h-4 text-amber-300" />
                        <span>View My Orders</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  {/* Mode Switch Tabs */}
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#F4F1EE] dark:bg-[#1A1614] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 rounded-xl">
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentMode('whatsapp');
                        setCheckoutError(null);
                      }}
                      className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                        paymentMode === 'whatsapp'
                          ? 'bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] shadow-xs'
                          : 'text-[#574D46]/75 dark:text-[#F4F1EE]/75 hover:text-[#574D46] dark:hover:text-[#F4F1EE]'
                      }`}
                    >
                      Send via WhatsApp / Email
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPaymentMode('prepaid');
                        setCheckoutError(null);
                      }}
                      className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                        paymentMode === 'prepaid'
                          ? 'bg-[#574D46] dark:bg-amber-400 text-amber-300 dark:text-[#2E2824] shadow-xs'
                          : 'text-[#574D46]/75 dark:text-[#F4F1EE]/75 hover:text-[#574D46] dark:hover:text-[#F4F1EE]'
                      }`}
                    >
                      <Lock className="w-3.5 h-3.5" />
                      <span>Prepaid Online (Login)</span>
                    </button>
                  </div>

                  {paymentMode === 'whatsapp' ? (
                    <div className="space-y-4">
                      {referenceImages.length > 0 && (
                        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-700/40 flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200">
                          <ImageIcon className="w-4 h-4 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" />
                          <span>
                            Your {referenceImages.length} reference image name(s) &amp; notes are listed in the message. After WhatsApp or Email opens, you can also attach those photos directly.
                          </span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={handleSendWhatsApp}
                          className="py-3.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          <span>Send on WhatsApp</span>
                        </button>
                        <a
                          href={mailtoUrl}
                          onClick={() => void saveClientRequirementRecord('Email')}
                          className="py-3.5 px-4 bg-[#574D46] dark:bg-[#332C27] hover:bg-[#463E38] dark:hover:bg-[#3F3731] text-[#F4F1EE] border border-transparent dark:border-[#F4F1EE]/20 font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors"
                        >
                          <Mail className="w-4 h-4 text-amber-300" />
                          <span>Send on Email</span>
                        </a>
                      </div>

                      {/* Account Save Status / Optional Login for Saving Sent Requirements */}
                      {user ? (
                        <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-700/40 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-emerald-900 dark:text-emerald-200 font-medium">
                            {savedRequirementId
                              ? `Saved to Previous Maps & Requirements (${savedRequirementId})`
                              : 'Sending on WhatsApp or Email automatically saves to your Previous Maps history.'}
                          </span>
                          {!savedRequirementId ? (
                            <button
                              type="button"
                              disabled={savingRequirement}
                              onClick={() => void saveClientRequirementRecord('WhatsApp')}
                              className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors disabled:opacity-60 cursor-pointer"
                            >
                              {savingRequirement ? 'Saving...' : 'Save to Account'}
                            </button>
                          ) : (
                            onOpenMyOrders && (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onOpenMyOrders();
                                }}
                                className="px-3 py-1.5 rounded-lg bg-[#574D46] text-[#F4F1EE] font-bold hover:opacity-90 cursor-pointer"
                              >
                                View History
                              </button>
                            )
                          )}
                        </div>
                      ) : (
                        <div className="p-3 rounded-xl bg-[#F4F1EE] dark:bg-[#332C27] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="text-slate-600 dark:text-slate-300">
                            Want to save this requirement &amp; view previous maps later?
                          </span>
                          <button
                            type="button"
                            disabled={authLoading}
                            onClick={() => void signInWithGoogle()}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] font-bold hover:opacity-90 disabled:opacity-60 cursor-pointer"
                          >
                            <LogIn className="w-3.5 h-3.5" />
                            <span>{authLoading ? 'Signing in...' : 'Sign In'}</span>
                          </button>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-500 dark:text-slate-300 truncate">
                          Email recipient: <strong className="text-[#574D46] dark:text-[#F4F1EE]">plans@mymap.co.in</strong>
                        </span>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="px-3.5 py-2 bg-[#F4F1EE] dark:bg-[#332C27] hover:bg-[#E6E0D8] dark:hover:bg-[#3F3731] text-[#574D46] dark:text-[#F4F1EE] border border-[#574D46]/15 dark:border-[#F4F1EE]/20 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors shrink-0 cursor-pointer"
                        >
                          {copied ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copied ? 'Copied' : 'Copy Text'}</span>
                        </button>
                      </div>

                      {whatsappSent && (
                        <p className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold text-center">
                          WhatsApp opened! Our architect responds within a few minutes.
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={() => setShowMessagePreview((v) => !v)}
                        className="w-full flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-300 hover:text-[#574D46] dark:hover:text-amber-300 py-1 cursor-pointer"
                      >
                        <Compass className="w-3.5 h-3.5" />
                        <span>{showMessagePreview ? 'Hide message text' : 'Preview message text'}</span>
                        {showMessagePreview ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>

                      {showMessagePreview && (
                        <pre className="p-3.5 rounded-xl bg-[#3E3631] dark:bg-[#1A1614] border border-transparent dark:border-[#F4F1EE]/15 text-[#F4F1EE] text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-40 overflow-y-auto">
                          {generatedWhatsAppMessage}
                        </pre>
                      )}
                    </div>
                  ) : (
                    /* PREPAID PAYMENT OPTION — REQUIRES LOGIN CREDENTIALS */
                    <div className="space-y-4">
                      {!user ? (
                        <div className="p-5 rounded-2xl bg-[#F4F1EE] dark:bg-[#332C27] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 text-center space-y-3.5">
                          <div className="w-11 h-11 rounded-xl bg-[#574D46] dark:bg-amber-400 text-amber-300 dark:text-[#2E2824] flex items-center justify-center mx-auto">
                            <Lock className="w-5 h-5" />
                          </div>
                          <div className="space-y-1 max-w-sm mx-auto">
                            <h4 className="text-sm font-bold text-[#574D46] dark:text-[#F4F1EE]">
                              Login Credentials Required for Prepaid Payment
                            </h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              Sign in with your Google account to unlock prepaid checkout, save your image requirements, and track delivery status.
                            </p>
                          </div>
                          {authError && (
                            <div className="text-xs text-red-600 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-700/40 rounded-lg px-3 py-2.5 space-y-2">
                              <p>{authError}</p>
                              {canTryRedirectFallback && (
                                <div className="flex flex-wrap items-center justify-center gap-2 pt-0.5">
                                  <button
                                    type="button"
                                    disabled={authLoading}
                                    onClick={() => void signInWithGoogleRedirect()}
                                    className="px-3 py-1.5 rounded-md bg-[#574D46] dark:bg-amber-400 text-[#F4F1EE] dark:text-[#2E2824] font-bold hover:opacity-90 cursor-pointer"
                                  >
                                    Try Redirect Sign-In
                                  </button>
                                  {isInIframe && (
                                    <a
                                      href={typeof window !== 'undefined' ? window.location.href : '#'}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="px-3 py-1.5 rounded-md border border-[#574D46]/30 dark:border-[#F4F1EE]/30 text-[#574D46] dark:text-[#F4F1EE] font-semibold hover:bg-white/70"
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
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 text-[#F4F1EE] dark:text-[#2E2824] text-xs sm:text-sm font-bold rounded-xl shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
                          >
                            {authLoading ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <LogIn className="w-4 h-4 text-amber-300 dark:text-[#2E2824]" />
                            )}
                            <span>Sign in with Google to Pay ₹{selectedPackage.price.toLocaleString()}</span>
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {/* Authenticated Account Banner */}
                          <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-700/40">
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-emerald-900 dark:text-emerald-200 truncate">
                                Signed in: {user.displayName || 'Verified User'}
                              </div>
                              <div className="text-[11px] text-emerald-700 dark:text-emerald-300 truncate">
                                {user.email}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => void logout()}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white dark:bg-[#1A1614] border border-emerald-200 dark:border-emerald-700/40 rounded-lg text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#332C27] shrink-0 cursor-pointer"
                            >
                              <LogOut className="w-3 h-3" />
                              <span>Sign Out</span>
                            </button>
                          </div>

                          {/* Payment Method Selection */}
                          <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                              Choose Prepaid Payment Method
                            </label>
                            <div className="grid grid-cols-3 gap-2">
                              {(
                                [
                                  { id: 'UPI', label: 'UPI / QR', icon: Smartphone },
                                  { id: 'Card', label: 'Debit / Credit', icon: CreditCard },
                                  { id: 'NetBanking', label: 'NetBanking', icon: Landmark },
                                ] as const
                              ).map((m) => {
                                const Icon = m.icon;
                                const active = paymentMethod === m.id;
                                return (
                                  <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => setPaymentMethod(m.id)}
                                    className={`p-2.5 rounded-xl border text-center flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                                      active
                                        ? 'bg-[#574D46] dark:bg-amber-400 text-amber-300 dark:text-[#2E2824] border-[#574D46] dark:border-amber-400'
                                        : 'bg-white dark:bg-[#332C27] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#F4F1EE]/15 hover:bg-[#F4F1EE]/60 dark:hover:bg-[#3F3731]'
                                    }`}
                                  >
                                    <Icon className="w-4 h-4" />
                                    <span className="text-xs font-bold">{m.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* UPI Scan & Pay QR Code + Reference Input */}
                          {paymentMethod === 'UPI' && (
                            <div className="p-4 rounded-xl bg-[#F4F1EE] dark:bg-[#332C27] border border-[#574D46]/15 dark:border-[#F4F1EE]/15 flex flex-col sm:flex-row items-center gap-4 text-xs">
                              <div className="p-2.5 bg-white rounded-xl border border-[#574D46]/15 shrink-0 shadow-2xs">
                                <QRCodeSVG
                                  value={upiUri}
                                  size={128}
                                  bgColor="#FFFFFF"
                                  fgColor="#574D46"
                                  level="M"
                                />
                              </div>
                              <div className="flex-1 min-w-0 text-center sm:text-left space-y-2">
                                <div>
                                  <div className="font-bold text-[#574D46] dark:text-[#F4F1EE] text-sm">
                                    Scan UPI QR to Pay ₹{selectedPackage.price.toLocaleString()}
                                  </div>
                                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                                    Works with Google Pay, PhonePe, Paytm &amp; BHIM UPI
                                  </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                                  <span className="font-mono font-bold text-[#574D46] dark:text-[#F4F1EE] bg-white dark:bg-[#1A1614] px-2.5 py-1.5 rounded-lg border border-[#574D46]/15 dark:border-[#F4F1EE]/15">
                                    7706966000@upi
                                  </span>
                                  <button
                                    type="button"
                                    onClick={handleCopyUpi}
                                    className="px-3 py-1.5 bg-white dark:bg-[#1A1614] border border-[#574D46]/20 dark:border-[#F4F1EE]/20 rounded-lg text-xs font-semibold text-[#574D46] dark:text-[#F4F1EE] hover:bg-slate-50 flex items-center gap-1 cursor-pointer"
                                  >
                                    {copiedUpi ? (
                                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                                    ) : (
                                      <Copy className="w-3.5 h-3.5" />
                                    )}
                                    <span>{copiedUpi ? 'Copied' : 'Copy UPI'}</span>
                                  </button>
                                  <a
                                    href={upiUri}
                                    className="sm:hidden px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold inline-flex items-center gap-1"
                                  >
                                    <Smartphone className="w-3.5 h-3.5" />
                                    <span>Open UPI App</span>
                                  </a>
                                </div>
                              </div>
                            </div>
                          )}

                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                                {paymentMethod === 'UPI'
                                  ? 'UPI Transaction / UTR Reference'
                                  : `${paymentMethod} Payment Reference`}
                              </label>
                              <button
                                type="button"
                                onClick={handleGenerateReferenceCode}
                                className="text-[11px] font-semibold text-amber-700 dark:text-amber-300 hover:underline cursor-pointer"
                              >
                                Auto-fill Booking Ref
                              </button>
                            </div>
                            <input
                              type="text"
                              maxLength={120}
                              value={paymentRef}
                              onChange={(e) => {
                                setPaymentRef(e.target.value);
                                setCheckoutError(null);
                              }}
                              placeholder={
                                paymentMethod === 'UPI'
                                  ? 'Enter 12-digit UTR or booking ref'
                                  : 'Enter transaction reference ID'
                              }
                              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
                            />
                          </div>

                          {checkoutError && (
                            <p className="text-xs text-red-600 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-700/40 rounded-lg px-3 py-2">
                              {checkoutError}
                            </p>
                          )}

                          <button
                            type="button"
                            disabled={submittingPrepaid}
                            onClick={() => void handlePlacePrepaidOrder()}
                            className="w-full py-3.5 px-5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-heading font-black text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
                          >
                            {submittingPrepaid ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <ShieldCheck className="w-4 h-4" />
                            )}
                            <span>
                              {submittingPrepaid
                                ? 'Saving Prepaid Order...'
                                : `Confirm Prepaid Order · ₹${selectedPackage.price.toLocaleString()}`}
                            </span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        {!confirmedOrderId && (
          <div className="px-4 sm:px-5 py-3.5 bg-[#F4F1EE] dark:bg-[#1E1A17] border-t border-[#574D46]/15 dark:border-[#F4F1EE]/15 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="hidden sm:inline">
                100% Vastu Compliant · Direct Architect Support
              </span>
              <span className="sm:hidden">Step {step} of 4</span>
            </div>

            <div className="flex items-center gap-2">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3 | 4) : s))}
                  className="inline-flex items-center gap-1 px-4 py-2.5 text-xs font-bold text-[#574D46] dark:text-[#F4F1EE] bg-white dark:bg-[#332C27] border border-slate-300 dark:border-[#F4F1EE]/20 hover:bg-slate-100 dark:hover:bg-[#3F3731] rounded-xl transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              )}

              {step < 4 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => (s < 4 ? ((s + 1) as 1 | 2 | 3 | 4) : s))}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-bold text-[#F4F1EE] dark:text-[#2E2824] bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
