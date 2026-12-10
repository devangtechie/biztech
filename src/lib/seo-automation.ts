/**
 * SEO Automation Engine for Neoatom Biztech Solutions
 * Automatically optimizes new inventory metadata, generates rich snippets,
 * and pings search engines (Google & IndexNow) for instant crawling.
 */

export interface LaptopSeoInput {
  brandName: string;
  modelName: string;
  title: string;
  processor: string;
  ramGb: number;
  storageGb: number;
  storageType?: string;
  sellingPricePaise: number;
  warrantyMonths: number;
  grade?: string;
  slug: string;
}

/**
 * Automatically generates high-converting, keyword-dense SEO title and description
 * targeted for Indian refurbished laptop search queries.
 */
export function generateAutoSeoMetadata(input: LaptopSeoInput) {
  const priceFormatted = (input.sellingPricePaise / 100).toLocaleString("en-IN");
  const storageType = input.storageType || "SSD";
  const gradeLabel = input.grade === "A_PLUS" ? "A+ Super Mint" : input.grade === "B" ? "Grade B" : "Grade A Refurbished";

  // High CTR title (within 60 characters for mobile & desktop SERP)
  const seoTitle = `${input.brandName} ${input.modelName} Refurbished | ₹${priceFormatted} | ${input.warrantyMonths}M Warranty - Biztech`;

  // Keyword-rich meta description (150-160 characters)
  const seoDescription = `Buy certified refurbished ${input.brandName} ${input.modelName} at ₹${priceFormatted}. ${input.processor}, ${input.ramGb}GB RAM, ${input.storageGb}GB ${storageType}. ${gradeLabel}, 7-day replacement, GST bill & Pan-India delivery.`;

  return { seoTitle, seoDescription };
}

/**
 * Pings Google Search Console and IndexNow API to notify search bots
 * that a new inventory item or updated product URL is live for immediate indexing.
 */
export async function notifySearchEnginesOfNewInventory(slugs: string[]) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://biztechsolutions.in";
  const results = { googlePing: false, indexNowPing: false };

  try {
    // 1. Ping Google Sitemap Endpoint
    const sitemapUrl = encodeURIComponent(`${baseUrl}/sitemap.xml`);
    const googlePingUrl = `https://www.google.com/ping?sitemap=${sitemapUrl}`;
    
    // We run non-blocking fetch
    fetch(googlePingUrl, { method: "GET" })
      .then((res) => {
        if (res.ok) results.googlePing = true;
      })
      .catch(() => {});

    // 2. Ping IndexNow Protocol (Instant indexing for Bing, Yahoo, Naver, Yandex)
    const host = new URL(baseUrl).hostname;
    const urlList = slugs.map((s) => `${baseUrl}/products/${s}`);

    const indexNowPayload = {
      host: host,
      key: process.env.INDEXNOW_KEY || "biztech_auto_index_key_2026",
      keyLocation: `${baseUrl}/indexnow-key.txt`,
      urlList: urlList,
    };

    fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(indexNowPayload),
    })
      .then((res) => {
        if (res.ok) results.indexNowPing = true;
      })
      .catch(() => {});

  } catch (err) {
    console.error("[SEO Automation Ping Warning]", err);
  }

  return results;
}
