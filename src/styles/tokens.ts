/**
 * Neoatom Biztech Solutions - Central Design System Tokens
 * Used across the storefront and admin panel.
 * Tunable from a single source of truth.
 */

export const tokens = {
  brand: {
    name: "Neoatom Biztech Solutions",
    legalName: "Neoatom Biztech Solutions Private Limited",
    tagline: "Certified Refurbished Laptops | Tested, Verified & Guaranteed",
    phone: "+91 89208 29542",
    whatsapp: "+91 89208 29542",
    email: "support@neoatom.in", // Placeholder for client
    website: "https://biztechsolutions.in",
    address: {
      line1: "B24, Deepali Building",
      area: "Nehru Place",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110019",
      country: "India",
      plusCode: "G7X3+C62 New Delhi, Delhi",
      coordinates: {
        lat: 28.5485246,
        lng: 77.2530104,
      },
      mapUrl:
        "https://www.google.com/maps/place/28%C2%B032'54.7%22N+77%C2%B015'10.8%22E/@28.5485246,77.2504355,17z",
    },
    hours: "Monday – Saturday: 10:00 AM – 6:00 PM IST",
    gstinPlaceholder: "[GSTIN: 07AAAAA0000A1Z5 - Client to provide real GSTIN]",
    cinPlaceholder: "[CIN: U72900DL2024PTC000000 - Client to provide real CIN]",
  },

  colors: {
    light: {
      background: "#FFFFFF",
      altBackground: "#F3F8FF",
      altBackgroundSecondary: "#EAF4FF",
      surface: "#FFFFFF",
      surfaceBorder: "#DCE8F7",
      surfaceShadow: "0 10px 25px -5px rgba(43, 140, 255, 0.08), 0 8px 10px -6px rgba(43, 140, 255, 0.04)",
      
      primary: "#2B8CFF",
      primaryHover: "#1F73DB",
      primarySoft: "#DDEBFF",
      primaryLight: "#EFF6FF",

      heading: "#0F1B2D",
      body: "#44566C",
      muted: "#6B7C93",
      border: "#E2EDF9",
      inputBg: "#FFFFFF",
    },

    dark: {
      background: "#07090F",
      altBackground: "#0B1220",
      altBackgroundSecondary: "#0E1729",
      surface: "#0E1A33",
      surfaceRaised: "#12234A",
      surfaceBorder: "#1B2B4D",
      surfaceShadow: "0 10px 30px -5px rgba(0, 0, 0, 0.5), 0 8px 15px -6px rgba(0, 0, 0, 0.3)",

      primary: "#4C9DFF",
      primaryHover: "#78B3FF",
      primarySoft: "#123A7A",
      primaryLight: "#0D254F",

      heading: "#E8EEF9",
      body: "#AEBBD3",
      muted: "#7F8EAB",
      border: "#1E2F52",
      inputBg: "#0B152B",
    },

    accent: {
      amber: "#FF9F1C",
      amberHover: "#E88C0E",
      amberSoft: "rgba(255, 159, 28, 0.12)",
    },

    grades: {
      aPlus: {
        label: "Grade A+ (Like New)",
        badgeBgLight: "#ECFDF5",
        badgeTextLight: "#065F46",
        badgeBorderLight: "#A7F3D0",
        badgeBgDark: "rgba(6, 78, 59, 0.6)",
        badgeTextDark: "#34D399",
        badgeBorderDark: "#059669",
        description: "Zero visible scratches or dents. Flawless display & body, 90%+ battery health.",
      },
      a: {
        label: "Grade A (Excellent)",
        badgeBgLight: "#EFF6FF",
        badgeTextLight: "#1E40AF",
        badgeBorderLight: "#BFDBFE",
        badgeBgDark: "rgba(30, 58, 138, 0.6)",
        badgeTextDark: "#60A5FA",
        badgeBorderDark: "#2563EB",
        description: "Minimal micro-scratches on casing only. Spotless display, 85%+ battery health.",
      },
      b: {
        label: "Grade B (Very Good)",
        badgeBgLight: "#FFFBEB",
        badgeTextLight: "#92400E",
        badgeBorderLight: "#FDE68A",
        badgeBgDark: "rgba(120, 53, 15, 0.6)",
        badgeTextDark: "#FBBF24",
        badgeBorderDark: "#D97706",
        description: "Light cosmetic signs of previous careful use. Fully tested hardware, 80%+ battery health.",
      },
    },
  },

  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    full: "9999px",
  },
} as const;

export type ThemeMode = "light" | "dark" | "system";
