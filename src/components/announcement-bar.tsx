"use client";

import React, { useState, useEffect } from "react";

interface AnnouncementBarProps {
  customItems?: string[];
}

const DEFAULT_ITEMS = [
  "⚡ 7-Day Replacement or Full Return Guarantee",
  "🛡️ Up to 12 Months Hardware Service Warranty",
  "🎉 Flat ₹500 OFF on all Prepaid Orders! Code: NEO500",
  "✨ Certified Business Refurbished Laptops: Save up to 70% vs MRP",
  "📞 Need Help? Call/WhatsApp: +91 89208 29542 (Mon-Sat 10am-6pm)",
];

export function AnnouncementBar({ customItems }: AnnouncementBarProps) {
  const [items, setItems] = useState<string[]>(customItems || DEFAULT_ITEMS);

  useEffect(() => {
    let isMounted = true;
    async function loadLiveAnnouncements() {
      try {
        const res = await fetch("/api/announcements");
        if (res.ok) {
          const data = await res.json();
          if (isMounted && data.announcements && Array.isArray(data.announcements) && data.announcements.length > 0) {
            setItems(data.announcements);
          }
        }
      } catch (err) {
        // Fallback gracefully to default items
      }
    }

    loadLiveAnnouncements();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="bg-primary text-white text-xs py-2 overflow-hidden border-b border-primary-hover/30 relative select-none">
      <div className="flex animate-ticker whitespace-nowrap">
        {/* Render items twice for infinite marquee illusion */}
        {[...items, ...items].map((text, idx) => (
          <div key={idx} className="flex items-center mx-6 gap-2">
            <span>{text}</span>
            <span className="opacity-40">•</span>
          </div>
        ))}
      </div>
    </div>
  );
}
