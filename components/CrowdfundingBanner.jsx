"use client";

/**
 * CrowdfundingBanner — 全ページ下部に出るスリムな告知バー
 * データは data/content.json の "crowdfunding"。×で閉じるとそのタブでは再表示しません。
 */

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useCrowdfunding } from "./CrowdfundingCard";

export default function CrowdfundingBanner() {
  const { language } = useLanguage();
  const { cf, daysLeft, percent, active } = useCrowdfunding();
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(sessionStorage.getItem("soara-cf-banner") === "closed");
    } catch {
      setDismissed(false);
    }
  }, []);

  if (!active || dismissed) return null;

  const close = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem("soara-cf-banner", "closed");
    } catch {}
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3">
      <div className="soara-glass mx-auto flex max-w-3xl items-center gap-3 rounded-2xl px-4 py-3">
        <span className="relative hidden h-2 w-2 shrink-0 sm:flex" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hud opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-hud" />
        </span>
        <p className="min-w-0 flex-1 truncate text-sm text-ink-2">
          <span className="font-semibold text-ink">
            {language === "en" ? "Crowdfunding live" : "クラファン挑戦中"}
          </span>
          <span className="font-data text-hud"> {percent}%</span>
          {daysLeft !== null && (
            <span className="text-ink-3">
              {language === "en" ? ` ・ ${daysLeft} days left` : ` ・ 残り${daysLeft}日`}
            </span>
          )}
        </p>
        <a
          href={cf.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-lg bg-gradient-to-r from-[#369bff] to-[#0050a7] px-4 py-1.5 text-sm font-semibold text-white transition hover:brightness-110"
        >
          {language === "en" ? "Support" : "支援する"}
        </a>
        <button
          type="button"
          onClick={close}
          aria-label={language === "en" ? "Close" : "閉じる"}
          className="shrink-0 rounded-lg p-1 text-ink-3 transition hover:bg-panel-2 hover:text-ink"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
