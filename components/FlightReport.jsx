"use client";

/**
 * FlightReport — 大会フライトの報告バナー(トップページ最上部)
 * 文言・写真・放送日は data/content.json の "flightReport" で編集できます。
 * enabled: false にすると非表示になります。
 */

import { useEffect, useState } from "react";
import contentData from "../data/content.json";
import { useLanguage } from "../contexts/LanguageContext";

function useBroadcastCountdown(dateStr, enabled) {
  const [parts, setParts] = useState(null);

  useEffect(() => {
    if (!enabled || !dateStr) return;
    const target = new Date(dateStr).getTime();
    const tick = () => {
      const diff = target - Date.now();
      if (diff <= 0) {
        setParts({ finished: true });
        return;
      }
      const total = Math.floor(diff / 1000);
      setParts({
        finished: false,
        days: Math.floor(total / 86400),
        hours: Math.floor((total % 86400) / 3600),
        minutes: Math.floor((total % 3600) / 60),
        seconds: total % 60,
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [dateStr, enabled]);

  return parts;
}

function Unit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-data text-2xl font-bold text-hud [text-shadow:0_0_14px_rgba(0,212,255,0.45)] sm:text-3xl">
        {String(value).padStart(2, "0")}
      </span>
      <span className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-ink-3">
        {label}
      </span>
    </div>
  );
}

export default function FlightReport() {
  const { language } = useLanguage();
  const pick = (entry) => (entry ? (language === "en" ? entry.en : entry.jp) : "");
  const fr = contentData.flightReport || {};
  const bc = fr.broadcast || {};
  const countdown = useBroadcastCountdown(bc.date, Boolean(fr.enabled && bc.enabled));
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 120);
    return () => clearTimeout(t);
  }, []);

  if (!fr.enabled) return null;

  return (
    <section className="theme-dark relative isolate left-1/2 right-1/2 w-screen -translate-x-1/2 overflow-hidden bg-canvas">
      <div className="relative min-h-[88vh]">
        {fr.photo ? (
          <>
            <img loading="lazy" decoding="async"
              src={fr.photo}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,13,23,0.72)_0%,rgba(7,13,23,0.58)_38%,rgba(7,13,23,0.88)_78%,rgba(7,13,23,0.97)_100%)]"
              aria-hidden
            />
          </>
        ) : (
          // 写真を使わない場合: 夜明けの空を思わせるグラデーションで見せる
          <div
            className="absolute inset-0 bg-[linear-gradient(175deg,#0a1b33_0%,#0b2a4a_28%,#0a1322_62%,#070d17_100%)]"
            aria-hidden
          />
        )}
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(0,212,255,0.20),transparent_42%),radial-gradient(circle_at_82%_8%,rgba(54,155,255,0.18),transparent_38%)]"
          aria-hidden
        />
        <div className="absolute inset-0 soara-grid opacity-20" aria-hidden />

        {/* 滑空の軌跡: 写真の代わりに機体の飛行を線で描く(自前のSVG) */}
        {!fr.photo && (
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1200 700"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden
          >
            <defs>
              <linearGradient id="fr-trail" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00d4ff" stopOpacity="0" />
                <stop offset="45%" stopColor="#00d4ff" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#4db3ff" stopOpacity="0.9" />
              </linearGradient>
            </defs>
            <path
              d="M-40 210 C 280 250, 520 330, 780 430 S 1120 590, 1260 640"
              fill="none"
              stroke="url(#fr-trail)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="motion-safe:[stroke-dasharray:1800] motion-safe:[stroke-dashoffset:1800] motion-safe:animate-[frTrail_2.8s_ease-out_0.3s_forwards]"
            />
            <path
              d="M-40 260 C 300 300, 560 380, 820 470 S 1140 620, 1260 670"
              fill="none"
              stroke="#33507a"
              strokeWidth="1"
              strokeOpacity="0.5"
              strokeDasharray="6 10"
            />
          </svg>
        )}

        <div className="relative mx-auto flex min-h-[88vh] max-w-screen-xl flex-col justify-end px-6 pb-14 pt-32 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
          <div
            className={`transition-all duration-[1200ms] ease-out ${
              revealed ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-hud sm:text-sm">
              <span className="h-px w-10 bg-hud/60" aria-hidden />
              {pick(fr.eyebrow)}
            </p>

            {/* 主役: 一言だけ。記録や数字は載せない */}
            <h1 className="mt-5 text-[3rem] font-bold leading-[1.02] tracking-tight text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.6)] sm:text-[5rem] lg:text-[7rem]">
              {pick(fr.headline)}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90 sm:text-xl sm:leading-9">
              {pick(fr.lead)}
            </p>
            <p className="mt-3 max-w-2xl text-base text-white/70">
              {pick(fr.thanks)}
            </p>

            {bc.enabled && (
              <div className="mt-9 inline-flex flex-col gap-3 rounded-2xl border border-hud/25 bg-[#070d17]/70 px-5 py-4 backdrop-blur sm:flex-row sm:items-center sm:gap-6 sm:px-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-hud">
                    {countdown?.finished
                      ? language === "en"
                        ? "On air"
                        : "放送されました"
                      : pick(bc.label)}
                  </p>
                  <p className="mt-1 text-sm text-white/80">{pick(bc.detail)}</p>
                </div>
                {countdown && !countdown.finished && (
                  <div className="flex items-center gap-4 sm:border-l sm:border-line sm:pl-6">
                    <Unit value={countdown.days} label={language === "en" ? "Days" : "日"} />
                    <Unit value={countdown.hours} label={language === "en" ? "Hrs" : "時"} />
                    <Unit value={countdown.minutes} label={language === "en" ? "Min" : "分"} />
                    <Unit value={countdown.seconds} label={language === "en" ? "Sec" : "秒"} />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
