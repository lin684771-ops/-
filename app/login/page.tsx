"use client";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
export default function Login() {
  const { t } = useI18n();
  return (
    <div className="grid min-h-[70vh] place-items-center px-5">
      <motion.form initial={{ opacity: 0, y: 40, rotateX: 20 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} onSubmit={(e) => e.preventDefault()} className="card w-full max-w-md space-y-4 p-8">
        <h1 className="display text-5xl font-bold">{t("nav.login")}</h1>
        <input type="email" placeholder={t("email")} className="w-full rounded-xl border border-line bg-transparent px-4 py-3 outline-none focus:border-gold" />
        <input type="password" placeholder={t("password")} className="w-full rounded-xl border border-line bg-transparent px-4 py-3 outline-none focus:border-gold" />
        <button className="btn btn-red w-full justify-center">{t("nav.login")}</button>
        <button type="button" className="btn w-full justify-center">G　{t("google")}</button>
      </motion.form>
    </div>
  );
}
