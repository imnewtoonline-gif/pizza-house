import type { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "@/components/login-form";

export const metadata: Metadata = {
  title: "Sign in | Pizza House",
  description: "Sign in to continue to Pizza House."
};

export default function LoginPage() {
  return <Suspense fallback={<main className="login-page"><section className="login-panel">Loading sign-in…</section></main>}><LoginForm /></Suspense>;
}
