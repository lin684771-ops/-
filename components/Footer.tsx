"use client";
import { useI18n } from "@/lib/i18n";
import { Island } from "./art";
export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-24 pb-24 text-center text-sm text-muted lg:pb-10">
      <Island />
      <div className="bg-[#12274A] pb-2 pt-1">
      <div className="display mb-2 text-3xl text-fg">{t("brand")}</div>
      {t("preview")}
      </div>
    </footer>
  );
}
