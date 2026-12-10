import { redirect } from "next/navigation";

export default function BlogsRedirect({
  params,
}: {
  params: { slug: string };
}) {
  const slug = params.slug.toLowerCase();

  if (slug === "latest-blogs") {
    redirect("/blog");
  }

  redirect(`/blog/${slug}`);
}
