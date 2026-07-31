"use client";

/**
 * InstagramFeed — 厳選したInstagram投稿を公式埋め込みで表示するセクション
 *
 * ▼ 使い方(編集ガイド)
 * data/content.json の "instagram" → "posts" に投稿URLを追加するだけです。
 *   例: "posts": [
 *     "https://www.instagram.com/p/XXXXXXXXXXX/",
 *     "https://www.instagram.com/reel/YYYYYYYYYYY/"
 *   ]
 * URLは Instagramアプリ/Webの投稿右上「…」→「リンクをコピー」で取得できます。
 * APIキーやトークンは不要です。
 */

import { useEffect, useRef } from "react";
import Image from "next/image";
import contentData from "../data/content.json";
import { useLanguage } from "../contexts/LanguageContext";

const EMBED_SCRIPT_SRC = "https://www.instagram.com/embed.js";

function useInstagramEmbedScript(enabled) {
  useEffect(() => {
    if (!enabled) return;

    const process = () => {
      if (window.instgrm?.Embeds?.process) {
        window.instgrm.Embeds.process();
      }
    };

    const existing = document.querySelector(`script[src="${EMBED_SCRIPT_SRC}"]`);
    if (existing) {
      process();
      return;
    }

    const script = document.createElement("script");
    script.src = EMBED_SCRIPT_SRC;
    script.async = true;
    script.onload = process;
    document.body.appendChild(script);
  }, [enabled]);
}

function InstagramEmbed({ url }) {
  const ref = useRef(null);

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-line bg-panel shadow-sm transition hover:-translate-y-1 hover:shadow-soara"
    >
      <blockquote
        className="instagram-media"
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        style={{
          background: "#101c2f",
          border: 0,
          margin: 0,
          maxWidth: "100%",
          minWidth: "unset",
          width: "100%",
        }}
      >
        {/* 埋め込み読込前のフォールバック */}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="block p-6 text-sm text-ink-3"
        >
          Instagramで見る ↗
        </a>
      </blockquote>
    </div>
  );
}

export default function InstagramFeed() {
  const { language } = useLanguage();
  const pick = (entry) => (language === "en" ? entry.en : entry.jp);
  const ig = contentData.instagram || {};
  const posts = ig.posts || [];
  const hasPosts = posts.length > 0;

  useInstagramEmbedScript(hasPosts);

  return (
    <section className="soara-social-section theme-dark relative px-6 py-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-screen-xl space-y-10">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-hud">
            Follow Us
          </p>
          <h3 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
            {ig.heading ? pick(ig.heading) : "最新の活動"}
          </h3>
          <p className="mt-3 text-lg text-ink-2">
            {ig.subheading ? pick(ig.subheading) : ""}
          </p>
        </div>

        {hasPosts ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((url) => (
              <InstagramEmbed key={url} url={url} />
            ))}
          </div>
        ) : (
          <a
            href={ig.profileUrl || "https://www.instagram.com/soara.hpa/"}
            target="_blank"
            rel="noopener noreferrer"
            className="soara-instagram-profile-card group relative isolate mx-auto flex min-h-[220px] max-w-2xl flex-col items-center justify-center gap-3 overflow-hidden rounded-lg border border-line p-10 text-center transition hover:-translate-y-1 hover:border-line-2"
          >
            <Image
              src="/images/social/instagram-card-bg.webp"
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 768px) 92vw, 630px"
              className="soara-instagram-profile-image object-cover"
            />
            <span className="soara-instagram-profile-overlay" aria-hidden="true" />
            <span className="soara-instagram-profile-content">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
              Instagram
            </span>
            <span className="text-xl font-bold text-ink">@soara.hpa</span>
            <span className="text-sm text-ink-2">
              {language === "en"
                ? "See our latest build photos and updates on Instagram"
                : "製作のようすや最新情報をInstagramで発信中"}
            </span>
            <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-sky group-hover:text-soara-200">
              {language === "en" ? "Open profile" : "プロフィールを見る"}
              <span aria-hidden>↗</span>
            </span>
            </span>
          </a>
        )}

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <a
            href={ig.profileUrl || "https://www.instagram.com/soara.hpa/"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 px-6 py-3 text-base font-semibold text-white shadow-lg transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
          >
            {language === "en" ? "Follow on Instagram" : "Instagramをフォロー"}
            <span aria-hidden>↗</span>
          </a>
          <a
            href={ig.xUrl || "https://x.com/soara_hpa"}
            target="_blank"
            rel="noopener noreferrer"
            className="soara-social-x-button inline-flex items-center gap-2 rounded-xl border border-line bg-panel px-6 py-3 text-base font-semibold text-ink shadow-lg transition hover:bg-panel-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-line-2"
          >
            {language === "en" ? "Follow on X" : "Xをフォロー"}
            <span aria-hidden>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
