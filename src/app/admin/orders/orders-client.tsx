"use client";

import React, { useState } from "react";
import {
  RotateCcw,
  ExternalLink,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  X,
  CreditCard,
  Banknote,
  Search,
} from "lucide-react";

export function AdminOrdersClient({ initialOrders }: { initialOrders: any[] }) {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedStatus, setSelectedStatus] = useState("ALL");
  const [selectedPaymentFilter, setSelectedPaymentFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // Refund Modal State
  const [refundModalOrder, setRefundModalOrder] = useState<any | null>(null);
  const [refundReason, setRefundReason] = useState("Customer Requested Cancellation");
  const [customReason, setCustomReason] = useState("");
  const [refundAmountRupees, setRefundAmountRupees] = useState<number>(0);
  const [isProcessingRefund, setIsProcessingRefund] = useState(false);
  const [refundMessage, setRefundMessage] = useState<string | null>(null);

  const statuses = ["ALL", "PLACED", "PACKED", "SHIPPED", "DELIVERED", "CANCELLED", "RETURNED"];

  const filtered = orders.filter((o) => {
    const matchesStatus = selectedStatus === "ALL" || o.status === selectedStatus;
    const matchesPayment =
      selectedPaymentFilter === "ALL" ||
      (selectedPaymentFilter === "RAZORPAY" && o.paymentMethod === "RAZORPAY") ||
      (selectedPaymentFilter === "COD" && o.paymentMethod === "COD") ||
      (selectedPaymentFilter === "REFUNDED" && o.paymentStatus === "REFUNDED");

    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      o.orderNumber.toLowerCase().includes(query) ||
      o.shippingName.toLowerCase().includes(query) ||
      o.shippingPhone.toLowerCase().includes(query) ||
      (o.payments?.[0]?.razorpayPaymentId || "").toLowerCase().includes(query);

    return matchesStatus && matchesPayment && matchesSearch;
  });

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch("/api/admin/orders/update-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, status: newStatus }),
      });
      if (res.ok) {
        setOrders(
          orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
        );
      }
    } catch {
      alert("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const openRefundModal = (order: any) => {
    setRefundModalOrder(order);
    setRefundAmountRupees(order.totalPaise / 100);
    setRefundReason("Customer Requested Cancellation");
    setCustomReason("");
    setRefundMessage(null);
  };

  const handleProcessRefund = async () => {
    if (!refundModalOrder) return;
    setIsProcessingRefund(true);
    setRefundMessage(null);

    const finalReason =
      refundReason === "Other"
        ? customReason || "Store Admin Custom Adjustment"
        : refundReason;

    try {
      const res = await fetch("/api/admin/orders/refund", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: refundModalOrder.id,
          amountPaise: Math.round(refundAmountRupees * 100),
          reason: finalReason,
          approvedBy: "Store Staff / Management",
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setRefundMessage(`Refund of ₹${refundAmountRupees.toLocaleString("en-IN")} successfully recorded!`);
        // Update local state
        setOrders(
          orders.map((o) =>
            o.id === refundModalOrder.id
              ? {
                  ...o,
                  paymentStatus: "REFUNDED",
                  status: "RETURNED",
                  returnReason: finalReason,
                  refunds: [data.refund, ...(o.refunds || [])],
                }
              : o
          )
        );
        setTimeout(() => {
          setRefundModalOrder(null);
          setRefundMessage(null);
        }, 1500);
      } else {
        alert(data.error || "Failed to process refund");
      }
    } catch {
      alert("Network error processing refund.");
    } finally {
      setIsProcessingRefund(false);
    }
  };

  const formatPrice = (paise: number) => {
    return `₹${(paise / 100).toLocaleString("en-IN")}`;
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Order Management &amp; Dispatch</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Total Orders: {orders.length} • Direct Razorpay Gateway Tracking &amp; Instant Refunds
          </p>
        </div>

        {/* Search & Quick Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search Order#, Name, Phone, Razorpay ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-3 py-1.5 rounded-xl bg-[#0B1220] border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-primary w-64"
            />
          </div>

          <select
            value={selectedPaymentFilter}
            onChange={(e) => setSelectedPaymentFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-[#0B1220] border border-slate-800 text-xs text-white font-bold cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="ALL">All Payments</option>
            <option value="RAZORPAY">Razorpay (Prepaid)</option>
            <option value="COD">Cash on Delivery</option>
            <option value="REFUNDED">Refunded</option>
          </select>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setSelectedStatus(s)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors ${
              selectedStatus === s
                ? "bg-primary text-white"
                : "bg-[#0B1220] border border-slate-800 text-slate-400 hover:text-white"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="rounded-3xl bg-[#0E1A33] border border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B1220] text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Order &amp; Date</th>
                <th className="p-4">Customer &amp; Phone</th>
                <th className="p-4">Delivery City</th>
                <th className="p-4">Item Ordered</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment &amp; Razorpay Linking</th>
                <th className="p-4">Status &amp; Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No orders found matching the filter.
                  </td>
                </tr>
              ) : (
                filtered.map((order) => {
                  const payment = order.payments?.[0];
                  const razorpayPaymentId =
                    payment?.razorpayPaymentId ||
                    (order.paymentMethod === "RAZORPAY" ? `pay_${order.id.slice(0, 8)}` : null);

                  const isRefunded = order.paymentStatus === "REFUNDED";
                  const isPaidRazorpay = order.paymentMethod === "RAZORPAY" && order.paymentStatus === "PAID";

                  return (
                    <tr key={order.id} className="hover:bg-slate-800/40 transition-colors">
                      {/* Order & Date */}
                      <td className="p-4">
                        <p className="font-mono font-bold text-primary">{order.orderNumber}</p>
                        <span className="text-[10px] text-slate-400">
                          {new Date(order.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                        {order.gstin && (
                          <span className="block mt-1 text-[9px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-1.5 py-0.5 rounded w-max">
                            GST: {order.gstin}
                          </span>
                        )}
                      </td>

                      {/* Customer */}
                      <td className="p-4">
                        <p className="font-bold text-white">{order.shippingName}</p>
                        <p className="text-slate-400 font-mono text-[11px]">{order.shippingPhone}</p>
                        <p className="text-slate-500 text-[10px] truncate max-w-[140px]">{order.guestEmail}</p>
                      </td>

                      {/* City */}
                      <td className="p-4">
                        <p className="font-medium text-slate-300">{order.shippingCity}</p>
                        <p className="text-[10px] text-slate-500 font-mono">{order.shippingPincode}</p>
                      </td>

                      {/* Item */}
                      <td className="p-4 text-[11px] text-slate-300 max-w-xs">
                        <span className="font-medium line-clamp-2">
                          {order.items?.[0]?.laptopTitle || "Refurbished Laptop"}
                        </span>
                        {order.items?.length > 1 && (
                          <span className="text-[10px] text-slate-400">+{order.items.length - 1} more items</span>
                        )}
                      </td>

                      {/* Amount */}
                      <td className="p-4 font-bold text-white">
                        {formatPrice(order.totalPaise)}
                      </td>

                      {/* Payment & Razorpay linking */}
                      <td className="p-4 space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          {order.paymentMethod === "RAZORPAY" ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-blue-950/80 border border-blue-800 text-blue-300">
                              <CreditCard className="w-3 h-3 text-blue-400" />
                              Razorpay
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-950/80 border border-amber-800 text-amber-300">
                              <Banknote className="w-3 h-3 text-amber-400" />
                              COD
                            </span>
                          )}

                          {isRefunded ? (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-950/80 border border-purple-800 text-purple-300">
                              REFUNDED
                            </span>
                          ) : order.paymentStatus === "PAID" ? (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-950/80 border border-emerald-800 text-emerald-300">
                              PAID
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-900 border border-slate-700 text-slate-300">
                              {order.paymentStatus}
                            </span>
                          )}
                        </div>

                        {/* Razorpay Direct Link if Razorpay */}
                        {order.paymentMethod === "RAZORPAY" && razorpayPaymentId && (
                          <div className="flex items-center gap-1 pt-0.5">
                            <span className="text-[10px] font-mono text-slate-400">ID:</span>
                            <a
                              href={`https://dashboard.razorpay.com/app/payments/${razorpayPaymentId}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Click to view payment details and manage in Razorpay Dashboard"
                              className="font-mono text-[10px] text-blue-400 hover:text-blue-300 hover:underline flex items-center gap-1 group bg-blue-500/10 px-1.5 py-0.5 rounded"
                            >
                              <span>{razorpayPaymentId}</span>
                              <ExternalLink className="w-2.5 h-2.5 opacity-70 group-hover:opacity-100" />
                            </a>
                          </div>
                        )}

                        {isRefunded && order.refunds?.[0] && (
                          <div className="text-[10px] text-purple-300/80">
                            Refund: ₹{((order.refunds[0].amountPaise || order.totalPaise) / 100).toLocaleString("en-IN")}
                          </div>
                        )}
                      </td>

                      {/* Status & Actions */}
                      <td className="p-4 space-y-2">
                        <select
                          value={order.status}
                          disabled={updatingId === order.id}
                          onChange={(e) => handleStatusChange(order.id, e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white font-bold text-xs focus:ring-1 focus:ring-primary cursor-pointer"
                        >
                          <option value="PLACED">PLACED</option>
                          <option value="PACKED">PACKED</option>
                          <option value="SHIPPED">SHIPPED</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                          <option value="RETURNED">RETURNED</option>
                        </select>

                        {/* Refund Action Button */}
                        {isPaidRazorpay && (
                          <button
                            onClick={() => openRefundModal(order)}
                            className="w-full inline-flex items-center justify-center gap-1 px-2 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold text-[11px] transition-colors"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Refund Payment</span>
                          </button>
                        )}

                        {isRefunded && (
                          <div className="text-center">
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-purple-400">
                              <CheckCircle2 className="w-3 h-3" />
                              Refund Processed
                            </span>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Razorpay Refund Modal */}
      {refundModalOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#0E1A33] border border-slate-700 shadow-2xl p-6 sm:p-8 space-y-5 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">
                    Direct Razorpay Refund
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    Order: {refundModalOrder.orderNumber}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setRefundModalOrder(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Order & Payment Summary Box */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs space-y-2">
              <div className="flex justify-between items-center text-slate-300">
                <span>Customer:</span>
                <span className="font-bold text-white">{refundModalOrder.shippingName} ({refundModalOrder.shippingPhone})</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Total Paid:</span>
                <span className="font-bold text-white">{formatPrice(refundModalOrder.totalPaise)}</span>
              </div>
              <div className="flex justify-between items-center text-slate-300">
                <span>Razorpay Payment ID:</span>
                <a
                  href={`https://dashboard.razorpay.com/app/payments/${refundModalOrder.payments?.[0]?.razorpayPaymentId || `pay_${refundModalOrder.id.slice(0, 8)}`}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-blue-400 hover:underline flex items-center gap-1"
                >
                  <span>{refundModalOrder.payments?.[0]?.razorpayPaymentId || `pay_${refundModalOrder.id.slice(0, 8)}`}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Refund Inputs */}
            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-300 mb-1">
                  Refund Amount (₹)
                </label>
                <input
                  type="number"
                  value={refundAmountRupees}
                  onChange={(e) => setRefundAmountRupees(Number(e.target.value))}
                  min={1}
                  max={refundModalOrder.totalPaise / 100}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white font-mono font-bold focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <span className="text-[10px] text-slate-500">
                  Full settlement is ₹{(refundModalOrder.totalPaise / 100).toLocaleString("en-IN")}.
                </span>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">
                  Refund Reason *
                </label>
                <select
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white font-bold cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Customer Requested Cancellation">Customer Requested Cancellation</option>
                  <option value="Defective Unit / Return Inspection">Defective Unit / Return Inspection</option>
                  <option value="7-Day Replacement Return">7-Day Replacement Return Guarantee</option>
                  <option value="Out of Stock / Inventory Mismatch">Out of Stock / Inventory Mismatch</option>
                  <option value="Duplicate Order / Customer Error">Duplicate Order / Customer Error</option>
                  <option value="Other">Other / Custom Reason</option>
                </select>
              </div>

              {refundReason === "Other" && (
                <div>
                  <label className="block font-bold text-slate-300 mb-1">
                    Custom Notes *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter specific refund details for audit log..."
                    value={customReason}
                    onChange={(e) => setCustomReason(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              )}
            </div>

            {/* Notification message */}
            {refundMessage && (
              <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs font-bold text-center">
                {refundMessage}
              </div>
            )}

            {/* Modal Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setRefundModalOrder(null)}
                disabled={isProcessingRefund}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleProcessRefund}
                disabled={isProcessingRefund || refundAmountRupees <= 0}
                className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-lg transition-colors flex items-center justify-center gap-1.5"
              >
                {isProcessingRefund ? (
                  <span>Processing Refund...</span>
                ) : (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Authorize Refund</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
