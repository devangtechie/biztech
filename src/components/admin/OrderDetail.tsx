'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X, User, Phone, MapPin, Package, CreditCard,
  FileText, RotateCcw, Truck, Printer, CheckCircle, AlertCircle,
  ExternalLink, Hash, Calendar, ShieldCheck, MessageCircle, Video,
  RefreshCw, CheckCircle2, DollarSign
} from 'lucide-react';
import toast from 'react-hot-toast';

export interface OrderItemType {
  id: string;
  sku: string;
  model: string;
  image: string;
  quantity: number;
  unitPrice: number; // in INR
}

export interface AdminOrderDetailData {
  id: string;
  orderNumber: string;
  createdAt: string;
  customer: {
    name: string;
    email: string;
    phoneMasked: string;
    phoneFull?: string;
    shippingAddress: {
      line1: string;
      city: string;
      state: string;
      pincode: string;
    };
    gstin?: string;
  };
  items: OrderItemType[];
  pricing: {
    subtotal: number;
    discount: number;
    cgst: number;
    sgst: number;
    igst: number;
    shipping: number;
    total: number;
  };
  payment: {
    method: 'RAZORPAY' | 'COD' | 'BANK_TRANSFER';
    status: 'PAID' | 'PENDING' | 'FAILED' | 'REFUNDED' | 'PARTIAL_REFUND';
    razorpayPaymentId?: string;
    razorpayOrderId?: string;
  };
  status: 'PLACED' | 'CONFIRMED' | 'PACKED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
  videoCallDone?: boolean;
  notes?: string;
  tracking?: {
    carrier: string;
    trackingNumber: string;
    updatedAt?: string;
  };
  timeline?: { status: string; timestamp: string; note?: string }[];
}

interface OrderDetailProps {
  order: AdminOrderDetailData;
  onClose: () => void;
  onUpdateStatus: (orderId: string, newStatus: AdminOrderDetailData['status'], reason?: string) => void;
  onUpdateTracking: (orderId: string, carrier: string, trackingNumber: string) => void;
}

export function OrderDetail({
  order,
  onClose,
  onUpdateStatus,
  onUpdateTracking,
}: OrderDetailProps) {
  const [selectedStatus, setSelectedStatus] = useState(order.status);
  const [statusReason, setStatusReason] = useState('');
  const [carrier, setCarrier] = useState(order.tracking?.carrier || 'Delhivery Express');
  const [trackingNumber, setTrackingNumber] = useState(order.tracking?.trackingNumber || '');
  const [showFullPhone, setShowFullPhone] = useState(false);

  // Video Call State
  const [isVideoDone, setIsVideoDone] = useState(Boolean(order.videoCallDone));
  const [isUpdatingVideoCall, setIsUpdatingVideoCall] = useState(false);

  // Razorpay Live Status State
  const [isSyncingRazorpay, setIsSyncingRazorpay] = useState(false);
  const [razorpayLiveInfo, setRazorpayLiveInfo] = useState<any | null>(null);

  // Refund Dialog
  const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
  const [refundReason, setRefundReason] = useState('Customer Return / Cancellation Verified');
  const [refundAmount, setRefundAmount] = useState(order.pricing.total);
  const [isProcessingRefund, setIsProcessingRefund] = useState(false);

  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const cleanPhone = (order.customer.phoneFull || order.customer.phoneMasked || '+918920829542').replace(/[^0-9]/g, '');

  const handleSaveStatus = () => {
    onUpdateStatus(order.id, selectedStatus, statusReason);
    toast.success(`Order status changed to ${selectedStatus}`);
  };

  const handleSaveTracking = () => {
    if (!trackingNumber.trim()) {
      toast.error('Enter valid AWB / Tracking number');
      return;
    }
    onUpdateTracking(order.id, carrier, trackingNumber.trim());
    toast.success(`Tracking updated: ${carrier} - ${trackingNumber}`);
  };

  // WhatsApp Video Call Toggle
  const handleToggleVideoCallDone = async () => {
    const nextState = !isVideoDone;
    setIsUpdatingVideoCall(true);
    try {
      const res = await fetch('/api/admin/orders/video-call-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          videoCallDone: nextState,
          staffName: 'Admin / Technician',
        }),
      });

      if (res.ok) {
        setIsVideoDone(nextState);
        toast.success(nextState ? 'Video call marked as DONE' : 'Video call marked as PENDING');
      } else {
        toast.error('Failed to update video call status');
      }
    } catch {
      toast.error('Network error updating video call');
    } finally {
      setIsUpdatingVideoCall(false);
    }
  };

  // Live Razorpay Sync
  const handleSyncRazorpayStatus = async () => {
    setIsSyncingRazorpay(true);
    try {
      const res = await fetch('/api/admin/orders/razorpay-sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          paymentId: order.payment.razorpayPaymentId,
        }),
      });

      const data = await res.json();
      if (data.success && data.payment) {
        setRazorpayLiveInfo(data.payment);
        toast.success(`Razorpay status: ${data.payment.status.toUpperCase()} (${data.payment.method.toUpperCase()})`);
      } else {
        toast.error(data.error || 'Could not fetch Razorpay payment');
      }
    } catch {
      toast.error('Network error checking Razorpay');
    } finally {
      setIsSyncingRazorpay(false);
    }
  };

  // Execute Live Refund via Razorpay API
  const handleExecuteRefund = async () => {
    if (!refundReason.trim()) {
      toast.error('Please enter an administrative audit reason for refund');
      return;
    }
    if (refundAmount <= 0 || refundAmount > order.pricing.total) {
      toast.error(`Refund amount must be between ₹1 and ₹${order.pricing.total}`);
      return;
    }

    setIsProcessingRefund(true);
    try {
      const res = await fetch('/api/admin/orders/refund', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: order.id,
          amountPaise: refundAmount * 100,
          reason: refundReason,
          approvedBy: 'Store Admin',
        }),
      });

      const data = await res.json();
      if (data.success) {
        toast.success(data.message || 'Refund successfully processed via Razorpay!');
        setIsRefundModalOpen(false);
        onUpdateStatus(order.id, 'REFUNDED', `Refund processed: ${refundReason}`);
        handleSyncRazorpayStatus();
      } else {
        toast.error(data.error || 'Failed to execute online refund');
      }
    } catch {
      toast.error('Network error executing refund');
    } finally {
      setIsProcessingRefund(false);
    }
  };

  const handleGenerateInvoice = () => {
    toast.success(`Opening GST Invoice for ${order.orderNumber}...`);
    window.open(`/api/orders/${order.id}/invoice`, '_blank');
  };

  const handlePrintShippingLabel = () => {
    toast.success(`Preparing shipping label for ${order.orderNumber}`);
    window.print();
  };

  const razorpayPaymentId = order.payment.razorpayPaymentId || (razorpayLiveInfo ? razorpayLiveInfo.id : null);
  const razorpayDashboardUrl = razorpayPaymentId
    ? `https://dashboard.razorpay.com/app/payments/${razorpayPaymentId}`
    : `https://dashboard.razorpay.com/app/orders`;

  const content = (
    <div className="fixed inset-0 z-[99999] overflow-y-auto bg-black/80 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl max-w-4xl w-full my-4 sm:my-8 shadow-2xl relative flex flex-col text-gray-900 dark:text-gray-100 overflow-hidden">
        {/* Sticky Top Header */}
        <div className="sticky top-0 z-30 bg-white dark:bg-gray-900 px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between shadow-sm">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold font-mono text-primary">
                {order.orderNumber}
              </h2>
              <span className="px-3 py-0.5 rounded-full text-xs font-bold bg-primary/10 text-primary">
                {order.status}
              </span>
              {isVideoDone ? (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Video Call DONE
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400 flex items-center gap-1">
                  <Video className="w-3 h-3" /> Video Call PENDING
                </span>
              )}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5" /> Placed on {order.createdAt}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintShippingLabel}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-xs font-semibold"
            >
              <Printer className="h-3.5 w-3.5" /> Label
            </button>
            <button
              onClick={handleGenerateInvoice}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow"
            >
              <FileText className="h-3.5 w-3.5" /> GST Invoice
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 space-y-6">
          {/* Top Quick Action Bar: WhatsApp & Video Inspection */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                  WhatsApp Direct Sell &amp; Video Call Inspection
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Customer se direct WhatsApp video call par jud kar laptop inspect karayein aur dispatch verify karein.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <a
                href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                  `*NEOATOM BIZTECH SOLUTIONS - ORDER VERIFICATION*\n\nHello ${order.customer.name},\nThis is regarding your Order *#${order.orderNumber}* for:\n${order.items.map((i) => `• ${i.model} (Qty: ${i.quantity})`).join('\n')}\n*Total Amount:* ₹${order.pricing.total.toLocaleString('en-IN')}\n*Payment Status:* ${order.payment.status}\n\nOur technician is ready to connect with you on a quick WhatsApp video call to show you the laptop casing, keyboard, screen brightness and battery health report before we dispatch. Please let us know if you are free now!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition-all active:scale-95"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                  `*VIDEO INSPECTION CALL - BIZTECH*\nHi ${order.customer.name}, we are starting your laptop video inspection call now. Please accept our WhatsApp call.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-800 dark:hover:bg-slate-700 font-bold text-xs shadow transition-all active:scale-95"
              >
                <Video className="w-4 h-4 text-emerald-400" />
                <span>Video Call</span>
              </a>

              <button
                type="button"
                onClick={handleToggleVideoCallDone}
                disabled={isUpdatingVideoCall}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all shadow ${
                  isVideoDone
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300'
                    : 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isVideoDone ? 'Video Call DONE ✓' : 'Mark Video Call DONE'}</span>
              </button>
            </div>
          </div>

          {/* 2 Column Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer & Shipping Information */}
            <div className="bg-gray-50 dark:bg-gray-800/60 p-5 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                <User className="h-4 w-4 text-primary" /> Customer &amp; Shipping Info
              </h3>
              <div className="space-y-1.5 text-xs">
                <p className="font-bold text-sm text-gray-900 dark:text-white">{order.customer.name}</p>
                <p className="text-gray-500">{order.customer.email}</p>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-gray-700 dark:text-gray-300">
                    {showFullPhone ? (order.customer.phoneFull || '+91 9876543210') : order.customer.phoneMasked}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowFullPhone(!showFullPhone)}
                    className="text-[10px] text-primary underline hover:font-bold"
                  >
                    {showFullPhone ? 'Mask' : 'Reveal'}
                  </button>
                </div>
                <div className="pt-2 border-t border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300">
                  <p className="font-medium text-gray-900 dark:text-white flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-gray-400" /> Delivery Address:
                  </p>
                  <p className="mt-0.5">{order.customer.shippingAddress.line1}</p>
                  <p>
                    {order.customer.shippingAddress.city}, {order.customer.shippingAddress.state} -{' '}
                    {order.customer.shippingAddress.pincode}
                  </p>
                </div>
                {order.customer.gstin && (
                  <div className="pt-1 text-[11px] font-mono text-emerald-600 dark:text-emerald-400">
                    Business GSTIN: {order.customer.gstin}
                  </div>
                )}
              </div>
            </div>

            {/* Direct Razorpay Integration Card */}
            <div className="bg-gray-50 dark:bg-gray-800/60 p-5 rounded-2xl border-2 border-primary/30 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-emerald-500" /> Razorpay Payment &amp; Gateway
                </h3>
                <a
                  href={razorpayDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] font-bold text-primary hover:underline flex items-center gap-1"
                >
                  <span>Razorpay Dashboard</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Gateway:</span>
                  <span className="font-bold text-slate-900 dark:text-white">{order.payment.method}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-500">Payment Status:</span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                      order.payment.status === 'PAID'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : order.payment.status === 'REFUNDED'
                        ? 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                    }`}
                  >
                    {order.payment.status}
                  </span>
                </div>

                {razorpayPaymentId && (
                  <div className="flex justify-between items-center font-mono text-[11px]">
                    <span className="text-gray-500">Razorpay Payment ID:</span>
                    <a
                      href={`https://dashboard.razorpay.com/app/payments/${razorpayPaymentId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline font-bold"
                    >
                      {razorpayPaymentId}
                    </a>
                  </div>
                )}

                {razorpayLiveInfo && (
                  <div className="p-2.5 rounded-xl bg-white dark:bg-[#07090F] border border-slate-200 dark:border-slate-700 text-[11px] space-y-1">
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Live Razorpay Status:</span>
                      <span className="uppercase">{razorpayLiveInfo.status}</span>
                    </div>
                    <div className="flex justify-between text-slate-500">
                      <span>Method:</span>
                      <span className="uppercase font-semibold text-slate-700 dark:text-slate-300">
                        {razorpayLiveInfo.method} {razorpayLiveInfo.upiVpa ? `(${razorpayLiveInfo.upiVpa})` : ''}
                      </span>
                    </div>
                    {razorpayLiveInfo.amountRefundedInr > 0 && (
                      <div className="flex justify-between text-purple-600 font-bold">
                        <span>Refunded Amount:</span>
                        <span>₹{razorpayLiveInfo.amountRefundedInr.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-gray-200 dark:border-gray-700 flex gap-2">
                <button
                  type="button"
                  onClick={handleSyncRazorpayStatus}
                  disabled={isSyncingRazorpay}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl text-xs font-bold transition-colors"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isSyncingRazorpay ? 'animate-spin' : ''}`} />
                  <span>Check Payment Status</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsRefundModalOpen(true)}
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/60 text-red-700 dark:text-red-300 rounded-xl text-xs font-bold transition-colors border border-red-200 dark:border-red-900/50"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Refund Money</span>
                </button>
              </div>
            </div>
          </div>

          {/* Ordered Items Table */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Package className="h-4 w-4 text-primary" /> Ordered Items ({order.items.length})
            </h3>
            <div className="border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-b border-gray-200 dark:border-gray-700">
                    <th className="py-2.5 px-4">Item</th>
                    <th className="py-2.5 px-4">SKU</th>
                    <th className="py-2.5 px-4 text-center">Qty</th>
                    <th className="py-2.5 px-4 text-right">Price</th>
                    <th className="py-2.5 px-4 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {order.items.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-800/50">
                      <td className="py-3 px-4 flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.model}
                          className="w-10 h-8 object-cover rounded border border-gray-200 dark:border-gray-700"
                        />
                        <span className="font-semibold text-gray-900 dark:text-white">{item.model}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-gray-500">{item.sku}</td>
                      <td className="py-3 px-4 text-center font-bold">{item.quantity}</td>
                      <td className="py-3 px-4 text-right">₹{item.unitPrice.toLocaleString('en-IN')}</td>
                      <td className="py-3 px-4 text-right font-bold text-gray-900 dark:text-white">
                        ₹{(item.unitPrice * item.quantity).toLocaleString('en-IN')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Financial Breakdown */}
          <div className="flex justify-end">
            <div className="w-full sm:w-72 bg-gray-50 dark:bg-gray-800/60 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-1.5 text-xs">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span>Taxable Subtotal:</span>
                <span>₹{order.pricing.subtotal.toLocaleString('en-IN')}</span>
              </div>
              {order.pricing.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount Applied:</span>
                  <span>-₹{order.pricing.discount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>CGST (9%):</span>
                <span>₹{order.pricing.cgst.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>SGST (9%):</span>
                <span>₹{order.pricing.sgst.toLocaleString('en-IN')}</span>
              </div>
              {order.pricing.igst > 0 && (
                <div className="flex justify-between text-gray-500">
                  <span>IGST (18%):</span>
                  <span>₹{order.pricing.igst.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-500">
                <span>Insured Shipping:</span>
                <span>{order.pricing.shipping === 0 ? 'FREE' : `₹${order.pricing.shipping}`}</span>
              </div>
              <div className="pt-2 border-t border-gray-200 dark:border-gray-700 flex justify-between font-bold text-sm text-gray-900 dark:text-white">
                <span>Total Amount:</span>
                <span className="text-emerald-600 dark:text-emerald-400">
                  ₹{order.pricing.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Tracking & Status Update Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-gray-800">
            {/* Tracking Update */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-primary" /> Courier AWB Tracking
              </label>
              <div className="flex gap-2">
                <select
                  value={carrier}
                  onChange={(e) => setCarrier(e.target.value)}
                  className="w-1/3 px-3 py-2 text-xs border border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800"
                >
                  <option value="Delhivery Express">Delhivery</option>
                  <option value="BlueDart Air">BlueDart</option>
                  <option value="DTDC Premium">DTDC</option>
                  <option value="XpressBees">XpressBees</option>
                </select>
                <input
                  type="text"
                  placeholder="AWB Tracking Number..."
                  value={trackingNumber}
                  onChange={(e) => setTrackingNumber(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs border border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 font-mono"
                />
                <button
                  type="button"
                  onClick={handleSaveTracking}
                  className="px-4 py-2 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold shadow"
                >
                  Update
                </button>
              </div>
            </div>

            {/* Status Update with Reason */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300">
                Update Order Status &amp; Dispatch Note
              </label>
              <div className="flex gap-2">
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as any)}
                  className="w-1/3 px-3 py-2 text-xs border border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 font-bold"
                >
                  <option value="PLACED">PLACED</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="PACKED">PACKED</option>
                  <option value="SHIPPED">SHIPPED</option>
                  <option value="DELIVERED">DELIVERED</option>
                  <option value="CANCELLED">CANCELLED</option>
                  <option value="REFUNDED">REFUNDED</option>
                </select>
                <input
                  type="text"
                  placeholder="Reason or notes..."
                  value={statusReason}
                  onChange={(e) => setStatusReason(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs border border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800"
                />
                <button
                  type="button"
                  onClick={handleSaveStatus}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Razorpay Online Refund Modal */}
        {isRefundModalOpen && (
          <div className="fixed inset-0 z-60 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs">
              <div className="flex items-center gap-2 text-red-600">
                <RotateCcw className="h-5 w-5" />
                <h3 className="text-base font-bold text-gray-900 dark:text-white">
                  Execute Online Refund via Razorpay API
                </h3>
              </div>
              <p className="text-gray-500">
                Yeh action customer ke original bank / UPI account me Razorpay gateway ke through paise wapas bhejega.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                    Refund Amount (₹) [Max: ₹{order.pricing.total.toLocaleString('en-IN')}]
                  </label>
                  <input
                    type="number"
                    max={order.pricing.total}
                    min={1}
                    value={refundAmount}
                    onChange={(e) => setRefundAmount(Number(e.target.value))}
                    className="w-full px-3 py-2.5 border border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 font-bold text-sm text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="font-bold text-gray-700 dark:text-gray-300 block mb-1">
                    Administrative Audit Reason *
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="e.g. Customer cancelled order / Video call inspection returned"
                    value={refundReason}
                    onChange={(e) => setRefundReason(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsRefundModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-600 dark:text-gray-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleExecuteRefund}
                  disabled={isProcessingRefund}
                  className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl font-bold shadow transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
                >
                  {isProcessingRefund ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Processing Refund...
                    </>
                  ) : (
                    <>
                      <RotateCcw className="w-4 h-4" /> Confirm &amp; Refund via Razorpay
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  if (!mounted) return null;
  return createPortal(content, document.body);
}
