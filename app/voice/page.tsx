"use client";
import { useI18n } from "@/lib/i18n";
import { PageHead } from "@/components/ui";
import ToolTabs from "@/components/ToolTabs";
import { VoiceTool } from "@/components/tools/VoiceTool";

export default function Page() {
  const { t } = useI18n();
  return (
    <>
      <PageHead title={t("nav.tools")} />
      <ToolTabs />
      <VoiceTool />
    </>
  );
}
