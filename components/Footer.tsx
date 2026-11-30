"use client";
import { useI18n } from "@/lib/i18n";
export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="mt-32 border-t border-line py-10 text-center text-sm text-muted">
      <div className="display mb-2 text-3xl text-fg">{t("brand")}</div>
      {t("preview")}
    </footer>
  );
}
