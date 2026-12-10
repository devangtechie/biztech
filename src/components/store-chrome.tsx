'use client';

import React, { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AnnouncementBar } from '@/components/announcement-bar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { FloatingActions } from '@/components/floating-actions';
import { CookieConsent } from '@/components/cookie-consent';

export function StoreChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Determine if this is an admin, meet, or portal route
  const currentPath = pathname || (typeof window !== 'undefined' ? window.location.pathname : '');
  const isAdminOrMeet =
    currentPath.startsWith('/admin') ||
    currentPath.startsWith('/meet');

  // If this is an admin or meet path, NEVER render storefront header, announcement bar, or footer
  if (isAdminOrMeet) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Scrolling announcement bar */}
      <AnnouncementBar />

      {/* Header with Search & Mega Menu */}
      <Header />

      {/* Main Page Content */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">{children}</main>

      {/* Footer */}
      <Footer />

      {/* Floating Quick Action Buttons */}
      <FloatingActions />

      {/* DPDP Act 2023 Compliant Cookie Consent Banner */}
      <CookieConsent />
    </>
  );
}
