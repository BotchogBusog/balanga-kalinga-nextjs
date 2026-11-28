import { redirect } from "next/navigation";

// Keep old staff-login links working, but send everyone to the shared sign-in.
export default function AdminLoginPage({ searchParams }) {
  const error = searchParams?.error;
  redirect(error ? `/login?error=${encodeURIComponent(error)}` : "/login");
}
