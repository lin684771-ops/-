"use client";
import { useI18n } from "@/lib/i18n";
import { PageHead } from "@/components/ui";
import { DiceTool } from "@/components/tools/DiceTool";
import { ScoreTool } from "@/components/tools/ScoreTool";
import { VoiceTool } from "@/components/tools/VoiceTool";

export default function Table() {
  const { lang } = useI18n();
  const secs: [string, string, string][] = [["dice", "擲骰", "Dice"], ["score", "計分", "Score"], ["voice", "語音", "Voice"]];
  return (
    <>
      <PageHead title={lang === "zh" ? "桌面模式" : "Table Mode"} sub={lang === "zh" ? "主持人一頁搞定：擲骰、計分、語音" : "One page for hosts: dice, score and voice"} />
      <div className="sticky top-16 z-30 -mx-0 mb-6 border-y border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl gap-2 px-4 py-2 sm:px-5">{secs.map(([id, zh, en]) => <a key={id} href={`#${id}`} className="chip">{lang === "zh" ? zh : en}</a>)}</div>
      </div>
      <div className="mx-auto max-w-7xl space-y-16 px-0">
        <section id="dice" className="scroll-mt-32"><DiceTool /></section>
        <section id="score" className="scroll-mt-32"><ScoreTool /></section>
        <section id="voice" className="scroll-mt-32"><VoiceTool /></section>
      </div>
    </>
  );
}
