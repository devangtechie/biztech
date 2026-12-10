import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://biztechsolutions.in";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/admin/*",
          "/meet",
          "/meet/*",
          "/api/*",
          "/cart",
          "/account",
          "/account/*",
        ],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/admin/*", "/api/*", "/cart", "/account/*"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
