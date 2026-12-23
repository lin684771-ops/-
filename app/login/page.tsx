"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { supabase, supabaseReady } from "@/lib/supabase/client";
import { useI18n } from "@/lib/i18n";
export default function Login() {
  const { t } = useI18n();
  const [email, setEmail] = useState(""); const [pw, setPw] = useState(""); const [msg, setMsg] = useState("");
  const submit = async (signUp: boolean) => {
    if (!supabaseReady) return setMsg("Supabase key 尚未設定 / not configured");
    const { error } = signUp ? await supabase.auth.signUp({ email, password: pw }) : await supabase.auth.signInWithPassword({ email, password: pw });
    setMsg(error ? error.message : signUp ? "請至信箱確認 / check your email" : "✓");
    const next = new URLSearchParams(location.search).get("next"); if (!error && !signUp) location.href = next && next.startsWith("/") ? next : "/";
  };
  const google = () => supabaseReady && supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + (new URLSearchParams(location.search).get("next") ?? "") } });
  return (
    <div className="grid min-h-[70vh] place-items-center px-5">
      <motion.form initial={{ opacity: 0, y: 40, rotateX: 20 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} onSubmit={(e) => { e.preventDefault(); submit(false); }} className="card w-full max-w-md space-y-4 p-8">
        <h1 className="display text-5xl font-bold">{t("nav.login")}</h1>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("email")} className="w-full rounded-xl border border-line bg-transparent px-4 py-3 outline-none focus:border-gold" />
        <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder={t("password")} className="w-full rounded-xl border border-line bg-transparent px-4 py-3 outline-none focus:border-gold" />
        <button className="btn btn-red w-full justify-center">{t("nav.login")}</button>
        <button type="button" onClick={() => submit(true)} className="btn w-full justify-center">註冊 Sign up</button>
        <button type="button" onClick={google} className="btn w-full justify-center">G　{t("google")}</button>
        {msg && <p className="text-sm text-gold">{msg}</p>}
      </motion.form>
    </div>
  );
}
