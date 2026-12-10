'use client';

import React from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white min-h-screen flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full p-8 rounded-3xl bg-slate-800/90 border border-slate-700 text-center shadow-2xl">
          <div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 mx-auto flex items-center justify-center mb-4 text-2xl font-bold">
            !
          </div>

          <h1 className="text-2xl font-black text-white">System Temporary Error</h1>
          <p className="text-xs text-slate-400 mt-2 leading-relaxed">
            A critical rendering issue occurred. Please refresh the page or return to the homepage.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              onClick={() => reset()}
              className="w-full py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition-all"
            >
              Reload Page
            </button>
            <Link
              href="/"
              className="w-full py-2.5 rounded-full border border-slate-700 text-slate-300 font-bold text-xs hover:bg-slate-700/50 transition-colors"
            >
              Return to Homepage
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
