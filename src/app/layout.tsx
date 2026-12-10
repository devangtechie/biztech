import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { CartProvider } from "@/lib/cart-context";
import { UserAuthProvider } from "@/lib/user-auth-context";
import { StoreChrome } from "@/components/store-chrome";
import { tokens } from "@/styles/tokens";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://biztechsolutions.in"),
  title: {
    default: "Biztech Solutions | Certified Refurbished Laptops Nehru Place New Delhi",
    template: "%s | Biztech Solutions",
  },
  description:
    "Buy certified refurbished business laptops in India from Biztech Solutions, Nehru Place, New Delhi. Dell Latitude, ThinkPad, HP EliteBook, Apple MacBooks. 7-day replacement, up to 12M warranty & Pan-India free delivery.",
  keywords: [
    "refurbished laptops India",
    "certified refurbished laptops Nehru Place",
    "refurbished ThinkPad Delhi",
    "refurbished Dell Latitude",
    "refurbished HP EliteBook",
    "refurbished MacBook Pro Air India",
    "buy refurbished laptop with GST invoice",
    "cheap refurbished laptops with warranty",
  ],
  authors: [{ name: "Biztech Solutions Private Limited" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://biztechsolutions.in",
    siteName: "Biztech Solutions",
    title: "Biztech Solutions | Certified Refurbished Laptops India",
    description: "Certified business-grade refurbished laptops with up to 12 months warranty from Nehru Place, New Delhi.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Biztech Solutions Certified Refurbished Laptops",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Biztech Solutions | Certified Refurbished Laptops India",
    description: "Certified business-grade refurbished laptops with up to 12 months warranty from Nehru Place, New Delhi.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersList = headers();
  const xPathname = headersList.get("x-pathname") || "";
  const isAdminOrMeet = xPathname.startsWith("/admin") || xPathname.startsWith("/meet");

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://biztechsolutions.in";

  // Schema.org Structured Data: LocalBusiness & Store
  const jsonLdOrganization = {
    "@context": "https://schema.org",
    "@type": "ComputerStore",
    name: "Biztech Solutions",
    alternateName: tokens.brand.legalName,
    url: baseUrl,
    telephone: tokens.brand.phone,
    priceRange: "₹₹",
    image: `${baseUrl}/og-image.jpg`,
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, UPI, Net Banking, EMI, Razorpay",
    address: {
      "@type": "PostalAddress",
      streetAddress: tokens.brand.address.line1,
      addressLocality: tokens.brand.address.area,
      addressRegion: tokens.brand.address.state,
      postalCode: tokens.brand.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: tokens.brand.address.coordinates.lat,
      longitude: tokens.brand.address.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    sameAs: [
      "https://facebook.com/biztechsolutions",
      "https://instagram.com/biztechsolutions",
      "https://linkedin.com/company/biztechsolutions",
      "https://twitter.com/biztechsolutions",
    ],
  };

  // Schema.org Structured Data: WebSite with Sitelinks SearchBox
  const jsonLdWebSite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Biztech Solutions",
    url: baseUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/laptops?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Zero-flash Theme Initializer Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var stored = localStorage.getItem('theme');
                  var cookieTheme = (document.cookie.match(/theme=([^;]+)/) || [])[1];
                  var theme = stored || cookieTheme;
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        {/* JSON-LD Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
        />
        {/* JSON-LD WebSite & Sitelinks Search Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body className="antialiased min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-white dark:bg-[#07090F] text-slate-800 dark:text-slate-100 selection:bg-primary selection:text-white">
        <ThemeProvider>
          <UserAuthProvider>
            <CartProvider>
              {isAdminOrMeet ? (
                <div className="min-h-screen w-full flex flex-col">{children}</div>
              ) : (
                <StoreChrome>{children}</StoreChrome>
              )}
            </CartProvider>
          </UserAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
