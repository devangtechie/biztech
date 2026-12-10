import { redirect, notFound } from "next/navigation";

export default function PagesRedirect({
  params,
}: {
  params: { slug: string };
}) {
  const slug = params.slug.toLowerCase();

  // Primary static page redirects
  if (slug === "sell-to-us") redirect("/sell-to-us");
  if (slug === "bulk-order") redirect("/bulk-order");
  if (slug === "contact") redirect("/contact");

  // EzyRefurb-matching 6 policy page redirects
  if (slug === "delivery-information") redirect("/policies/delivery-information");
  if (slug === "shipping-delivery-policy" || slug === "shipping-and-delivery") redirect("/policies/shipping-and-delivery");
  if (slug === "refund-policy" || slug === "return-and-refund") redirect("/policies/return-and-refund");
  if (slug === "warranty-policy" || slug === "warranty") redirect("/policies/warranty");
  if (slug === "terms-of-service" || slug === "terms-and-conditions") redirect("/policies/terms-and-conditions");
  if (slug === "privacy-policy" || slug === "privacy") redirect("/policies/privacy");

  notFound();
}
