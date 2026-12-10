'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home, MessageCircle } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error securely
    console.error('[Application ErrorBoundary Caught]:', error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md w-full p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 mx-auto flex items-center justify-center mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <span className="text-xs font-bold uppercase tracking-widest text-rose-500 font-mono">
          System Notice
        </span>

        <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
          Something went wrong
        </h1>

        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
          An unexpected issue occurred while rendering this page. Our technical team has been notified. You can retry or return to the homepage.
        </p>

        {error?.digest && (
          <p className="text-[10px] text-slate-400 font-mono mt-2 bg-slate-100 dark:bg-slate-900/50 py-1 px-2 rounded-lg inline-block">
            Reference ID: {error.digest}
          </p>
        )}

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            onClick={() => reset()}
            className="w-full py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Try Again</span>
          </button>

          <Link
            href="/"
            className="w-full py-2.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Back to Storefront</span>
          </Link>

          <a
            href="https://wa.me/918920829542?text=Hello%20Biztech%20Support,%20I%20encountered%20an%20issue%20on%20the%20website"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 rounded-full bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 font-bold text-xs transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Contact WhatsApp Support</span>
          </a>
        </div>
      </div>
    </div>
  );
}
