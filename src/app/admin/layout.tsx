import React from 'react';
import { headers, cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { AdminShell } from '@/components/admin/AdminShell';
import { verifyJwtToken, isAdminRole } from '@/lib/auth';
import { ToastProvider } from '@/components/ui/Toast';

export const metadata = {
  title: 'Admin Management Suite | Biztech Solutions',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const headersList = headers();
  const pathname = headersList.get('x-pathname') || '';

  if (pathname.startsWith('/admin/login')) {
    return (
      <>
        <ToastProvider />
        {children}
      </>
    );
  }

  // 1. Strict Check dedicated admin_token JWT cookie
  const cookieStore = cookies();
  const adminToken = cookieStore.get('admin_token')?.value;

  if (!adminToken) {
    redirect('/admin/login');
  }

  const decoded = verifyJwtToken(adminToken);
  if (!decoded || !isAdminRole(decoded.role)) {
    redirect('/admin/login');
  }

  const adminUser = {
    name: decoded.name || 'Super Admin',
    role: decoded.role || 'SUPER_ADMIN',
    email: decoded.email || 'admin@biztechsolutions.in',
  };

  return (
    <>
      <ToastProvider />
      <AdminShell user={adminUser}>{children}</AdminShell>
    </>
  );
}
