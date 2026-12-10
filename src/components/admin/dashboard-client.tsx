"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
} from "recharts";
import {
  Package,
  ShoppingBag,
  AlertTriangle,
  DollarSign,
  Calendar,
  Users,
  Video,
  Plus,
  Eye,
  FileText,
  ArrowUpRight,
  TrendingUp,
} from "lucide-react";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down";
  color: string;
}

function StatCard({ icon, label, value, change, changeType, color }: StatCardProps) {
  return (
    <div className="bg-[#0B1220] border border-slate-800 rounded-2xl p-5 flex gap-4 items-start shadow-sm hover:border-slate-700 transition-colors">
      <div className={`p-2.5 rounded-xl ${color} shrink-0`}>{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-slate-400 truncate">{label}</p>
        <p className="text-2xl font-black text-white mt-0.5 tracking-tight">{value}</p>
        {change && (
          <p
            className={`flex items-center gap-1 text-[11px] font-bold mt-1 ${
              changeType === "up" ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            <ArrowUpRight className="h-3 w-3" />
            {change} vs last period
          </p>
        )}
      </div>
    </div>
  );
}

function statusBadge(status: string) {
  const map: Record<string, string> = {
    DELIVERED: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",
    Delivered: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",
    SHIPPED: "bg-blue-500/10 text-blue-400 border border-blue-500/30",
    Shipped: "bg-blue-500/10 text-blue-400 border border-blue-500/30",
    PENDING: "bg-amber-500/10 text-amber-400 border border-amber-500/30",
    Pending: "bg-amber-500/10 text-amber-400 border border-amber-500/30",
    PROCESSING: "bg-sky-500/10 text-sky-400 border border-sky-500/30",
    Processing: "bg-sky-500/10 text-sky-400 border border-sky-500/30",
    CANCELLED: "bg-rose-500/10 text-rose-400 border border-rose-500/30",
    Cancelled: "bg-rose-500/10 text-rose-400 border border-rose-500/30",
    REFUNDED: "bg-purple-500/10 text-purple-400 border border-purple-500/30",
    Refunded: "bg-purple-500/10 text-purple-400 border border-purple-500/30",
    PAID: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",
    Paid: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",
  };
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
        map[status] ?? "bg-slate-800 text-slate-300"
      }`}
    >
      {status}
    </span>
  );
}

interface DashboardClientProps {
  stats: {
    totalLaptops: number;
    inStockLaptops: number;
    soldToday: number;
    lowStockCount: number;
    revenueThisMonth: string;
    ordersToday: number;
    ordersThisMonth: number;
    pendingBulkEnquiries: number;
  };
  revenueData: { day: string; revenue: number }[];
  orderStatusData: { name: string; value: number; color: string }[];
  topLaptopsData: { model: string; sold: number }[];
  recentOrders: {
    id: string;
    customer: string;
    date: string;
    total: string;
    status: string;
    payment: string;
  }[];
  lowStockAlerts: {
    sku: string;
    model: string;
    available: number;
    grade: string;
  }[];
  upcomingMeetings: {
    customer: string;
    laptop: string;
    time: string;
    staff: string;
  }[];
}

export function DashboardClient({
  stats,
  revenueData,
  orderStatusData,
  topLaptopsData,
  recentOrders,
  lowStockAlerts,
  upcomingMeetings,
}: DashboardClientProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-6">
      {/* 8 Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          icon={<Package className="h-5 w-5 text-blue-400" />}
          label="Total Laptops Catalog"
          value={stats.totalLaptops}
          change="+14"
          changeType="up"
          color="bg-blue-500/10"
        />
        <StatCard
          icon={<Package className="h-5 w-5 text-emerald-400" />}
          label="In Stock (Ready to Ship)"
          value={stats.inStockLaptops}
          color="bg-emerald-500/10"
        />
        <StatCard
          icon={<ShoppingBag className="h-5 w-5 text-indigo-400" />}
          label="Units Sold Today"
          value={stats.soldToday}
          change="+3"
          changeType="up"
          color="bg-indigo-500/10"
        />
        <StatCard
          icon={<AlertTriangle className="h-5 w-5 text-amber-400" />}
          label="Low Stock Alerts (≤2 left)"
          value={stats.lowStockCount}
          color="bg-amber-500/10"
        />
        <StatCard
          icon={<DollarSign className="h-5 w-5 text-emerald-400" />}
          label="Revenue This Month"
          value={stats.revenueThisMonth}
          change="+24%"
          changeType="up"
          color="bg-emerald-500/10"
        />
        <StatCard
          icon={<ShoppingBag className="h-5 w-5 text-purple-400" />}
          label="Orders Today"
          value={stats.ordersToday}
          change="+5"
          changeType="up"
          color="bg-purple-500/10"
        />
        <StatCard
          icon={<Calendar className="h-5 w-5 text-sky-400" />}
          label="Orders This Month"
          value={stats.ordersThisMonth}
          change="+18"
          changeType="up"
          color="bg-sky-500/10"
        />
        <StatCard
          icon={<Users className="h-5 w-5 text-rose-400" />}
          label="Pending Sell / Bulk Requests"
          value={stats.pendingBulkEnquiries}
          color="bg-rose-500/10"
        />
      </div>

      {/* Quick Action Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/admin/inventory"
          className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-emerald-950/40 hover:scale-105"
        >
          <Plus className="h-4 w-4" /> Add Laptop to Inventory
        </Link>
        <Link
          href="/admin/orders"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#0B1220] border border-slate-800 hover:bg-slate-800 text-slate-200 rounded-xl text-xs font-bold transition-colors"
        >
          <Eye className="h-4 w-4" /> View Orders &amp; Invoices
        </Link>
        <Link
          href="/admin/content"
          className="flex items-center gap-2 px-4 py-2.5 bg-[#0B1220] border border-slate-800 hover:bg-slate-800 text-slate-200 rounded-xl text-xs font-bold transition-colors"
        >
          <FileText className="h-4 w-4" /> Manage Blogs &amp; Reviews
        </Link>
      </div>

      {/* Interactive Charts Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Line Chart (Last 30 Days) */}
        <div className="xl:col-span-2 bg-[#0B1220] border border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Revenue Trajectory — Last 30 Days
              </h2>
              <p className="text-[11px] text-slate-400">Prepaid &amp; COD retail dispatch metrics</p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-400 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              Live INR
            </span>
          </div>

          <div className="w-full h-[220px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#94A3B8" }} tickLine={false} interval={3} />
                  <YAxis
                    tick={{ fontSize: 10, fill: "#94A3B8" }}
                    tickLine={false}
                    tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: "#0F172A", borderColor: "#334155", borderRadius: "12px", fontSize: "12px" }}
                    formatter={(v: any) => [`₹${Number(v).toLocaleString("en-IN")}`, "Revenue"]}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2.5} dot={false} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full bg-slate-900/40 rounded-xl animate-pulse" />
            )}
          </div>
        </div>

        {/* Orders by Status Pie Chart */}
        <div className="bg-[#0B1220] border border-slate-800 rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-bold text-white mb-2">Orders Distribution</h2>
          <p className="text-[11px] text-slate-400 mb-4">Breakdown by current fulfillment stage</p>

          <div className="w-full h-[210px]">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={orderStatusData}
                    cx="50%"
                    cy="45%"
                    outerRadius={68}
                    dataKey="value"
                    label={({ percent }: any) => `${((percent ?? 0) * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {orderStatusData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Legend
                    iconType="circle"
                    iconSize={8}
                    formatter={(v) => <span className="text-xs text-slate-300">{v}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full bg-slate-900/40 rounded-xl animate-pulse" />
            )}
          </div>
        </div>
      </div>

      {/* Top Laptops Bar Chart */}
      <div className="bg-[#0B1220] border border-slate-800 rounded-2xl p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-bold text-white">Top 5 Selling Laptop Models</h2>
          <span className="text-[11px] text-slate-400">High-demand business configurations</span>
        </div>

        <div className="w-full h-[180px]">
          {mounted ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topLaptopsData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#1E293B" />
                <XAxis type="number" tick={{ fontSize: 10, fill: "#94A3B8" }} tickLine={false} />
                <YAxis type="category" dataKey="model" tick={{ fontSize: 11, fill: "#CBD5E1" }} tickLine={false} width={150} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#0F172A", borderColor: "#334155", borderRadius: "12px", fontSize: "12px" }}
                  formatter={(v: any) => [v, "Units Sold"]}
                />
                <Bar dataKey="sold" fill="#3B82F6" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="w-full h-full bg-slate-900/40 rounded-xl animate-pulse" />
          )}
        </div>
      </div>

      {/* Bottom Grid: Recent Orders + Low Stock Alerts + Live Meetings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-[#0B1220] border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <div>
              <h2 className="text-sm font-bold text-white">Recent Customer Orders</h2>
              <p className="text-[11px] text-slate-400">Live order queue with Razorpay tracking</p>
            </div>
            <Link href="/admin/orders" className="text-xs text-emerald-400 hover:text-emerald-300 font-bold">
              View all orders &rarr;
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-slate-900/80 text-left border-b border-slate-800">
                  {["Order #", "Customer", "Date", "Total", "Status", "Payment"].map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold text-slate-400">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {recentOrders.length > 0 ? (
                  recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-850 transition-colors">
                      <td className="px-4 py-3 font-mono font-bold text-emerald-400">{order.id}</td>
                      <td className="px-4 py-3 text-slate-200 font-medium">{order.customer}</td>
                      <td className="px-4 py-3 text-slate-400">{order.date}</td>
                      <td className="px-4 py-3 font-bold text-white">{order.total}</td>
                      <td className="px-4 py-3">{statusBadge(order.status)}</td>
                      <td className="px-4 py-3">{statusBadge(order.payment)}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center text-slate-500">
                      No orders yet recorded.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Low Stock Alerts + Today's Meetings */}
        <div className="space-y-6">
          {/* Low Stock Alerts */}
          <div className="bg-[#0B1220] border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
              <h3 className="text-xs font-bold text-white flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                Low Stock Threshold (≤2)
              </h3>
            </div>
            <div className="divide-y divide-slate-800/60">
              {lowStockAlerts.length > 0 ? (
                lowStockAlerts.map((item) => (
                  <div key={item.sku} className="px-5 py-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-slate-200 truncate">{item.model}</p>
                      <p className="text-[10px] text-slate-400">
                        SKU: {item.sku} • Grade {item.grade}
                      </p>
                    </div>
                    <span className="shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-rose-500/10 text-rose-400 border border-rose-500/30">
                      {item.available} left
                    </span>
                  </div>
                ))
              ) : (
                <div className="px-5 py-4 text-xs text-slate-500 text-center">
                  All active models have healthy inventory.
                </div>
              )}
            </div>
          </div>

          {/* Today's Video Meetings */}
          <div className="bg-[#0B1220] border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
              <h3 className="text-xs font-bold text-white flex items-center gap-2">
                <Video className="h-4 w-4 text-emerald-400" />
                Scheduled Live Video Inspections
              </h3>
            </div>
            <div className="divide-y divide-slate-800/60">
              {upcomingMeetings.length > 0 ? (
                upcomingMeetings.map((m, i) => (
                  <div key={i} className="px-5 py-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-slate-200">{m.customer}</p>
                      <p className="text-[10px] text-slate-400">{m.laptop}</p>
                      <p className="text-[10px] text-emerald-400">Tech Assigned: {m.staff}</p>
                    </div>
                    <span className="text-[11px] font-mono font-bold text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-lg">
                      {m.time}
                    </span>
                  </div>
                ))
              ) : (
                <div className="px-5 py-4 text-xs text-slate-500 text-center">
                  No upcoming meetings pending for today.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
