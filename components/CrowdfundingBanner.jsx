"use client";

/**
 * CrowdfundingBanner — 全ページ下部に出るスリムな告知バー
 * データは data/content.json の "crowdfunding"。機体ページでは詳細へ進むまで表示を抑制します。
 */

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useLanguage } from "../contexts/LanguageContext";
import { useCrowdfunding } from "./CrowdfundingCard";

export default function CrowdfundingBanner() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const { cf, daysLeft, percent } = useCrowdfunding();
  const [dismissed, setDismissed] = useState(false);
  const [aircraftExploreReached, setAircraftExploreReached] = useState(false);

  useEffect(() => {
    setDismissed(false);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/aircraft") {
      setAircraftExploreReached(true);
      return undefined;
    }

    setAircraftExploreReached(false);
    const details = document.getElementById("aircraft-details");
    if (!details) {
      setAircraftExploreReached(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAircraftExploreReached(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(details);
    return () => observer.disconnect();
  }, [pathname]);

  const showBanner = Boolean(cf.enabled && cf.url);
  const visible =
    showBanner && !dismissed && !(pathname === "/aircraft" && !aircraftExploreReached);

  // バナー表示中はページ下部に余白を確保し、フッターなどが隠れないようにする
  useEffect(() => {
    if (!visible) return undefined;
    document.body.classList.add("soara-cf-banner-open");
    return () => document.body.classList.remove("soara-cf-banner-open");
  }, [visible]);

  if (!visible) {
    return null;
  }

  const close = () => {
    setDismissed(true);
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3">
      <div className="soara-glass mx-auto flex max-w-3xl items-center gap-3 rounded-2xl px-4 py-3">
        <span className="relative hidden h-2 w-2 shrink-0 sm:flex" aria-hidden>
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hud opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-hud" />
        </span>
        <p className="min-w-0 flex-1 truncate text-sm text-ink-2">
          <span className="font-semibold !text-white">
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
