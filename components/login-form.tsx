"use client";

import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, LockKeyhole, Pizza } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const next = searchParams.get("next") || "/";
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (!configured) {
      setMessage("Supabase is not connected yet. Add the two NEXT_PUBLIC_SUPABASE values to your deployment environment and rebuild.");
      return;
    }
    setBusy(true);
    try {
      const supabase = createClient();
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(next.startsWith("/") && !next.startsWith("//") ? next : "/");
        router.refresh();
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin + "/auth/callback?next=/" }
        });
        if (error) throw error;
        if (data.session) {
          router.replace("/");
          router.refresh();
        } else {
          setMessage("Account created. Check your email to confirm your address, then sign in.");
        }
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to authenticate. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function googleSignIn() {
    setMessage("");
    if (!configured) {
      setMessage("Supabase is not connected yet. Add the project URL and publishable key, then rebuild.");
      return;
    }
    setBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin + "/auth/callback?next=/" }
      });
      if (error) throw error;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Google sign-in could not be started.");
      setBusy(false);
    }
  }

  return (
    <main className="login-page">
      <div className="login-photo" aria-hidden="true">
        <div className="login-photo-overlay" />
        <a className="brand login-brand" href="/"><span className="brand-mark">P<span>H</span></span><span className="brand-name">pizza<span>house</span><small>GOOD FOOD. GOOD MOOD.</small></span></a>
        <div className="login-photo-copy"><span>FRESH FROM OUR OVEN</span><h1>Good things<br />are worth<br /><em>coming back for.</em></h1><p>Hand-stretched dough, the freshest ingredients, and a whole lot of love.</p></div>
        <span className="login-photo-foot">MADE WITH LOVE & CHEESE ✳</span>
      </div>
      <section className="login-panel">
        <div className="login-card">
          <div className="login-icon"><Pizza size={24} /></div>
          <span className="login-kicker">WELCOME TO PIZZA HOUSE</span>
          <h2>{mode === "signin" ? "Your table is waiting." : "Join the good-food club."}</h2>
          <p className="login-subtitle">{mode === "signin" ? "Sign in to discover your next favourite slice." : "Create an account to get started."}</p>
          <button className="google-button" type="button" onClick={googleSignIn} disabled={busy}>
            <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.93c-.58 2.96-2.26 5.48-4.73 7.18l7.64 5.93c4.46-4.12 7.14-10.2 7.14-17.58Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.2A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.87l-7.64-5.93c-2.12 1.42-4.84 2.27-8.27 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"/></svg>
            Continue with Google
          </button>
          <div className="login-divider"><span>or continue with email</span></div>
          <form onSubmit={submit} className="login-form">
            <label htmlFor="email">Email address</label>
            <input id="email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} placeholder="At least 8 characters" minLength={8} value={password} onChange={e => setPassword(e.target.value)} required />
            <button className="login-submit" type="submit" disabled={busy}>{busy ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"} <ArrowRight size={17}/></button>
          </form>
          {message && <p className="login-message" role="status">{message}</p>}
          {searchParams.get("setup") && <p className="login-message">This site needs its Supabase project URL and publishable key configured before sign-in can work.</p>}
          <p className="login-switch">{mode === "signin" ? "New to Pizza House?" : "Already have an account?"} <button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setMessage(""); }}>{mode === "signin" ? "Create an account" : "Sign in"}</button></p>
          <p className="login-secure"><LockKeyhole size={13}/> Secure sign-in powered by Supabase</p>
        </div>
        <a className="login-back" href="/">← Back to Pizza House</a>
      </section>
    </main>
  );
}
