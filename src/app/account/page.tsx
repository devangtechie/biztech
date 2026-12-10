"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  User, Package, Video, ShieldCheck, Heart, LogOut, ArrowRight, Clock,
  MapPin, Phone, Mail, Navigation, Plus, Home, Building2, CheckCircle2, ShoppingBag
} from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { useUserAuth } from "@/lib/user-auth-context";
import toast from "react-hot-toast";

const INDIAN_STATES = [
  'Delhi', 'Uttar Pradesh', 'Haryana', 'Maharashtra', 'Karnataka',
  'Telangana', 'Tamil Nadu', 'Gujarat', 'West Bengal', 'Rajasthan',
  'Punjab', 'Madhya Pradesh', 'Kerala', 'Bihar', 'Odisha', 'Assam',
  'Andhra Pradesh', 'Chhattisgarh', 'Jharkhand', 'Uttarakhand',
  'Himachal Pradesh', 'Goa', 'Jammu and Kashmir', 'Chandigarh'
];

export default function UserAccountDashboard() {
  const { wishlist } = useCart();
  const { user, isLoggedIn, logout, saveAddress } = useUserAuth();

  const [activeTab, setActiveTab] = useState<"orders" | "addresses" | "wishlist">("orders");

  // Add Address Form State
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [addrLabel, setAddrLabel] = useState<"Home" | "Office" | "Other">("Home");
  const [addrLine1, setAddrLine1] = useState("");
  const [addrLine2, setAddrLine2] = useState("");
  const [addrLandmark, setAddrLandmark] = useState("");
  const [addrCity, setAddrCity] = useState("New Delhi");
  const [addrState, setAddrState] = useState("Delhi");
  const [addrPincode, setAddrPincode] = useState("");
  const [isGpsLoading, setIsGpsLoading] = useState(false);

  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    async function loadOrders() {
      if (!user) return;
      try {
        const params = new URLSearchParams();
        if (user.id) params.set("userId", user.id);
        if (user.email) params.set("email", user.email);
        if (user.phone) params.set("phone", user.phone);
        const res = await fetch(`/api/account/orders?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          if (data.orders) setOrders(data.orders);
        }
      } catch (err) {
        console.error("Could not load user orders", err);
      }
    }
    loadOrders();
  }, [user]);

  const handleGpsDetect = () => {
    if (!("geolocation" in navigator)) {
      toast.error("Geolocation not supported");
      return;
    }
    setIsGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&addressdetails=1`
          );
          if (res.ok) {
            const data = await res.json();
            const a = data.address || {};
            if (a.postcode) setAddrPincode(a.postcode);
            if (a.city || a.town || a.county) setAddrCity(a.city || a.town || a.county || "Delhi");
            if (a.state) {
              const matched = INDIAN_STATES.find(s => s.toLowerCase() === a.state.toLowerCase());
              setAddrState(matched || a.state);
            }
            const road = [a.suburb, a.neighbourhood, a.road].filter(Boolean).join(", ");
            if (road) setAddrLine2(road);
            toast.success("Live GPS address auto-detected!");
          }
        } catch {
          toast.error("Failed to reverse geocode");
        } finally {
          setIsGpsLoading(false);
        }
      },
      () => {
        setIsGpsLoading(false);
        toast.error("Location permission denied");
      }
    );
  };

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrLine1 || !addrPincode) {
      toast.error("Please fill required address fields");
      return;
    }
    saveAddress({
      label: addrLabel,
      fullName: user?.name || "Customer",
      phone: user?.phone || "+91 9811002233",
      addressLine1: addrLine1.trim(),
      addressLine2: addrLine2.trim(),
      landmark: addrLandmark.trim(),
      city: addrCity.trim(),
      state: addrState.trim(),
      pincode: addrPincode.trim(),
      isDefault: true,
    });
    setShowAddAddress(false);
    setAddrLine1("");
    setAddrLine2("");
    setAddrPincode("");
  };

  // If not logged in
  if (!isLoggedIn || !user) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-16 h-16 rounded-3xl bg-primary/10 text-primary mx-auto flex items-center justify-center">
          <User className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">
          Sign In to View Your Account
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
          Log in with your email or WhatsApp number to track orders, manage delivery addresses, and access hardware warranty claims.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/login?redirect=/account"
            className="px-6 py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-all"
          >
            Sign In
          </Link>
          <Link
            href="/signup?redirect=/account"
            className="px-6 py-3 rounded-2xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs transition-all"
          >
            Create New Account
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* User Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white mb-8 shadow-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xl uppercase">
            {user.name.charAt(0)}
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-accent">
              Retail Customer Portal
            </span>
            <h1 className="text-xl sm:text-2xl font-black mt-0.5">
              Welcome back, {user.name}
            </h1>
            <div className="flex items-center gap-3 text-xs text-slate-400 mt-1 flex-wrap font-mono">
              <span>✉️ {user.email}</span>
              {user.phone && <span>📱 {user.phone}</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/account/privacy"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors border border-slate-700"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Privacy</span>
          </Link>

          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-red-300 text-xs font-bold transition-colors border border-red-500/30"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4 mb-6 text-xs font-bold">
        <button
          onClick={() => setActiveTab("orders")}
          className={`px-4 py-2 rounded-xl transition-colors flex items-center gap-2 ${
            activeTab === "orders"
              ? "bg-primary text-white"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Package className="w-4 h-4" />
          <span>My Orders &amp; Invoices</span>
        </button>

        <button
          onClick={() => setActiveTab("addresses")}
          className={`px-4 py-2 rounded-xl transition-colors flex items-center gap-2 ${
            activeTab === "addresses"
              ? "bg-primary text-white"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Delivery Addresses ({user.addresses?.length || 0})</span>
        </button>

        <button
          onClick={() => setActiveTab("wishlist")}
          className={`px-4 py-2 rounded-xl transition-colors flex items-center gap-2 ${
            activeTab === "wishlist"
              ? "bg-primary text-white"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          }`}
        >
          <Heart className="w-4 h-4" />
          <span>Wishlist ({wishlist.length})</span>
        </button>
      </div>

      {/* Tab 1: Orders */}
      {activeTab === "orders" && (
        <div className="space-y-4">
          {orders.length > 0 ? (
            orders.map((order) => (
              <div
                key={order.orderNumber}
                className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-xs space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 gap-2">
                  <div>
                    <span className="font-mono font-bold text-sm text-primary">{order.orderNumber}</span>
                    <span className="text-slate-400 ml-2">Placed on {order.date}</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-bold self-start sm:self-auto">
                    {order.status}
                  </span>
                </div>

                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-bold text-sm text-slate-900 dark:text-white">{order.items}</p>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">{order.courier}</p>
                    <p className="text-emerald-600 dark:text-emerald-400 font-bold mt-1">
                      🛡️ {order.warranty}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-black text-slate-900 dark:text-white">{order.total}</span>
                  </div>
                </div>

                <div className="pt-2 flex gap-3">
                  <Link
                    href="/support"
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 font-bold hover:text-primary transition-colors"
                  >
                    Request Support / Warranty
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="p-12 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-slate-400 mx-auto" />
              <h3 className="font-bold text-base text-slate-900 dark:text-white">No Orders Placed Yet</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Discover our certified enterprise laptops from Dell, HP, Lenovo and Apple with 7-day replacement and up to 1-year warranty.
              </p>
              <div className="pt-2">
                <Link
                  href="/laptops"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all shadow-md"
                >
                  <span>Explore Laptops</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tab 2: Saved Delivery Addresses (with GPS Auto-detect) */}
      {activeTab === "addresses" && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Your Saved Delivery Addresses
            </h3>
            <button
              type="button"
              onClick={() => setShowAddAddress(!showAddAddress)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white font-bold text-xs shadow-sm hover:bg-primary-hover transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Address</span>
            </button>
          </div>

          {/* Add Address Form Modal / Box */}
          {showAddAddress && (
            <form
              onSubmit={handleSaveNewAddress}
              className="p-5 sm:p-6 rounded-3xl bg-slate-50 dark:bg-[#0B1220] border-2 border-primary/30 space-y-4 text-xs animate-in zoom-in-95 duration-150"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  Add Delivery Address
                </span>
                <button
                  type="button"
                  disabled={isGpsLoading}
                  onClick={handleGpsDetect}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] shadow-sm transition-all"
                >
                  <Navigation className={`w-3 h-3 ${isGpsLoading ? 'animate-spin' : ''}`} />
                  <span>{isGpsLoading ? 'Detecting...' : '📍 Auto-detect Location via GPS'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {(['Home', 'Office', 'Other'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setAddrLabel(t)}
                    className={`px-3 py-1 rounded-lg font-bold ${
                      addrLabel === t
                        ? 'bg-primary text-white'
                        : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    {t === 'Home' ? '🏠 Home' : t === 'Office' ? '🏢 Office' : '📍 Other'}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Flat, House No., Building, Floor *"
                  value={addrLine1}
                  onChange={(e) => setAddrLine1(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Street, Area, Locality / Sector"
                    value={addrLine2}
                    onChange={(e) => setAddrLine2(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                  <input
                    type="text"
                    placeholder="Landmark (Optional)"
                    value={addrLandmark}
                    onChange={(e) => setAddrLandmark(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="PIN Code *"
                    value={addrPincode}
                    onChange={(e) => setAddrPincode(e.target.value.replace(/\D/g, ''))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                  />
                  <input
                    type="text"
                    required
                    placeholder="City *"
                    value={addrCity}
                    onChange={(e) => setAddrCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                  <select
                    value={addrState}
                    onChange={(e) => setAddrState(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    {INDIAN_STATES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddAddress(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary text-white font-bold"
                >
                  Save Address
                </button>
              </div>
            </form>
          )}

          {/* Addresses List */}
          {user.addresses && user.addresses.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {user.addresses.map((a) => (
                <div
                  key={a.id}
                  className="p-5 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-xs space-y-2 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                      {a.label === 'Home' ? <Home className="w-4 h-4 text-primary" /> : <Building2 className="w-4 h-4 text-primary" />}
                      <span>{a.label}</span>
                    </span>
                    {a.isDefault && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">
                        Default Address
                      </span>
                    )}
                  </div>

                  <p className="font-bold text-slate-800 dark:text-slate-200">{a.fullName}</p>
                  <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                    {a.addressLine1}, {a.addressLine2 && `${a.addressLine2}, `}
                    {a.landmark && `(Landmark: ${a.landmark}), `}
                    {a.city}, {a.state} - <span className="font-mono font-bold text-slate-700 dark:text-slate-300">{a.pincode}</span>
                  </p>
                  <p className="text-[11px] text-slate-400">Phone: {a.phone}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-center">
              <MapPin className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-slate-600 dark:text-slate-400 font-medium">
                No delivery addresses saved yet. Click &quot;Add New Address&quot; above.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Wishlist */}
      {activeTab === "wishlist" && (
        <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-center">
          <Heart className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
          <p className="font-bold text-sm text-slate-800 dark:text-slate-200">
            {wishlist.length > 0
              ? `You have saved ${wishlist.length} laptop(s) to your wishlist.`
              : "Your wishlist is currently empty."}
          </p>
          <Link
            href="/laptops"
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            <span>Explore All Certified Laptops</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
