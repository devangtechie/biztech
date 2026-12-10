import { redirect } from 'next/navigation';

export default function RegisterPage({ searchParams }: { searchParams: { redirect?: string } }) {
  const redirectTarget = searchParams?.redirect ? `?redirect=${encodeURIComponent(searchParams.redirect)}` : '';
  redirect(`/signup${redirectTarget}`);
}
