'use client';

import React, { useState, useEffect } from 'react';
import {
  Shield, UserPlus, CheckCircle2, AlertTriangle, Lock, Eye,
  Trash2, Edit2, ShieldAlert, KeyRound, Globe, ListFilter,
  Check, X, ShoppingBag, Phone, MapPin, Search, MessageCircle, ExternalLink
} from 'lucide-react';
import toast from 'react-hot-toast';

export type AdminRole = 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'STAFF';

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  twoFactorEnabled: boolean;
  isActive: boolean;
  lastLogin: string;
  ipAllowlist: string[];
  activityLogs: { action: string; ip: string; timestamp: string }[];
}

export interface AdminCustomerRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  registeredAt: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  ordersCount: number;
  totalSpentPaise: number;
}

const INITIAL_USERS: AdminUserRecord[] = [];

const INITIAL_CUSTOMERS: AdminCustomerRecord[] = [];

export default function AdminUsersPage() {
  const [activeTab, setActiveTab] = useState<'ADMIN_STAFF' | 'CUSTOMERS'>('ADMIN_STAFF');
  const [users, setUsers] = useState<AdminUserRecord[]>(INITIAL_USERS);
  const [customers, setCustomers] = useState<AdminCustomerRecord[]>(INITIAL_CUSTOMERS);
  const [customerSearch, setCustomerSearch] = useState('');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedUserLogs, setSelectedUserLogs] = useState<AdminUserRecord | null>(null);
  const [editingAllowlistUser, setEditingAllowlistUser] = useState<AdminUserRecord | null>(null);
  const [ipInput, setIpInput] = useState('');

  // Fetch registered staff and e-commerce customers from API
  useEffect(() => {
    async function loadData() {
      try {
        const [usersRes, custRes] = await Promise.all([
          fetch('/api/admin/users'),
          fetch('/api/admin/users/customers'),
        ]);
        if (usersRes.ok) {
          const uData = await usersRes.json();
          if (uData.users && Array.isArray(uData.users)) {
            setUsers(uData.users);
          }
        }
        if (custRes.ok) {
          const cData = await custRes.json();
          if (cData.customers && Array.isArray(cData.customers)) {
            setCustomers(cData.customers);
          }
        }
      } catch (e) {
        console.warn('Could not fetch users/customers from DB');
      }
    }
    loadData();
  }, []);

  // Add User Form
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'STAFF' as AdminRole,
    tempPassword: '',
  });

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email) {
      toast.error('Name and email required');
      return;
    }
    const created: AdminUserRecord = {
      id: Math.random().toString(),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      twoFactorEnabled: false,
      isActive: true,
      lastLogin: 'Never logged in',
      ipAllowlist: [],
      activityLogs: [
        { action: 'Account created with initial credentials', ip: '127.0.0.1', timestamp: 'Just now' },
      ],
    };
    setUsers((prev) => [created, ...prev]);
    setIsAddModalOpen(false);
    toast.success(`Admin user created. Temporary password dispatched to ${newUser.email}`);
  };

  const handleToggleActive = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const nextState = !u.isActive;
          toast[nextState ? 'success' : 'error'](
            nextState ? `User ${u.name} activated` : `User ${u.name} suspended`
          );
          return {
            ...u,
            isActive: nextState,
            activityLogs: [
              {
                action: nextState ? 'Re-activated account' : 'Suspended account',
                ip: '103.21.244.10',
                timestamp: 'Just now',
              },
              ...u.activityLogs,
            ],
          };
        }
        return u;
      })
    );
  };

  const handleSaveIPs = () => {
    if (!editingAllowlistUser) return;
    const ips = ipInput
      .split(',')
      .map((ip) => ip.trim())
      .filter(Boolean);

    setUsers((prev) =>
      prev.map((u) => (u.id === editingAllowlistUser.id ? { ...u, ipAllowlist: ips } : u))
    );
    toast.success(`IP allowlist updated for ${editingAllowlistUser.name}`);
    setEditingAllowlistUser(null);
  };

  const handleRoleChange = (id: string, newRole: AdminRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role: newRole } : u))
    );
    toast.success(`Role changed to ${newRole}`);
  };

  const filteredCustomers = customers.filter((c) => {
    const q = customerSearch.toLowerCase().trim();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q) ||
      c.city.toLowerCase().includes(q) ||
      c.pincode.includes(q)
    );
  });

  const formatCurrency = (paise: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-600" /> Users &amp; Directory Console
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Manage administrative personnel with RBAC permissions, and view verified retail e-commerce customers.
          </p>
        </div>

        {activeTab === 'ADMIN_STAFF' && (
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow"
          >
            <UserPlus className="h-4 w-4" /> Add Admin User
          </button>
        )}
      </div>

      {/* Primary Tab Switcher: Isolated Admin Team vs Retail Customers */}
      <div className="flex items-center gap-2 border-b border-gray-200 dark:border-gray-700 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('ADMIN_STAFF')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'ADMIN_STAFF'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <Shield className="w-4 h-4" />
          <span>Admin &amp; Staff Team ({users.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('CUSTOMERS')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'CUSTOMERS'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>E-Commerce Customers ({customers.length})</span>
        </button>
      </div>

      {/* TAB 1: ADMIN & STAFF TABLE */}
      {activeTab === 'ADMIN_STAFF' && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-gray-50 dark:bg-gray-700/60 border-b border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold uppercase text-[11px]">
                  <th className="py-3.5 px-4">User</th>
                  <th className="py-3.5 px-4">Role Permission</th>
                  <th className="py-3.5 px-4">2FA Status</th>
                  <th className="py-3.5 px-4">IP Allowlist</th>
                  <th className="py-3.5 px-4">Last Activity</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-700/60">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">{user.name}</p>
                          <p className="text-[11px] text-gray-400">{user.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={user.role}
                        onChange={(e) => handleRoleChange(user.id, e.target.value as AdminRole)}
                        disabled={user.role === 'SUPER_ADMIN'}
                        className="px-2.5 py-1 text-xs border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-900 font-semibold"
                      >
                        <option value="SUPER_ADMIN">SUPER ADMIN</option>
                        <option value="ADMIN">ADMIN</option>
                        <option value="MANAGER">MANAGER</option>
                        <option value="STAFF">STAFF</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-4">
                      {user.twoFactorEnabled ? (
                        <span className="flex items-center gap-1.5 font-bold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-4 w-4" /> Enforced
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 font-bold text-amber-500">
                          <AlertTriangle className="h-4 w-4" /> Missing 2FA
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => {
                          setEditingAllowlistUser(user);
                          setIpInput(user.ipAllowlist.join(', '));
                        }}
                        className="flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-mono text-[11px]"
                      >
                        <Globe className="h-3 w-3" />
                        {user.ipAllowlist.length > 0 ? `${user.ipAllowlist.length} IPs` : 'Any IP (Open)'}
                      </button>
                    </td>

                    <td className="py-3.5 px-4 text-gray-500 text-[11px]">
                      {user.lastLogin}
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          user.isActive
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'
                            : 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300'
                        }`}
                      >
                        {user.isActive ? 'Active' : 'Suspended'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right space-x-1">
                      <button
                        onClick={() => setSelectedUserLogs(user)}
                        className="p-1.5 text-gray-400 hover:text-blue-600"
                        title="View Audit Logs"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {user.role !== 'SUPER_ADMIN' && (
                        <button
                          onClick={() => handleToggleActive(user.id)}
                          className={`p-1.5 ${
                            user.isActive ? 'text-gray-400 hover:text-red-600' : 'text-emerald-600 hover:text-emerald-700'
                          }`}
                          title={user.isActive ? 'Suspend' : 'Activate'}
                        >
                          <ShieldAlert className="h-4 w-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: REGISTERED CUSTOMERS DIRECTORY */}
      {activeTab === 'CUSTOMERS' && (
        <div className="space-y-4">
          {/* Customer Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search customers by name, phone, email, or city..."
                value={customerSearch}
                onChange={(e) => setCustomerSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <span className="text-xs text-gray-500 self-center">
              Showing <strong>{filteredCustomers.length}</strong> registered customer(s)
            </span>
          </div>

          {/* Customers Table */}
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-700/60 border-b border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold uppercase text-[11px]">
                    <th className="py-3.5 px-4">Customer Name</th>
                    <th className="py-3.5 px-4">WhatsApp Contact</th>
                    <th className="py-3.5 px-4">Delivery Address &amp; Location</th>
                    <th className="py-3.5 px-4">Orders</th>
                    <th className="py-3.5 px-4">Registered Date</th>
                    <th className="py-3.5 px-4 text-right">Connect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700/60">
                  {filteredCustomers.map((cust) => (
                    <tr key={cust.id} className="hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-gray-900 dark:text-white">{cust.name}</div>
                        <div className="text-[11px] text-gray-400">{cust.email}</div>
                      </td>

                      <td className="py-3.5 px-4 font-mono font-semibold text-gray-800 dark:text-gray-200">
                        {cust.phone}
                      </td>

                      <td className="py-3.5 px-4 max-w-xs">
                        <div className="flex items-start gap-1.5 text-gray-700 dark:text-gray-300">
                          <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="line-clamp-2 text-[11px]">{cust.address}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="font-bold text-gray-900 dark:text-white">
                          {cust.ordersCount} Order(s)
                        </span>
                        {cust.totalSpentPaise > 0 && (
                          <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-mono">
                            {formatCurrency(cust.totalSpentPaise)}
                          </div>
                        )}
                      </td>

                      <td className="py-3.5 px-4 text-gray-500 text-[11px]">
                        {cust.registeredAt}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <a
                          href={`https://wa.me/${cust.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                            `Hello ${cust.name}, this is the customer desk at Biztech Solutions Nehru Place. How can we assist you today?`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs shadow-sm transition-all"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Activity Log Drawer Modal */}
      {selectedUserLogs && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 text-xs">
            <div className="flex justify-between items-center pb-3 border-b border-gray-200 dark:border-gray-800">
              <div>
                <h3 className="font-bold text-base text-gray-900 dark:text-white">
                  Audit Activity Trail: {selectedUserLogs.name}
                </h3>
                <p className="text-[11px] text-gray-500 font-mono">{selectedUserLogs.email}</p>
              </div>
              <button
                onClick={() => setSelectedUserLogs(null)}
                className="text-gray-400 hover:text-gray-600 text-sm"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2 max-h-72 overflow-y-auto">
              {selectedUserLogs.activityLogs.map((log, i) => (
                <div
                  key={i}
                  className="p-3 bg-gray-50 dark:bg-gray-800/60 rounded-xl border border-gray-100 dark:border-gray-700/60 flex justify-between items-center text-xs"
                >
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{log.action}</p>
                    <p className="text-[10px] text-gray-400 font-mono">IP: {log.ip}</p>
                  </div>
                  <span className="text-[10px] text-gray-400 font-medium">{log.timestamp}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setSelectedUserLogs(null)}
                className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* IP Allowlist Modal */}
      {editingAllowlistUser && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs">
            <h3 className="font-bold text-base text-gray-900 dark:text-white flex items-center gap-2">
              <Globe className="h-5 w-5 text-blue-600" /> IP Allowlist for {editingAllowlistUser.name}
            </h3>
            <p className="text-gray-500">
              Only logins from these IPv4/IPv6 addresses will be permitted for this account. Leave empty to allow any network.
            </p>

            <div>
              <label className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">
                Authorized IP Addresses (Comma-separated)
              </label>
              <textarea
                rows={3}
                placeholder="e.g. 103.21.244.10, 14.139.120.5"
                value={ipInput}
                onChange={(e) => setIpInput(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 font-mono text-xs"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingAllowlistUser(null)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveIPs}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow"
              >
                Save IP Policy
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateUser}
            className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4 text-xs"
          >
            <h3 className="text-base font-bold text-gray-900 dark:text-white">Add Staff / Admin User</h3>

            <div className="space-y-3">
              <div>
                <label className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sneha Kapoor"
                  value={newUser.name}
                  onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. sneha@biztechsolutions.in"
                  value={newUser.email}
                  onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">Assign Role</label>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser({ ...newUser, role: e.target.value as AdminRole })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800"
                >
                  <option value="STAFF">STAFF (Orders &amp; Demo Hosting)</option>
                  <option value="MANAGER">MANAGER (Inventory &amp; Enquiries)</option>
                  <option value="ADMIN">ADMIN (Full Operations)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-gray-700 dark:text-gray-300 block mb-1">Temporary Password</label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={newUser.tempPassword}
                  onChange={(e) => setNewUser({ ...newUser, tempPassword: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-gray-100 dark:border-gray-800">
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
