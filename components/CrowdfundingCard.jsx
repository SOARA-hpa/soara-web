"use client";

/**
 * CrowdfundingCard — クラウドファンディングの進捗CTAカード
 * データは data/content.json の "crowdfunding" を編集(金額・支援者数は手動転記)。
 * enabled: false で非表示。
 */

import { useEffect, useState } from "react";
import contentData from "../data/content.json";
import { useLanguage } from "../contexts/LanguageContext";

export function useCrowdfunding() {
  const base = contentData.crowdfunding || {};
  // 初期値は content.json、その後 /api/crowdfunding でCAMPFIREの最新値に自動更新
  const [live, setLive] = useState(null);
  const [daysLeft, setDaysLeft] = useState(null);

  useEffect(() => {
    if (!base.enabled) return;
    let cancelled = false;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    fetch("/api/crowdfunding", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data && typeof data.currentAmount === "number") {
          setLive(data);
        }
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(timeout));
    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(timeout);
    };
  }, [base.enabled]);

  const cf = { ...base, ...(live || {}) };

  useEffect(() => {
    if (!cf.endDate) return;
    const diff = new Date(cf.endDate).getTime() - Date.now();
    setDaysLeft(Math.max(0, Math.ceil(diff / 86400000)));
  }, [cf.endDate]);

  const safeCurrentAmount = Number(cf.currentAmount) || 0;
  const safeTargetAmount = Number(cf.targetAmount) || 0;
  const progressPercentage =
    safeTargetAmount > 0
      ? Math.min(100, Math.max(0, (safeCurrentAmount / safeTargetAmount) * 100))
      : 0;
  const percent = Math.round(progressPercentage);
  const active =
    Boolean(base.enabled && cf.url) && (daysLeft === null || daysLeft > 0);

  return { cf, daysLeft, percent, progressPercentage, active };
}

export default function CrowdfundingCard({ bare = false }) {
  const { language } = useLanguage();
  const pick = (entry) => (entry ? (language === "en" ? entry.en : entry.jp) : "");
  const { cf, daysLeft, percent, progressPercentage, active } = useCrowdfunding();

  if (!active) return null;

  return (
    <section className={bare ? "" : "px-6 py-10 sm:px-8 lg:px-12"}>
      <div className="hud-glow relative mx-auto max-w-screen-xl overflow-hidden rounded-[28px] border border-hud/25 bg-panel/85 p-6 backdrop-blur sm:p-8">
        <div className="pointer-events-none absolute inset-0 soara-grid opacity-30" aria-hidden />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-hud">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hud opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-hud" />
              </span>
              Crowdfunding
            </p>
            <h3 className="text-2xl font-bold text-ink sm:text-3xl">
              {pick(cf.title)}
            </h3>
            <p className="text-base leading-relaxed text-ink-2">
              {pick(cf.message)}
            </p>
            <p className="text-xs text-ink-3">{pick(cf.note)}</p>
          </div>

          <div className="w-full max-w-md space-y-4">
            {/* 進捗バー: 0 → 目標を滑走路に見立てる */}
            <div>
              <div className="flex items-end justify-between text-sm text-ink-3">
                <span className="font-data text-2xl font-bold text-ink">
                  {(cf.currentAmount ?? 0).toLocaleString()}
                  <span className="ml-1 text-sm font-normal text-ink-3">円</span>
                </span>
                <span>
                  {language === "en" ? "Goal" : "目標"}{" "}
                  {(cf.targetAmount ?? 0).toLocaleString()}円
                </span>
              </div>
              <div
                className="soara-crowdfunding-progress"
                role="progressbar"
                aria-label={language === "en" ? "Crowdfunding progress" : "クラウドファンディング達成率"}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
              >
                <div
                  className="soara-crowdfunding-progress-fill"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
              <div className="mt-2 flex justify-between text-sm">
                <span className="font-data font-semibold text-hud">{percent}%</span>
                <span className="text-ink-3">
                  {language === "en" ? "Supporters" : "支援者"}{" "}
                  <span className="font-data text-ink">{cf.supporters ?? 0}</span>
                  {language === "en" ? "" : "人"}
                  {daysLeft !== null && (
                    <>
                      {" ・ "}
                      {language === "en" ? "Days left" : "残り"}{" "}
                      <span className="font-data text-ink">{daysLeft}</span>
                      {language === "en" ? "" : "日"}
                    </>
                  )}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={cf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#369bff] to-[#0050a7] px-6 py-3 text-base font-semibold text-white shadow-soara transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#369bff]"
              >
                {language === "en" ? "Support on CAMPFIRE" : "CAMPFIREで支援する"}
                <span aria-hidden>↗</span>
              </a>
              <a
                href={cf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-panel px-6 py-3 text-base font-semibold text-sky transition hover:bg-panel-2"
              >
                {language === "en" ? "Details" : "詳しく見る"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
