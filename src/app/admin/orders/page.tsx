'use client';

import React, { useState, useEffect } from 'react';
import {
  ShoppingCart, Search, Download, Filter, Eye, CheckCircle2,
  Truck, AlertCircle, Calendar, RefreshCw, MessageCircle, Video, ExternalLink
} from 'lucide-react';
import { DataTable, Column, BulkAction } from '@/components/admin/DataTable';
import { OrderDetail, AdminOrderDetailData } from '@/components/admin/OrderDetail';
import toast from 'react-hot-toast';

export interface OrderRowItem {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhoneMasked: string;
  customerPhoneFull?: string;
  date: string;
  itemsSummary: string;
  total: number; // in INR
  status: 'PLACED' | 'CONFIRMED' | 'PACKED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED';
  paymentStatus: 'PAID' | 'PENDING' | 'FAILED' | 'REFUNDED' | 'PARTIAL_REFUND';
  videoCallDone?: boolean;
  fullOrder: AdminOrderDetailData;
}

const INITIAL_ORDERS: OrderRowItem[] = [];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderRowItem[]>(INITIAL_ORDERS);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterPayment, setFilterPayment] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrderDetail, setSelectedOrderDetail] = useState<AdminOrderDetailData | null>(null);

  const fetchOrders = async (showToast = false) => {
    try {
      setIsRefreshing(true);
      const res = await fetch('/api/admin/orders');
      if (res.ok) {
        const data = await res.json();
        if (data.orders && Array.isArray(data.orders)) {
          setOrders(data.orders);
          if (showToast) toast.success(`Synced ${data.orders.length} orders from database`);
        }
      }
    } catch (e) {
      console.error('Failed to fetch orders:', e);
      if (showToast) toast.error('Failed to load orders from database');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchOrders(false);
  }, []);

  // Filtering
  const filtered = orders.filter((o) => {
    if (filterStatus !== 'ALL' && o.status !== filterStatus) return false;
    if (filterPayment !== 'ALL' && o.paymentStatus !== filterPayment) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match =
        o.orderNumber.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.itemsSummary.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  const handleStatusChangeInline = async (id: string, newStatus: OrderRowItem['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: newStatus, fullOrder: { ...o.fullOrder, status: newStatus } } : o))
    );
    try {
      await fetch('/api/admin/orders/update-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: id, status: newStatus }),
      });
      toast.success(`Order status updated to ${newStatus} in database`);
    } catch (e) {
      toast.error('Failed to save status to database');
    }
  };

  const handleBulkStatusUpdate = async (ids: string[], newStatus: OrderRowItem['status']) => {
    setOrders((prev) =>
      prev.map((o) => (ids.includes(o.id) ? { ...o, status: newStatus, fullOrder: { ...o.fullOrder, status: newStatus } } : o))
    );
    for (const id of ids) {
      await fetch('/api/admin/orders/update-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId: id, status: newStatus }),
      });
    }
    toast.success(`Updated ${ids.length} orders to ${newStatus} in database`);
  };

  const handleExportCSV = (ids?: string[]) => {
    const exportItems = ids && ids.length > 0 ? orders.filter((o) => ids.includes(o.id)) : filtered;
    const headers = ['Order Number', 'Customer Name', 'Date', 'Items', 'Total (INR)', 'Status', 'Payment Status'];
    const rows = exportItems.map((o) => [
      `"${o.orderNumber}"`,
      `"${o.customerName}"`,
      `"${o.date}"`,
      `"${o.itemsSummary}"`,
      o.total,
      o.status,
      o.paymentStatus,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Biztech_Orders_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`Exported ${exportItems.length} orders to CSV`);
  };

  const columns: Column<OrderRowItem>[] = [
    {
      key: 'orderNumber',
      header: 'Order #',
      sortable: true,
      render: (_, row) => (
        <button
          onClick={() => setSelectedOrderDetail(row.fullOrder)}
          className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
        >
          {row.orderNumber}
        </button>
      ),
    },
    {
      key: 'customerName',
      header: 'Customer',
      sortable: true,
      render: (_, row) => (
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">{row.customerName}</p>
          <p className="text-[11px] font-mono text-gray-400">{row.customerPhoneMasked}</p>
        </div>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      sortable: true,
      render: (_, row) => <span className="text-xs text-gray-500">{row.date}</span>,
    },
    {
      key: 'itemsSummary',
      header: 'Items',
      render: (_, row) => <span className="text-xs text-gray-700 dark:text-gray-300 font-medium">{row.itemsSummary}</span>,
    },
    {
      key: 'total',
      header: 'Total Amount',
      sortable: true,
      render: (_, row) => (
        <span className="font-bold text-gray-900 dark:text-white">
          ₹{row.total.toLocaleString('en-IN')}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Order Status',
      render: (_, row) => (
        <select
          value={row.status}
          onChange={(e) => handleStatusChangeInline(row.id, e.target.value as any)}
          className="text-xs font-semibold py-1 px-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-1 focus:ring-blue-500"
        >
          <option value="PLACED">PLACED</option>
          <option value="CONFIRMED">CONFIRMED</option>
          <option value="PACKED">PACKED</option>
          <option value="SHIPPED">SHIPPED</option>
          <option value="DELIVERED">DELIVERED</option>
          <option value="CANCELLED">CANCELLED</option>
          <option value="REFUNDED">REFUNDED</option>
        </select>
      ),
    },
    {
      key: 'paymentStatus',
      header: 'Razorpay / Payment',
      sortable: true,
      render: (_, row) => {
        const pId = row.fullOrder.payment.razorpayPaymentId;
        const color =
          row.paymentStatus === 'PAID'
            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
            : row.paymentStatus === 'REFUNDED'
            ? 'bg-purple-100 text-purple-800 dark:bg-purple-950/40 dark:text-purple-300'
            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300';
        return (
          <div className="flex flex-col gap-0.5">
            <span className={`px-2 py-0.5 rounded text-[11px] font-bold w-fit ${color}`}>{row.paymentStatus}</span>
            {pId ? (
              <a
                href={`https://dashboard.razorpay.com/app/payments/${pId}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[10px] text-primary hover:underline font-mono flex items-center gap-0.5"
                title="Open in Razorpay Dashboard"
              >
                <span>{pId.slice(0, 11)}...</span>
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            ) : (
              <span className="text-[10px] text-gray-400 font-mono uppercase">{row.fullOrder.payment.method}</span>
            )}
          </div>
        );
      },
    },
    {
      key: 'videoCallDone',
      header: 'WhatsApp & Video',
      render: (_, row) => {
        const cleanPhone = (row.customerPhoneFull || row.customerPhoneMasked || '+918920829542').replace(/[^0-9]/g, '');
        const isDone = row.videoCallDone;
        return (
          <div className="flex items-center gap-1.5">
            <a
              href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                `*NEOATOM BIZTECH SOLUTIONS*\nHi ${row.customerName},\nRegarding your order #${row.orderNumber} (${row.itemsSummary}). Total: ₹${row.total.toLocaleString('en-IN')}.\nOur team is ready to connect with you for pre-dispatch inspection.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 transition-colors"
              title="Chat with Customer on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={async (e) => {
                e.stopPropagation();
                const next = !isDone;
                try {
                  await fetch('/api/admin/orders/video-call-status', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ orderId: row.id, videoCallDone: next }),
                  });
                  setOrders((prev) =>
                    prev.map((o) =>
                      o.id === row.id
                        ? { ...o, videoCallDone: next, fullOrder: { ...o.fullOrder, videoCallDone: next } }
                        : o
                    )
                  );
                  toast.success(next ? 'Video call marked DONE' : 'Video call marked PENDING');
                } catch {
                  toast.error('Failed to update status');
                }
              }}
              className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 transition-all ${
                isDone
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-300'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-300 hover:bg-amber-200'
              }`}
            >
              <Video className="w-3 h-3" />
              <span>{isDone ? 'DONE' : 'PENDING'}</span>
            </button>
          </div>
        );
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      className: 'text-right',
      render: (_, row) => (
        <button
          onClick={() => setSelectedOrderDetail(row.fullOrder)}
          className="px-2.5 py-1 text-xs font-semibold rounded bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-400 transition-colors flex items-center gap-1 ml-auto"
        >
          <Eye className="h-3.5 w-3.5" /> View
        </button>
      ),
    },
  ];

  const bulkActions: BulkAction[] = [
    {
      label: 'Mark Packed',
      icon: <CheckCircle2 className="h-3.5 w-3.5" />,
      onClick: (ids) => handleBulkStatusUpdate(ids, 'PACKED'),
    },
    {
      label: 'Mark Shipped',
      icon: <Truck className="h-3.5 w-3.5" />,
      onClick: (ids) => handleBulkStatusUpdate(ids, 'SHIPPED'),
    },
    {
      label: 'Export CSV',
      icon: <Download className="h-3.5 w-3.5" />,
      onClick: handleExportCSV,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <ShoppingCart className="h-6 w-6 text-blue-600" /> Orders Management
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Process customer orders, print shipping labels, assign courier AWBs, and issue GST tax invoices.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => fetchOrders(true)}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-xs font-semibold transition-colors shadow-sm"
            title="Sync latest orders from database"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-gray-500 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
            <span>{isRefreshing ? 'Syncing...' : 'Sync DB'}</span>
          </button>

          <button
            onClick={() => handleExportCSV()}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-xs font-semibold transition-colors shadow-sm"
          >
            <Download className="h-3.5 w-3.5 text-gray-500" />
            <span>Export Orders CSV</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm flex flex-wrap gap-4 items-center justify-between">
        <div className="flex items-center gap-3 flex-wrap">
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400 mr-2 font-medium">Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="PLACED">Placed</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="PACKED">Packed</option>
              <option value="SHIPPED">Shipped</option>
              <option value="DELIVERED">Delivered</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400 mr-2 font-medium">Payment:</span>
            <select
              value={filterPayment}
              onChange={(e) => setFilterPayment(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">All Payments</option>
              <option value="PAID">Paid</option>
              <option value="PENDING">Pending</option>
              <option value="REFUNDED">Refunded</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-gray-500">
          Showing <span className="font-bold text-gray-900 dark:text-white">{filtered.length}</span> orders
        </div>
      </div>

      {/* DataTable */}
      <DataTable
        columns={columns}
        data={filtered}
        bulkActions={bulkActions}
        pageSize={10}
        searchValue={searchQuery}
        onSearch={setSearchQuery}
        searchPlaceholder="Search order #, customer, or laptop item..."
      />

      {/* Order Detail Modal */}
      {selectedOrderDetail && (
        <OrderDetail
          order={selectedOrderDetail}
          onClose={() => setSelectedOrderDetail(null)}
          onUpdateStatus={(orderId, newStatus, reason) => {
            setOrders((prev) =>
              prev.map((o) =>
                o.id === orderId
                  ? { ...o, status: newStatus, fullOrder: { ...o.fullOrder, status: newStatus } }
                  : o
              )
            );
            setSelectedOrderDetail((prev) => (prev ? { ...prev, status: newStatus } : null));
          }}
          onUpdateTracking={(orderId, carrier, trNum) => {
            setOrders((prev) =>
              prev.map((o) =>
                o.id === orderId
                  ? {
                      ...o,
                      fullOrder: {
                        ...o.fullOrder,
                        tracking: { carrier, trackingNumber: trNum },
                      },
                    }
                  : o
              )
            );
          }}
        />
      )}
    </div>
  );
}
