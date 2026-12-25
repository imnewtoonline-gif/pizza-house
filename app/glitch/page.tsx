"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function GlitchAdminEntry() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "setup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [setupToken, setSetupToken] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setMessage("");
    try {
      if (mode === "setup") {
        const response = await fetch("/api/admin/bootstrap", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({email,password,setupToken}) });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Admin setup failed.");
        setMode("login"); setMessage("Admin account created. Sign in with your new credentials.");
      } else {
        const supabase = createClient();
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data.user?.app_metadata?.role !== "admin") { await supabase.auth.signOut(); throw new Error("This account does not have administrator access."); }
        router.replace("/glitch/dashboard"); router.refresh();
      }
    } catch (error) { setMessage(error instanceof Error ? error.message : "Something went wrong."); }
    finally { setBusy(false); }
  }

  const field: React.CSSProperties = {width:"100%",boxSizing:"border-box",padding:12,borderRadius:8,border:"1px solid #65574e",background:"#171513",color:"white"};
  return <main style={{minHeight:"100vh",background:"#171513",display:"grid",placeItems:"center",padding:24,color:"#fff",fontFamily:"Arial,sans-serif"}}>
    <form onSubmit={submit} style={{width:"100%",maxWidth:430,background:"#24201d",padding:32,borderRadius:18,border:"1px solid #51443b",display:"grid",gap:16}}>
      <div style={{color:"#f3a34b",fontSize:12,letterSpacing:3,fontWeight:700}}>PIZZA HOUSE · PRIVATE</div>
      <h1 style={{fontSize:28,margin:0}}>{mode === "setup" ? "Create first admin" : "Admin sign in"}</h1>
      <p style={{color:"#c7bdb5",margin:0,lineHeight:1.5}}>{mode === "setup" ? "Create the initial administrator account using the one-time setup secret." : "Authorized menu administrators only."}</p>
      <label style={{display:"grid",gap:7}}>Admin email<input required type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} style={field}/></label>
      <label style={{display:"grid",gap:7}}>Password<input required minLength={10} type="password" autoComplete={mode==="setup"?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)} style={field}/></label>
      {mode === "setup" && <label style={{display:"grid",gap:7}}>One-time setup secret<input required type="password" value={setupToken} onChange={e=>setSetupToken(e.target.value)} style={field}/></label>}
      <button disabled={busy} style={{background:"#e95b35",color:"white",border:0,borderRadius:9,padding:14,fontWeight:700,cursor:"pointer"}}>{busy ? "Please wait…" : mode==="setup" ? "Create admin account" : "Sign in"}</button>
      {message && <p role="status" style={{color:"#ffd2bd",margin:0}}>{message}</p>}
      <button type="button" onClick={()=>{setMode(mode==="login"?"setup":"login");setMessage("");}} style={{background:"transparent",color:"#f3a34b",border:0,cursor:"pointer",padding:8}}>{mode==="login"?"First-time setup":"Back to admin sign in"}</button>
      <a href="/" style={{color:"#c7bdb5",textAlign:"center",fontSize:13}}>Return to storefront</a>
    </form>
  </main>;
}
