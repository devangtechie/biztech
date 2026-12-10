'use client';

import React, { useState, useEffect } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';
import {
  Package, TrendingUp, ShoppingBag, AlertTriangle, DollarSign,
  Calendar, Users, Video, Plus, Eye, FileText, ArrowUpRight, ArrowDownRight, RefreshCw
} from 'lucide-react';

function StatCard({
  icon, label, value, color,
}: {
  icon: React.ReactNode; label: string; value: string; color: string;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 flex gap-4 items-start shadow-sm">
      <div className={`p-2.5 rounded-lg ${color} flex-shrink-0`}>{icon}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{label}</p>
        <p className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">{value}</p>
      </div>
    </div>
  );
}

function statusBadge(status: string) {
  const map: Record<string, string> = {
    Delivered: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
    Shipped: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
    Pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
    Confirmed: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
    Packed: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    Cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
    Refunded: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
    Paid: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${map[status] ?? 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}>
      {status}
    </span>
  );
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalLaptops: '...',
    inStockLaptops: '...',
    soldToday: '0',
    lowStockCount: '0',
    revenueThisMonth: '₹0',
    ordersToday: '0',
    ordersThisMonth: '0',
    pendingBulkEnquiries: '0',
  });

  const [revenueTimeline, setRevenueTimeline] = useState<{ day: string; revenue: number }[]>([]);
  const [orderStatus, setOrderStatus] = useState<{ name: string; value: number; color: string }[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [lowStock, setLowStock] = useState<any[]>([]);
  const [meetings, setMeetings] = useState<any[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setIsRefreshing(true);
      const res = await fetch('/api/admin/dashboard');
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          if (data.stats) {
            setStats({
              totalLaptops: String(data.stats.totalLaptops),
              inStockLaptops: String(data.stats.inStockLaptops),
              soldToday: String(data.stats.soldToday),
              lowStockCount: String(data.stats.lowStockCount),
              revenueThisMonth: String(data.stats.revenueThisMonth),
              ordersToday: String(data.stats.ordersToday),
              ordersThisMonth: String(data.stats.ordersThisMonth),
              pendingBulkEnquiries: String(data.stats.pendingBulkEnquiries),
            });
          }
          setRevenueTimeline(data.revenueData || []);
          setOrderStatus(data.orderStatusData || []);
          setOrders(data.recentOrders || []);
          setLowStock(data.lowStockAlerts || []);
          setMeetings(data.upcomingMeetings || []);
        }
      }
    } catch (e) {
      console.error('Failed to load dashboard data:', e);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const totalStatusOrders = orderStatus.reduce((sum, s) => sum + s.value, 0);

  return (
    <div className="space-y-6">
      {/* Header with Refresh */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Admin Operations Dashboard</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">Live Real-Time Data from Biztech Solutions Database</p>
        </div>
        <button
          onClick={fetchDashboardData}
          disabled={isRefreshing}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
          <span>{isRefreshing ? 'Refreshing...' : 'Live Sync'}</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={<Package className="h-5 w-5 text-blue-600" />} label="Total Laptops in Catalog" value={stats.totalLaptops} color="bg-blue-50 dark:bg-blue-900/30" />
        <StatCard icon={<Package className="h-5 w-5 text-green-600" />} label="Available in Stock" value={stats.inStockLaptops} color="bg-green-50 dark:bg-green-900/30" />
        <StatCard icon={<ShoppingBag className="h-5 w-5 text-indigo-600" />} label="Orders Placed Today" value={stats.soldToday} color="bg-indigo-50 dark:bg-indigo-900/30" />
        <StatCard icon={<AlertTriangle className="h-5 w-5 text-amber-600" />} label="Low Stock Models (<=2 left)" value={stats.lowStockCount} color="bg-amber-50 dark:bg-amber-900/30" />
        <StatCard icon={<DollarSign className="h-5 w-5 text-emerald-600" />} label="Revenue This Month" value={stats.revenueThisMonth} color="bg-emerald-50 dark:bg-emerald-900/30" />
        <StatCard icon={<ShoppingBag className="h-5 w-5 text-purple-600" />} label="New Orders Today" value={stats.ordersToday} color="bg-purple-50 dark:bg-purple-900/30" />
        <StatCard icon={<Calendar className="h-5 w-5 text-sky-600" />} label="Orders This Month" value={stats.ordersThisMonth} color="bg-sky-50 dark:bg-sky-900/30" />
        <StatCard icon={<Users className="h-5 w-5 text-rose-600" />} label="Bulk B2B Enquiries" value={stats.pendingBulkEnquiries} color="bg-rose-50 dark:bg-rose-900/30" />
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <a href="/admin/inventory" className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
          <Plus className="h-4 w-4" /> Manage Inventory ({stats.totalLaptops})
        </a>
        <a href="/admin/orders" className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors">
          <Eye className="h-4 w-4" /> View Orders Console
        </a>
        <a href="/admin/meetings" className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors">
          <Video className="h-4 w-4" /> Video Call Demos
        </a>
        <a href="/admin/content/banners" className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-sm font-medium transition-colors">
          <FileText className="h-4 w-4" /> Marquee Ticker Editor
        </a>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Line Chart */}
        <div className="xl:col-span-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Revenue Trend — Last 30 Days</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={revenueTimeline} margin={{ top: 2, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} interval={4} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: any) => [`₹${Number(v).toLocaleString('en-IN')}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Orders by Status Pie */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
          <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Orders Distribution</h2>
          {totalStatusOrders > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={orderStatus} cx="50%" cy="45%" outerRadius={70} dataKey="value" label={({ percent }: any) => `${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                  {orderStatus.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Legend iconType="circle" iconSize={8} formatter={(v) => <span className="text-xs text-gray-600 dark:text-gray-300">{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[220px] flex flex-col items-center justify-center text-gray-400 text-xs">
              <ShoppingBag className="w-8 h-8 text-gray-300 dark:text-gray-600 mb-2" />
              <p>No orders yet</p>
              <p className="text-[10px] text-gray-400 mt-1">Status chart will appear when customers place orders</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 dark:border-gray-700">
            <h2 className="text-base font-semibold text-gray-900 dark:text-white">Recent Real Orders</h2>
            <a href="/admin/orders" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">View all</a>
          </div>
          {orders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-700 text-left">
                    {['Order #', 'Customer', 'Date', 'Total', 'Status', 'Payment'].map((h) => (
                      <th key={h} className="px-4 py-2.5 text-xs font-semibold text-gray-600 dark:text-gray-300">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-4 py-2.5 font-mono text-blue-600 dark:text-blue-400 text-xs">{order.id}</td>
                      <td className="px-4 py-2.5 text-gray-700 dark:text-gray-200">{order.customer}</td>
                      <td className="px-4 py-2.5 text-gray-500 dark:text-gray-400 text-xs">{order.date}</td>
                      <td className="px-4 py-2.5 font-medium text-gray-900 dark:text-white">{order.total}</td>
                      <td className="px-4 py-2.5">{statusBadge(order.status)}</td>
                      <td className="px-4 py-2.5">{statusBadge(order.payment)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-12 text-center text-gray-400 text-xs">
              <ShoppingBag className="w-8 h-8 text-gray-300 dark:text-gray-600 mx-auto mb-2" />
              <p className="font-semibold text-gray-600 dark:text-gray-300">No customer orders placed yet</p>
              <p className="mt-1">Real-time orders will display here automatically when buyers checkout.</p>
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="space-y-4">
          {/* Low Stock Alerts */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-500" /> Low Stock Models
              </h3>
            </div>
            {lowStock.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {lowStock.map((item) => (
                  <div key={item.sku} className="px-4 py-3 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">{item.model}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{item.sku} · Grade {item.grade}</p>
                    </div>
                    <span className="flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300">
                      {item.available} left
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-gray-400">
                All inventory is well stocked.
              </div>
            )}
          </div>

          {/* Upcoming Video Demo Meetings */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Video className="h-4 w-4 text-blue-500" /> Video Demo Appointments
              </h3>
              <a href="/admin/meetings" className="text-xs text-blue-600 dark:text-blue-400 hover:underline">Manage</a>
            </div>
            {meetings.length > 0 ? (
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {meetings.map((m, i) => (
                  <div key={i} className="px-4 py-3">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{m.customer}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">{m.laptop}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Staff: {m.staff}</p>
                      </div>
                      <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">{m.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-6 text-center text-xs text-gray-400">
                No video appointments scheduled right now.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
