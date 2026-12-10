'use client';

import React, { useState, useEffect } from 'react';
import {
  Megaphone, Plus, Check, Edit2, Trash2, Calendar, Eye,
  Power, Link as LinkIcon, ArrowUp, ArrowDown, Save, Sparkles, RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';

export interface AnnouncementBanner {
  id: string;
  text: string;
  link?: string;
  linkLabel?: string;
  color: 'bg-blue-600' | 'bg-red-600' | 'bg-emerald-600' | 'bg-amber-500' | 'bg-purple-600';
  isEnabled: boolean;
  scheduledStart?: string;
  scheduledEnd?: string;
}

const DEFAULT_ANNOUNCEMENTS = [
  '⚡ 7-Day Replacement or Full Return Guarantee',
  '🛡️ Up to 12 Months Hardware Service Warranty',
  '🎉 Flat ₹500 OFF on all Prepaid Orders! Code: NEO500',
  '✨ Certified Business Refurbished Laptops: Save up to 70% vs MRP',
  '📞 Need Help? Call/WhatsApp: +91 89208 29542 (Mon-Sat 10am-6pm)',
];

const QUICK_TEMPLATES = [
  '⚡ 7-Day Replacement or Full Return Guarantee',
  '🛡️ Up to 12 Months Hardware Service Warranty',
  '🎉 Flat ₹500 OFF on all Prepaid Orders! Code: NEO500',
  '✨ Certified Business Refurbished Laptops: Save up to 70% vs MRP',
  '📞 Need Help? Call/WhatsApp: +91 89208 29542 (Mon-Sat 10am-6pm)',
  '🚚 Free Pan-India Insured Express Delivery from Nehru Place',
  '💳 0% No Cost EMI Available on Credit Cards & Razorpay',
  '💻 WhatsApp Video Inspection Before Dispatch Available',
];

export default function AdminBannersPage() {
  // Continuous Top Line (Ticker) State
  const [tickerItems, setTickerItems] = useState<string[]>(DEFAULT_ANNOUNCEMENTS);
  const [isSavingTicker, setIsSavingTicker] = useState(false);
  const [isLoadingTicker, setIsLoadingTicker] = useState(true);

  // Secondary Promotional Banners State
  const [banners, setBanners] = useState<AnnouncementBanner[]>([
    {
      id: 'b-1',
      text: '⚡ Special Tech Fest: Extra ₹1,500 Instant Discount on all ThinkPad & Latitude laptops with coupon NEO1500',
      link: '/laptops',
      linkLabel: 'Shop Sale',
      color: 'bg-blue-600',
      isEnabled: true,
    },
    {
      id: 'b-2',
      text: '📢 Bulk Order Alert: Special clearance pricing for startups & education institutions. Minimum 5 units.',
      link: '/bulk-order',
      linkLabel: 'Enquire Now',
      color: 'bg-purple-600',
      isEnabled: false,
    },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<AnnouncementBanner | null>(null);
  const [formData, setFormData] = useState<Omit<AnnouncementBanner, 'id'>>({
    text: '',
    link: '/laptops',
    linkLabel: 'Shop Now',
    color: 'bg-blue-600',
    isEnabled: true,
    scheduledStart: '',
    scheduledEnd: '',
  });

  // Load continuous line announcements on mount
  useEffect(() => {
    async function loadTicker() {
      setIsLoadingTicker(true);
      try {
        const res = await fetch('/api/admin/announcements');
        if (res.ok) {
          const data = await res.json();
          if (data.announcements && Array.isArray(data.announcements) && data.announcements.length > 0) {
            setTickerItems(data.announcements);
          }
        }
      } catch (err) {
        console.error('Failed to load announcements', err);
      } finally {
        setIsLoadingTicker(false);
      }
    }
    loadTicker();
  }, []);

  // Save continuous ticker to database
  const handleSaveTicker = async () => {
    const clean = tickerItems.map((s) => s.trim()).filter((s) => s.length > 0);
    if (clean.length === 0) {
      toast.error('Please enter at least one announcement text line');
      return;
    }

    setIsSavingTicker(true);
    try {
      const res = await fetch('/api/admin/announcements', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ announcements: clean }),
      });

      if (res.ok) {
        const data = await res.json();
        setTickerItems(data.announcements || clean);
        toast.success('Continuous top line saved and published to website!');
      } else {
        toast.error('Failed to save announcement line');
      }
    } catch (err) {
      toast.error('Network error saving announcement line');
    } finally {
      setIsSavingTicker(false);
    }
  };

  const handleAddTickerItem = (text = '') => {
    setTickerItems((prev) => [...prev, text || '✨ New promotional announcement line']);
  };

  const handleUpdateTickerItem = (index: number, val: string) => {
    setTickerItems((prev) => {
      const copy = [...prev];
      copy[index] = val;
      return copy;
    });
  };

  const handleDeleteTickerItem = (index: number) => {
    if (tickerItems.length <= 1) {
      toast.error('At least one announcement item must remain active');
      return;
    }
    setTickerItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleMoveTickerItem = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === tickerItems.length - 1) return;

    setTickerItems((prev) => {
      const copy = [...prev];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      const temp = copy[index];
      copy[index] = copy[targetIndex];
      copy[targetIndex] = temp;
      return copy;
    });
  };

  // Secondary banner actions
  const handleToggleBanner = (id: string) => {
    setBanners((prev) =>
      prev.map((b) => (b.id === id ? { ...b, isEnabled: !b.isEnabled } : { ...b, isEnabled: false }))
    );
    toast.success('Active promotional banner updated');
  };

  const handleOpenAddBanner = () => {
    setEditingBanner(null);
    setFormData({
      text: '',
      link: '/laptops',
      linkLabel: 'Shop Now',
      color: 'bg-blue-600',
      isEnabled: true,
      scheduledStart: '',
      scheduledEnd: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEditBanner = (banner: AnnouncementBanner) => {
    setEditingBanner(banner);
    setFormData({
      text: banner.text,
      link: banner.link || '',
      linkLabel: banner.linkLabel || '',
      color: banner.color,
      isEnabled: banner.isEnabled,
      scheduledStart: banner.scheduledStart || '',
      scheduledEnd: banner.scheduledEnd || '',
    });
    setIsModalOpen(true);
  };

  const handleSaveBanner = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.text.trim()) {
      toast.error('Banner text is required');
      return;
    }

    if (editingBanner) {
      setBanners((prev) =>
        prev.map((b) => (b.id === editingBanner.id ? { ...b, ...formData } : b))
      );
      toast.success('Banner updated');
    } else {
      const created: AnnouncementBanner = {
        ...formData,
        id: Math.random().toString(),
      };
      setBanners((prev) => [created, ...prev]);
      toast.success('New banner created');
    }
    setIsModalOpen(false);
  };

  const handleDeleteBanner = (id: string) => {
    if (!confirm('Delete this banner?')) return;
    setBanners((prev) => prev.filter((b) => b.id !== id));
    toast.success('Banner deleted');
  };

  return (
    <div className="space-y-8">
      {/* SECTION 1: Top Continuous Line Ticker (Primary Request) */}
      <div className="rounded-3xl bg-white dark:bg-[#0E1A33] border-2 border-primary/40 p-6 shadow-md space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Website Top Continuous Line
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              Header Top Continuous Line (Live Marquee Ticker)
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Website ke sabse upar chalne wali continuous moving marquee line ko yahan se real-time edit karein. Changes live website par turant sync hote hain.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSaveTicker}
            disabled={isSavingTicker}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            {isSavingTicker ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Publishing to Website...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>Save &amp; Publish to Website</span>
              </>
            )}
          </button>
        </div>

        {/* Live Animated Preview */}
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
            Live Marquee Preview (Exact Website Look)
          </span>
          <div className="rounded-xl overflow-hidden border border-primary/30 shadow-inner bg-primary text-white py-2 text-xs relative select-none">
            <div className="flex animate-ticker whitespace-nowrap">
              {[...tickerItems, ...tickerItems].map((text, idx) => (
                <div key={idx} className="flex items-center mx-6 gap-2">
                  <span>{text}</span>
                  <span className="opacity-40">•</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Add Presets */}
        <div>
          <span className="text-[11px] font-bold text-slate-400 block mb-2">
            Quick Add Preset Lines (Click to Add):
          </span>
          <div className="flex flex-wrap gap-2">
            {QUICK_TEMPLATES.map((tmpl, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleAddTickerItem(tmpl)}
                className="text-[11px] font-medium px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-primary/10 text-slate-700 dark:text-slate-300 dark:bg-slate-800/80 hover:text-primary dark:hover:text-primary transition-colors border border-slate-200 dark:border-slate-700"
              >
                + {tmpl.split('!')[0].split(':')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Edit Ticker Items List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Active Ticker Lines ({tickerItems.length} items currently looping)
            </span>
            <button
              type="button"
              onClick={() => handleAddTickerItem()}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
            >
              <Plus className="w-3.5 h-3.5" /> Add Custom Line
            </button>
          </div>

          {tickerItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <span className="w-6 text-center text-xs font-bold text-slate-400 shrink-0">
                #{idx + 1}
              </span>

              <input
                type="text"
                value={item}
                onChange={(e) => handleUpdateTickerItem(idx, e.target.value)}
                placeholder="Enter announcement text with emojis (e.g. ⚡ 7-Day Replacement Guarantee)"
                className="flex-1 bg-white dark:bg-[#0E1A33] border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  title="Move Up"
                  disabled={idx === 0}
                  onClick={() => handleMoveTickerItem(idx, 'up')}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-primary hover:border-primary disabled:opacity-30 disabled:pointer-events-none"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  title="Move Down"
                  disabled={idx === tickerItems.length - 1}
                  onClick={() => handleMoveTickerItem(idx, 'down')}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-primary hover:border-primary disabled:opacity-30 disabled:pointer-events-none"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  title="Delete Line"
                  onClick={() => handleDeleteTickerItem(idx)}
                  className="p-1.5 rounded-lg border border-red-200 dark:border-red-900/50 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={handleSaveTicker}
            disabled={isSavingTicker}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-all active:scale-95 disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>Save &amp; Publish Continuous Line</span>
          </button>
        </div>
      </div>

      {/* SECTION 2: Secondary Promotional Banners */}
      <div className="rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Megaphone className="h-5 w-5 text-blue-600" /> Secondary Promotional Banners
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Seasonal sale badges and callout ribbons.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenAddBanner}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors shadow"
          >
            <Plus className="h-4 w-4" /> Add Promotional Banner
          </button>
        </div>

        <div className="space-y-3">
          {banners.map((b) => (
            <div
              key={b.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3">
                <span className={`w-3 h-3 rounded-full ${b.color} shrink-0`} />
                <div>
                  <p className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">{b.text}</p>
                  {b.link && (
                    <span className="text-[11px] text-primary flex items-center gap-1 mt-0.5">
                      <LinkIcon className="w-3 h-3" /> {b.linkLabel || 'Link'}: {b.link}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleBanner(b.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    b.isEnabled
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400'
                      : 'bg-slate-200 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {b.isEnabled ? 'Active' : 'Inactive'}
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenEditBanner(b)}
                  className="p-1.5 text-slate-500 hover:text-primary rounded-lg border border-slate-200 dark:border-slate-700"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteBanner(b.id)}
                  className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg border border-red-200 dark:border-red-900/50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Banner Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 w-full max-w-lg shadow-2xl">
            <h3 className="font-bold text-base text-slate-900 dark:text-white mb-4">
              {editingBanner ? 'Edit Promotional Banner' : 'Create New Promotional Banner'}
            </h3>
            <form onSubmit={handleSaveBanner} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Banner Text
                </label>
                <textarea
                  rows={3}
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                  placeholder="e.g. Diwali Fest: Extra ₹1,500 off on ThinkPads..."
                  className="w-full bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Link URL
                  </label>
                  <input
                    type="text"
                    value={formData.link}
                    onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    Button Label
                  </label>
                  <input
                    type="text"
                    value={formData.linkLabel}
                    onChange={(e) => setFormData({ ...formData, linkLabel: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-700 rounded-xl p-2.5 text-xs text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-600 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-hover"
                >
                  Save Banner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
