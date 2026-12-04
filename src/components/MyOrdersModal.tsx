import React, { useEffect, useState } from 'react';
import {
  X,
  LogIn,
  LogOut,
  CheckCircle2,
  Clock,
  XCircle,
  Loader2,
  FileImage,
  MessageSquare,
  Package,
  ShieldCheck,
} from 'lucide-react';
import {
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { PlanOrderRecord } from '../types';

interface MyOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartNewOrder: () => void;
}

export const MyOrdersModal: React.FC<MyOrdersModalProps> = ({
  isOpen,
  onClose,
  onStartNewOrder,
}) => {
  const {
    user,
    authReady,
    authLoading,
    authError,
    canTryRedirectFallback,
    isInIframe,
    signInWithGoogle,
    signInWithGoogleRedirect,
    logout,
  } = useAuth();
  const [orders, setOrders] = useState<PlanOrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !authReady || !user) {
      setOrders([]);
      return;
    }

    setLoadingOrders(true);
    const q = query(collection(db, 'orders'), where('userId', '==', user.uid));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: PlanOrderRecord[] = snapshot.docs.map((d) => d.data() as PlanOrderRecord);
        items.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
        setOrders(items);
        setLoadingOrders(false);
      },
      (error) => {
        setLoadingOrders(false);
        handleFirestoreError(error, OperationType.LIST, 'orders');
      },
    );

    return () => unsubscribe();
  }, [isOpen, authReady, user]);

  if (!isOpen) return null;

  const handleCancelOrder = async (order: PlanOrderRecord) => {
    if (!user || order.paymentStatus !== 'prepaid_submitted') return;
    setCancellingId(order.orderId);
    const orderPath = `orders/${order.orderId}`;
    try {
      await updateDoc(doc(db, 'orders', order.orderId), {
        paymentStatus: 'cancelled',
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, orderPath);
    } finally {
      setCancellingId(null);
    }
  };

  const handleSendOrderToWhatsApp = (order: PlanOrderRecord) => {
    const msg = `Hello mymap.co.in Support!
Here is my Prepaid Floor Plan Order ID: ${order.orderId}
Package: ${order.packageName} (Rs.${order.amountInr})
Payment Method: ${order.paymentMethod} (Ref: ${order.paymentReference})
Plot Size: ${order.plotWidthFt}ft ${order.plotWidthIn}in x ${order.plotLengthFt}ft ${order.plotLengthIn}in (${order.facing} Facing)
Please prioritize my drawing delivery!`;
    const url = `https://wa.me/917706966000?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const renderStatusLabel = (status: PlanOrderRecord['paymentStatus']) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Delivered</span>
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-300">
            <Clock className="w-3.5 h-3.5" />
            <span>Architect Drafting</span>
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <XCircle className="w-3.5 h-3.5" />
            <span>Cancelled</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300">
            <Clock className="w-3.5 h-3.5" />
            <span>Prepaid Submitted</span>
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-[#2C2622]/75 dark:bg-[#100D0C]/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-[#26211D] rounded-2xl shadow-2xl border border-[#574D46]/20 dark:border-[#F4F1EE]/15 overflow-hidden max-h-[94dvh] flex flex-col">
        {/* Modal Header */}
        <div className="bg-[#574D46] dark:bg-[#1E1A17] text-[#F4F1EE] px-4 sm:px-6 py-4 flex items-center justify-between border-b border-[#574D46] dark:border-[#F4F1EE]/15 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#F4F1EE] text-[#574D46] flex items-center justify-center shrink-0">
              <Package className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-bold text-[#F4F1EE] leading-tight truncate">
                My Prepaid Orders &amp; Account
              </h3>
              <p className="text-xs text-[#F4F1EE]/80 mt-0.5 truncate">
                Track your floor plan orders and architectural deliverables
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg bg-[#F4F1EE]/15 hover:bg-[#F4F1EE]/25 text-[#F4F1EE] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-5">
          {!user ? (
            <div className="py-8 px-4 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-[#F4F1EE] dark:bg-[#332C27] text-[#574D46] dark:text-amber-300 flex items-center justify-center mx-auto border border-[#574D46]/15 dark:border-[#F4F1EE]/15">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div className="max-w-sm mx-auto space-y-1.5">
                <h4 className="text-base font-bold text-[#574D46] dark:text-[#F4F1EE]">
                  Sign in to view your prepaid orders
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Use your Google account credentials to securely access your prepaid floor plan orders and saved requirements.
                </p>
              </div>
              {authError && (
                <div className="text-xs text-red-600 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-700/40 rounded-lg px-3 py-2.5 max-w-sm mx-auto space-y-2">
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
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 text-[#F4F1EE] dark:text-[#2E2824] text-sm font-bold rounded-xl shadow-sm transition-colors disabled:opacity-60 cursor-pointer"
              >
                {authLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogIn className="w-4 h-4 text-amber-300 dark:text-[#2E2824]" />
                )}
                <span>Sign in with Google</span>
              </button>
            </div>
          ) : (
            <>
              {/* Signed-in Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-[#F4F1EE]/15">
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-900 dark:text-[#F4F1EE] truncate">
                    {user.displayName || 'Customer Account'}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-300 truncate">{user.email}</div>
                </div>
                <button
                  type="button"
                  onClick={() => void logout()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-[#F4F1EE] bg-slate-100 dark:bg-[#332C27] hover:bg-slate-200 dark:hover:bg-[#3F3731] rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>

              {/* Orders List */}
              {loadingOrders ? (
                <div className="py-10 text-center text-slate-500 dark:text-slate-300 text-sm flex flex-col items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin text-amber-600 dark:text-amber-300" />
                  <span>Loading your orders...</span>
                </div>
              ) : orders.length === 0 ? (
                <div className="py-10 text-center space-y-3 bg-[#F4F1EE] dark:bg-[#332C27] rounded-xl border border-[#574D46]/15 dark:border-[#F4F1EE]/15 p-6">
                  <p className="text-sm font-semibold text-[#574D46] dark:text-[#F4F1EE]">
                    No prepaid orders yet
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs mx-auto">
                    Start a new floor plan requirement and select Prepaid Online Payment to track your drawings here.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onStartNewOrder();
                    }}
                    className="inline-flex items-center justify-center px-5 py-2.5 bg-[#574D46] dark:bg-amber-400 hover:bg-[#463E38] dark:hover:bg-amber-300 text-[#F4F1EE] dark:text-[#2E2824] text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Create Floor Plan Requirement
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.orderId}
                      className="rounded-xl border border-[#574D46]/15 dark:border-[#F4F1EE]/15 bg-[#F4F1EE]/65 dark:bg-[#332C27] p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold text-[#574D46] dark:text-[#F4F1EE]">
                            {order.packageName}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-300 font-mono tabular-nums mt-0.5">
                            Order {order.orderId} · {order.paymentMethod} Ref: {order.paymentReference}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-base font-extrabold text-[#574D46] dark:text-amber-300 font-mono tabular-nums">
                            ₹{order.amountInr.toLocaleString()}
                          </div>
                          <div className="mt-0.5">{renderStatusLabel(order.paymentStatus)}</div>
                        </div>
                      </div>

                      <div className="text-xs text-slate-700 dark:text-slate-200 flex flex-wrap items-center gap-x-2 gap-y-1 pt-2 border-t border-slate-200 dark:border-[#F4F1EE]/15">
                        <span className="font-semibold font-mono tabular-nums">
                          {order.plotWidthFt}ft {order.plotWidthIn}in × {order.plotLengthFt}ft {order.plotLengthIn}in
                        </span>
                        <span aria-hidden="true" className="text-slate-400">·</span>
                        <span>{order.facing} Facing</span>
                        <span aria-hidden="true" className="text-slate-400">·</span>
                        <span>{order.bhk}</span>
                        <span aria-hidden="true" className="text-slate-400">·</span>
                        <span>{order.style}</span>
                      </div>

                      <div className="text-xs text-slate-600 dark:text-slate-300 space-y-1">
                        <div>
                          <span className="font-semibold text-slate-700 dark:text-[#F4F1EE]">Image Outputs: </span>
                          {order.imageDeliverables.join(', ')}
                        </div>
                        {order.referenceImageSummaries.length > 0 && (
                          <div className="flex items-start gap-1.5">
                            <FileImage className="w-3.5 h-3.5 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-700 dark:text-[#F4F1EE]">Uploaded References: </strong>
                              {order.referenceImageSummaries.join('; ')}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                        {order.paymentStatus === 'prepaid_submitted' && (
                          <button
                            type="button"
                            disabled={cancellingId === order.orderId}
                            onClick={() => void handleCancelOrder(order)}
                            className="px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-200 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg border border-slate-200 dark:border-[#F4F1EE]/20 transition-colors cursor-pointer"
                          >
                            {cancellingId === order.orderId ? 'Cancelling...' : 'Cancel Order'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleSendOrderToWhatsApp(order)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Message Architect</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
