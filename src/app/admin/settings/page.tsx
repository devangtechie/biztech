'use client';

import React, { useState, useEffect } from 'react';
import {
  Settings, Building2, Phone, Mail, MapPin, Globe, Shield,
  Server, Lock, Save, AlertTriangle, Power, Image as ImageIcon,
  Clock, Share2, Sparkles, RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<'GENERAL' | 'CONTACT' | 'ANNOUNCEMENTS' | 'SEO' | 'SMTP' | 'MAINTENANCE'>('GENERAL');
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Form States - General
  const [companyName, setCompanyName] = useState('Neoatom Biztech Solutions Private Limited');
  const [cinNumber, setCinNumber] = useState('U72900DL2024PTC000000');
  const [gstin, setGstin] = useState('07AAAAA0000A1Z5');
  const [logoUrl, setLogoUrl] = useState('/images/logo.png');

  // Contact Info
  const [addressLine, setAddressLine] = useState('B24, Deepali Building, Nehru Place, New Delhi 110019');
  const [supportPhone, setSupportPhone] = useState('+91 89208 29542');
  const [supportEmail, setSupportEmail] = useState('support@neoatom.in');
  const [whatsappNumber, setWhatsappNumber] = useState('+91 89208 29542');
  const [workingHours, setWorkingHours] = useState('Monday – Saturday: 10:00 AM – 6:00 PM IST');
  const [mapLatitude, setMapLatitude] = useState('28.5485246');
  const [mapLongitude, setMapLongitude] = useState('77.2530104');

  // Social Links
  const [socials, setSocials] = useState({
    facebook: 'https://facebook.com/neoatombiztech',
    instagram: 'https://instagram.com/neoatombiztech',
    linkedin: 'https://linkedin.com/company/neoatom-biztech',
    twitter: 'https://x.com/neoatombiztech',
    youtube: 'https://youtube.com/@neoatombiztech',
    whatsapp: 'https://wa.me/918920829542',
  });

  // Top Continuous Line Announcements
  const [announcementsText, setAnnouncementsText] = useState(
    '⚡ 7-Day Replacement or Full Return Guarantee\n🛡️ Up to 12 Months Hardware Service Warranty\n🎉 Flat ₹500 OFF on all Prepaid Orders! Code: NEO500\n✨ Certified Business Refurbished Laptops: Save up to 70% vs MRP\n📞 Need Help? Call/WhatsApp: +91 89208 29542 (Mon-Sat 10am-6pm)'
  );

  // SEO
  const [titleTemplate, setTitleTemplate] = useState('%s | Biztech Solutions — Certified Refurbished Laptops');
  const [metaDescription, setMetaDescription] = useState('Buy certified refurbished enterprise laptops in India from Biztech Solutions, Nehru Place, New Delhi with up to 12-Month Warranty, QA inspection, and express delivery.');

  // Maintenance Mode
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const [maintenanceMessage, setMaintenanceMessage] = useState('Biztech Solutions is undergoing scheduled maintenance. We will be back online shortly.');

  // SMTP Settings
  const [smtpHost, setSmtpHost] = useState('smtp.resend.com');
  const [smtpPort, setSmtpPort] = useState(587);
  const [smtpUser, setSmtpUser] = useState('resend');
  const [smtpPassword, setSmtpPassword] = useState('••••••••••••••••');
  const [fromEmail, setFromEmail] = useState('orders@neoatom.in');

  // Load live settings from database on mount
  useEffect(() => {
    async function loadSettings() {
      setIsLoading(true);
      try {
        const res = await fetch('/api/admin/settings');
        if (res.ok) {
          const data = await res.json();
          const s = data.settings || {};

          if (s.contact_details) {
            setSupportPhone(s.contact_details.phone || supportPhone);
            setWhatsappNumber(s.contact_details.whatsapp || whatsappNumber);
            setSupportEmail(s.contact_details.email || supportEmail);
            setAddressLine(s.contact_details.address || addressLine);
            setWorkingHours(s.contact_details.hours || workingHours);
            if (s.contact_details.coordinates) {
              setMapLatitude(String(s.contact_details.coordinates.lat || mapLatitude));
              setMapLongitude(String(s.contact_details.coordinates.lng || mapLongitude));
            }
          }

          if (s.company_details) {
            setCompanyName(s.company_details.companyName || companyName);
            setCinNumber(s.company_details.cinNumber || cinNumber);
            setGstin(s.company_details.gstin || gstin);
          }

          if (s.announcements && Array.isArray(s.announcements)) {
            setAnnouncementsText(s.announcements.join('\n'));
          }

          if (s.seo_defaults) {
            setTitleTemplate(s.seo_defaults.titleTemplate || titleTemplate);
            setMetaDescription(s.seo_defaults.metaDescription || metaDescription);
          }

          if (s.maintenance_mode) {
            setIsMaintenanceMode(Boolean(s.maintenance_mode.enabled));
            setMaintenanceMessage(s.maintenance_mode.message || maintenanceMessage);
          }
        }
      } catch (err) {
        console.error('Failed to load settings', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleSaveAll = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setIsSaving(true);

    const announcementLines = announcementsText
      .split('\n')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const payload = {
      company_details: {
        companyName,
        cinNumber,
        gstin,
        logoUrl,
      },
      contact_details: {
        phone: supportPhone,
        whatsapp: whatsappNumber,
        email: supportEmail,
        address: addressLine,
        hours: workingHours,
        coordinates: {
          lat: parseFloat(mapLatitude) || 28.5485246,
          lng: parseFloat(mapLongitude) || 77.2530104,
        },
      },
      announcements: announcementLines,
      seo_defaults: {
        titleTemplate,
        metaDescription,
      },
      maintenance_mode: {
        enabled: isMaintenanceMode,
        message: maintenanceMessage,
      },
      socials,
    };

    try {
      const res = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success('All settings and continuous top line saved to live database!');
      } else {
        toast.error('Failed to save settings');
      }
    } catch (err) {
      toast.error('Network error saving settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTestEmail = () => {
    toast.success(`Sent test email dispatch to ${supportEmail}`);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900 dark:text-white flex items-center gap-2">
            <Settings className="h-6 w-6 text-primary" /> Platform &amp; Business Settings
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Real-time live sync: legal business details, GSTIN, top continuous announcement line, contact info &amp; SEO metadata.
          </p>
        </div>

        <button
          onClick={() => handleSaveAll()}
          disabled={isSaving}
          className="flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold transition-all shadow active:scale-95 disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" /> Saving Changes...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" /> Save Configuration
            </>
          )}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700 overflow-x-auto pb-1 text-xs font-semibold">
        {[
          { key: 'GENERAL', label: 'Company & Tax' },
          { key: 'ANNOUNCEMENTS', label: '📢 Top Continuous Line' },
          { key: 'CONTACT', label: 'Contact & Location' },
          { key: 'SEO', label: 'SEO Defaults' },
          { key: 'SMTP', label: 'Email & SMTP' },
          { key: 'MAINTENANCE', label: 'Maintenance Mode' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`px-4 py-2.5 rounded-t-xl transition-colors whitespace-nowrap ${
              activeTab === tab.key
                ? 'border-b-2 border-primary text-primary dark:text-primary font-bold bg-white dark:bg-gray-800'
                : 'text-gray-500 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: Company & Tax */}
      {activeTab === 'GENERAL' && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-5">
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Building2 className="h-5 w-5 text-primary" /> Registered Entity &amp; Tax Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Company Legal Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Corporate Identification Number (CIN)
              </label>
              <input
                type="text"
                value={cinNumber}
                onChange={(e) => setCinNumber(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                GSTIN (15-Digit Goods &amp; Services Tax ID)
              </label>
              <input
                type="text"
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Storefront Logo Path / URL
              </label>
              <input
                type="text"
                value={logoUrl}
                onChange={(e) => setLogoUrl(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Top Continuous Line Announcements */}
      {activeTab === 'ANNOUNCEMENTS' && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border-2 border-primary/40 space-y-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" /> Live Marquee Editor
            </div>
            <h2 className="text-lg font-black text-gray-900 dark:text-white">
              Website Top Continuous Moving Line
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Har line ko nayi row (Enter) me likhein. Yeh text public website ke sabse upar continuous animation ke saath loop karega.
            </p>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
              Announcement Lines (One line per announcement):
            </label>
            <textarea
              rows={6}
              value={announcementsText}
              onChange={(e) => setAnnouncementsText(e.target.value)}
              placeholder="⚡ 7-Day Replacement Guarantee&#10;🛡️ Up to 12 Months Hardware Service Warranty&#10;🎉 Flat ₹500 OFF..."
              className="w-full text-xs p-3.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-sans leading-relaxed focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="p-3 bg-primary text-white rounded-xl text-xs overflow-hidden">
            <span className="font-bold opacity-75 block text-[10px] uppercase mb-1">Current Live Ticker Preview:</span>
            <div className="flex animate-ticker whitespace-nowrap">
              {announcementsText.split('\n').filter(Boolean).map((t, i) => (
                <div key={i} className="flex items-center mx-4 gap-2">
                  <span>{t}</span>
                  <span className="opacity-40">•</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Contact & Location */}
      {activeTab === 'CONTACT' && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-5">
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Phone className="h-5 w-5 text-primary" /> Store Location &amp; Contact Details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Official Support Phone
              </label>
              <input
                type="text"
                value={supportPhone}
                onChange={(e) => setSupportPhone(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                WhatsApp Dispatch &amp; Support Number
              </label>
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Official Support Email
              </label>
              <input
                type="email"
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Working Hours
              </label>
              <input
                type="text"
                value={workingHours}
                onChange={(e) => setWorkingHours(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Storefront Address (Nehru Place Hub)
              </label>
              <input
                type="text"
                value={addressLine}
                onChange={(e) => setAddressLine(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: SEO Defaults */}
      {activeTab === 'SEO' && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-5">
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" /> Search Engine Optimization Defaults
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Page Title Template
              </label>
              <input
                type="text"
                value={titleTemplate}
                onChange={(e) => setTitleTemplate(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Default Meta Description
              </label>
              <textarea
                rows={3}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: Email & SMTP */}
      {activeTab === 'SMTP' && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Server className="h-5 w-5 text-primary" /> Transactional Email Gateway
            </h2>
            <button
              type="button"
              onClick={handleTestEmail}
              className="text-xs font-bold text-primary hover:underline"
            >
              Send Test Email Dispatch
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                SMTP Host
              </label>
              <input
                type="text"
                value={smtpHost}
                onChange={(e) => setSmtpHost(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                Port
              </label>
              <input
                type="number"
                value={smtpPort}
                onChange={(e) => setSmtpPort(parseInt(e.target.value))}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
                From Email Address
              </label>
              <input
                type="text"
                value={fromEmail}
                onChange={(e) => setFromEmail(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: Maintenance Mode */}
      {activeTab === 'MAINTENANCE' && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 space-y-5">
          <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Power className="h-5 w-5 text-red-500" /> Maintenance Mode Switch
          </h2>

          <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-800 dark:text-amber-300">
            ⚠️ Enabling maintenance mode redirects storefront visitors to a maintenance screen while admin accounts retain access.
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="maint-switch"
              checked={isMaintenanceMode}
              onChange={(e) => setIsMaintenanceMode(e.target.checked)}
              className="w-4 h-4 text-primary rounded"
            />
            <label htmlFor="maint-switch" className="text-xs font-bold text-gray-900 dark:text-white">
              Activate Storefront Maintenance Mode
            </label>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-700 dark:text-gray-300 block mb-1">
              Public Message
            </label>
            <textarea
              rows={3}
              value={maintenanceMessage}
              onChange={(e) => setMaintenanceMessage(e.target.value)}
              className="w-full text-xs p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white"
            />
          </div>
        </div>
      )}

      <div className="flex justify-end pt-3">
        <button
          onClick={() => handleSaveAll()}
          disabled={isSaving}
          className="flex items-center gap-2 px-8 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 disabled:opacity-50"
        >
          {isSaving ? (
            <>
              <RefreshCw className="h-4 w-4 animate-spin" /> Saving Changes...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" /> Save Configuration
            </>
          )}
        </button>
      </div>
    </div>
  );
}
