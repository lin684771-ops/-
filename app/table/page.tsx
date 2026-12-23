"use client";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { PageHead } from "@/components/ui";
import { DiceTool } from "@/components/tools/DiceTool";
import { ScoreTool } from "@/components/tools/ScoreTool";
import { VoiceTool } from "@/components/tools/VoiceTool";
import { TokenTool } from "@/components/tools/TokenTool";
import { TimerTool } from "@/components/tools/TimerTool";
import { RandomTool } from "@/components/tools/RandomTool";
import { RulesTool } from "@/components/tools/RulesTool";

export default function Table() {
  const { lang } = useI18n(); const zh = lang === "zh";
  const tabs: [string, string, string, string, JSX.Element][] = [
    ["dice", "🎲", "擲骰", "Dice", <DiceTool />], ["score", "📊", "計分", "Score", <ScoreTool />], ["token", "🪙", "Token", "Tokens", <TokenTool />],
    ["timer", "⏳", "沙漏", "Timer", <TimerTool />], ["random", "🃏", "先手・抽牌", "Random", <RandomTool />], ["rules", "📖", "規則查詢", "Rules", <RulesTool />], ["voice", "🎙", "語音", "Voice", <VoiceTool />],
  ];
  const [cur, setCur] = useState("dice");
  return (
    <>
      <PageHead title={zh ? "桌遊助手" : "Game Helper"} sub={zh ? "骰子、計分、Token、沙漏、抽牌、規則查詢——當你的桌遊配件。" : "Dice, score, tokens, timer, cards and rules — your table companion."} />
      <div className="sticky top-16 z-30 mb-6 border-y border-line bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-2 sm:px-5">{tabs.map(([id, e, zt, en]) => <button key={id} onClick={() => setCur(id)} className={`chip whitespace-nowrap ${cur === id ? "on" : ""}`}>{e} {zh ? zt : en}</button>)}</div>
      </div>
      <div className="mx-auto max-w-7xl">{tabs.find((t) => t[0] === cur)![4]}</div>
    </>
  );
}
