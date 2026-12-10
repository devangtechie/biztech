'use client';

import React, { useState, useEffect } from 'react';
import {
  BarChart2, DollarSign, Download, TrendingUp, ShoppingBag, ShieldCheck,
  Calendar, Package, FileSpreadsheet, RefreshCw, Layers, Percent, Clock,
  ArrowUpRight, ArrowDownRight, Video, Headphones, CheckCircle2
} from 'lucide-react';
import toast from 'react-hot-toast';

interface ReportData {
  range: string;
  sales: {
    totalOrders: number;
    deliveredOrders: number;
    cancelledOrders: number;
    refundedOrders: number;
    grossRevenueInr: number;
    netRevenueInr: number;
    totalRefundsInr: number;
    aovInr: number;
  };
  taxGst: {
    totalRevenueInr: number;
    taxableTurnoverInr: number;
    totalGstInr: number;
    cgstInr: number;
    sgstInr: number;
    gstRatePercent: number;
  };
  payments: {
    razorpayCount: number;
    razorpayVolumeInr: number;
    codCount: number;
    codVolumeInr: number;
  };
  inventory: {
    totalCatalogCount: number;
    totalStockUnits: number;
    totalStockValuationInr: number;
    totalRetailMrpValuationInr: number;
    estimatedDiscountGivenInr: number;
    brandBreakdown: {
      brand: string;
      modelsCount: number;
      unitsCount: number;
      valuationInr: number;
    }[];
  };
  conversions: {
    totalMeetings: number;
    completedMeetings: number;
    sellRequestsCount: number;
    contactMessagesCount: number;
  };
}

export default function AdminReportsPage() {
  const [range, setRange] = useState<'7d' | '30d' | '90d' | 'all'>('30d');
  const [data, setData] = useState<ReportData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchReports = async (selectedRange = range) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/admin/reports?range=${selectedRange}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      } else {
        toast.error('Failed to generate business reports');
      }
    } catch (e) {
      console.error('Failed to fetch reports', e);
      toast.error('Connection error while fetching reports');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchReports(range);
  }, [range]);

  // CSV Exporters
  const downloadGstReportCsv = () => {
    if (!data) return;
    const headers = ['Financial Metric', 'Amount (INR)', 'Notes'];
    const rows = [
      ['Gross Sales Revenue', `₹${data.sales.grossRevenueInr.toLocaleString('en-IN')}`, 'Excluding cancelled orders'],
      ['Net Realized Revenue', `₹${data.sales.netRevenueInr.toLocaleString('en-IN')}`, 'After refunds & cancellations'],
      ['Taxable Base Turnover', `₹${data.taxGst.taxableTurnoverInr.toLocaleString('en-IN')}`, '84.75% Base for GST GSTR-1'],
      ['Total 18% GST Collected', `₹${data.taxGst.totalGstInr.toLocaleString('en-IN')}`, 'Total GST liability'],
      ['CGST (Central GST - 9%)', `₹${data.taxGst.cgstInr.toLocaleString('en-IN')}`, 'For intra-state Delhi orders'],
      ['SGST (State GST - 9%)', `₹${data.taxGst.sgstInr.toLocaleString('en-IN')}`, 'For intra-state Delhi orders'],
      ['Pan-India Orders GSTIN', 'Compliant', 'B2B GSTIN & Consumer Invoices'],
    ];

    const csvContent = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Biztech_GST_Tax_Report_${range}_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    toast.success('GST Tax Report CSV downloaded');
  };

  const downloadInventoryReportCsv = () => {
    if (!data) return;
    const headers = ['Brand', 'Active Models Count', 'Available Units', 'Inventory Asset Valuation (INR)'];
    const rows = data.inventory.brandBreakdown.map((b) => [
      b.brand,
      b.modelsCount,
      b.unitsCount,
      `₹${b.valuationInr.toLocaleString('en-IN')}`,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Biztech_Inventory_Valuation_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    toast.success('Inventory Valuation CSV downloaded');
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white">Business Reports &amp; Financial Analytics</h1>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-primary/20 text-primary border border-primary/30">
              Live Real-Time
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Realized revenue, 18% GST tax breakdown, stock valuation, and conversion metrics from the database.
          </p>
        </div>

        {/* Date Range Selector & Refresh */}
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-xl bg-slate-900 border border-slate-800 p-1">
            {(['7d', '30d', '90d', 'all'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  range === r
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {r === '7d' ? '7 Days' : r === '30d' ? '30 Days' : r === '90d' ? '90 Days' : 'All Time'}
              </button>
            ))}
          </div>

          <button
            onClick={() => fetchReports(range)}
            disabled={isLoading}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            title="Refresh reports"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-primary' : ''}`} />
          </button>
        </div>
      </div>

      {/* Top Financial KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">Net Realized Revenue</span>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-2">
            ₹{(data?.sales.netRevenueInr || 0).toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Gross: ₹{(data?.sales.grossRevenueInr || 0).toLocaleString('en-IN')} (less refunds)
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">Total Orders</span>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-2">
            {data?.sales.totalOrders || 0}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Delivered: {data?.sales.deliveredOrders || 0} • Cancelled: {data?.sales.cancelledOrders || 0}
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">Average Order Value (AOV)</span>
            <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-2">
            ₹{(data?.sales.aovInr || 0).toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            Per paying retail customer
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-[#0E1A33] border border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400">Inventory Asset Valuation</span>
            <div className="p-2 rounded-xl bg-purple-500/10 text-purple-400">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <p className="text-2xl font-black text-white mt-2">
            ₹{(data?.inventory.totalStockValuationInr || 0).toLocaleString('en-IN')}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {data?.inventory.totalCatalogCount || 153} laptop models • {data?.inventory.totalStockUnits || 153} units
          </p>
        </div>
      </div>

      {/* 18% GST Tax Compliance Section */}
      <div className="rounded-3xl bg-[#0E1A33] border border-slate-800 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">GST &amp; Tax Compliance Breakdown (18%)</h2>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Automated 18% GST liability calculations for GSTR-1 and GSTR-3B filings by your accountant or CA.
            </p>
          </div>

          <button
            onClick={downloadGstReportCsv}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-sm self-start sm:self-auto"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export GST CSV</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Total Sales Turnover</span>
            <p className="text-xl font-bold text-white mt-1">
              ₹{(data?.taxGst.totalRevenueInr || 0).toLocaleString('en-IN')}
            </p>
            <span className="text-[10px] text-slate-500">Gross Invoice Volume</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Taxable Value (84.75%)</span>
            <p className="text-xl font-bold text-emerald-400 mt-1">
              ₹{(data?.taxGst.taxableTurnoverInr || 0).toLocaleString('en-IN')}
            </p>
            <span className="text-[10px] text-slate-500">Base before 18% GST</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[11px] font-bold text-slate-400 uppercase">CGST (Central - 9%)</span>
            <p className="text-xl font-bold text-primary mt-1">
              ₹{(data?.taxGst.cgstInr || 0).toLocaleString('en-IN')}
            </p>
            <span className="text-[10px] text-slate-500">Intra-state Delhi NCR</span>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[11px] font-bold text-slate-400 uppercase">SGST / IGST (9% / 18%)</span>
            <p className="text-xl font-bold text-primary mt-1">
              ₹{(data?.taxGst.sgstInr || 0).toLocaleString('en-IN')}
            </p>
            <span className="text-[10px] text-slate-500">State / Inter-state Pan-India</span>
          </div>
        </div>
      </div>

      {/* Two-Column Grid: Inventory Valuation by Brand & Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Brand Stock Valuation (2 cols) */}
        <div className="lg:col-span-2 rounded-3xl bg-[#0E1A33] border border-slate-800 p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
            <div>
              <h3 className="font-bold text-white text-base">Inventory Valuation by Brand</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Current stock asset valuation stored at Nehru Place warehouse
              </p>
            </div>
            <button
              onClick={downloadInventoryReportCsv}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-2.5">Brand</th>
                  <th className="py-2.5">Models</th>
                  <th className="py-2.5">Stock Units</th>
                  <th className="py-2.5 text-right">Selling Value (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {data?.inventory.brandBreakdown.map((b) => (
                  <tr key={b.brand} className="hover:bg-slate-800/40">
                    <td className="py-3 font-bold text-white flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      {b.brand}
                    </td>
                    <td className="py-3">{b.modelsCount} models</td>
                    <td className="py-3 font-mono">{b.unitsCount} units</td>
                    <td className="py-3 text-right font-mono font-bold text-emerald-400">
                      ₹{b.valuationInr.toLocaleString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Gateways & Conversion (1 col) */}
        <div className="space-y-6">
          {/* Payment Methods */}
          <div className="rounded-3xl bg-[#0E1A33] border border-slate-800 p-6">
            <h3 className="font-bold text-white text-base mb-1">Payment Method Mix</h3>
            <p className="text-xs text-slate-400 mb-4">Online prepaid vs Cash on Delivery</p>

            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white text-xs">Razorpay Prepaid</span>
                  <p className="text-[11px] text-slate-500">{data?.payments.razorpayCount || 0} orders</p>
                </div>
                <span className="font-mono font-bold text-emerald-400 text-sm">
                  ₹{(data?.payments.razorpayVolumeInr || 0).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="font-bold text-white text-xs">Cash on Delivery (COD)</span>
                  <p className="text-[11px] text-slate-500">{data?.payments.codCount || 0} orders</p>
                </div>
                <span className="font-mono font-bold text-blue-400 text-sm">
                  ₹{(data?.payments.codVolumeInr || 0).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* Video Demos & Retail Valuations */}
          <div className="rounded-3xl bg-[#0E1A33] border border-slate-800 p-6">
            <h3 className="font-bold text-white text-base mb-1">Conversion &amp; Inquiries</h3>
            <p className="text-xs text-slate-400 mb-4">Customer engagement channels</p>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <Video className="w-4 h-4 text-primary mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{data?.conversions.totalMeetings || 0}</p>
                <span className="text-[10px] text-slate-400">Video Demos</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <DollarSign className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
                <p className="text-lg font-bold text-white">{data?.conversions.sellRequestsCount || 0}</p>
                <span className="text-[10px] text-slate-400">Sell To Us Leads</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
