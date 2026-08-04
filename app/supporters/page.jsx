"use client";

import { useLanguage } from "../../contexts/LanguageContext";
import CrowdfundingCard from "../../components/CrowdfundingCard";

export default function SupportersPage() {
  const { language } = useLanguage();
  const L = (jp, en) => (language === "en" ? en : jp);
  return (
    <div className="relative flex flex-col px-6 pb-20 pt-24 sm:px-8 lg:px-12">
      <div className="absolute inset-0 soara-grid pointer-events-none" aria-hidden />
      <div className="mx-auto flex w-full max-w-screen-xl flex-col gap-14">
        <header className="rounded-3xl bg-panel/90 p-8 shadow-soara ring-1 ring-line">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
            Supporters
          </p>
          <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold text-ink sm:text-5xl">
                {L("ご支援者様のご紹介", "Supporters")}
              </h1>
              <br/>
              <p className="text-lg text-ink-2">
                {L(
                  "チームをご支援いただいている企業・団体様をご紹介いたします。資金面のご支援だけでなく、メンタリング・物品提供・PR連携など様々な形でのご協力を歓迎しております。",
                  "We introduce the companies and organizations supporting our team. We welcome not only funding, but also mentoring, equipment support, and PR collaboration."
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/contacts"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#369bff] to-[#0050a7] px-5 py-3 text-base font-semibold text-white shadow-soara transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#369bff]"
              >
                {L("お問い合わせ", "Contact us")}
                <span aria-hidden>→</span>
              </a>
              <a
                href="/about#goals"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-panel px-5 py-3 text-base font-semibold text-sky ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0050a7]"
              >
                {L("目標を見る", "See our goals")}
              </a>
            </div>
          </div>
        </header>

        <CrowdfundingCard bare />

        <section className="rounded-3xl border border-line bg-panel p-8 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
                Gold Sponsor
              </p>
              <h2 className="text-3xl font-bold text-ink">
                {L(
                  "榎本機工株式会社 様",
                  "Enomoto Technology"
                )}
              </h2>
              <p className="text-base leading-relaxed text-ink-2">
                {L(
                  <>
                  榎本機工は創業115年。自動車部品を鍛造する日本唯一のサーボ駆動スクリュープレスメーカー！
                  <br/>
                  世界19カ国に輸出し、日本のものづくり技術の伝承と若手技術者の育成に力を注いでいます。
                  </>,
                  <>
                    Founded 115 years ago, Enomoto Technology is Japan's only servo-driven screw press manufacturer for forging automotive parts.
                    <br/>
                    They export to 19 countries worldwide and are dedicated to passing on Japan's manufacturing expertise and nurturing the next generation of engineers.
                  </>
                )}
              </p>
              <a
                href="https://www.enomt.co.jp/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky"
              >
                {L("公式ウェブサイト →", "Official Website →")}
              </a>
            </div>
            <div className="flex w-full max-w-md justify-center overflow-hidden rounded-2xl bg-white p-6 ring-1 ring-line">
              <img loading="lazy" decoding="async"
                src="/images/enomoto_logo.jpg"
                alt="榎本機工ロゴ"
                className="h-40 w-40 object-contain scale-[2]"
              />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-line bg-panel p-8 shadow-sm">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
                Special Partner
              </p>
              <h2 className="text-3xl font-bold text-ink">
                {L(
                  "東京理科大学鳥人間サークル鳥科 様",
                  "TUS Birdman Team “Torica”"
                )}
              </h2>
              <p className="text-base leading-relaxed text-ink-2">
                {L(
                  "東京理科大学鳥人間サークル鳥科は、鳥人間チーム最大規模の160名の部員を擁し、コンテスト出場常連の学生チームです。2025年の第47回大会では準優勝を果たしました。設計・製作のノウハウのご提供、メンタリング、さらにはCFRP桁のご提供に至るまで、全面的にご支援いただいています。",
                  "Torica is one of the largest Birdman teams with about 160 members and is a regular contest participant. They placed second in the 47th contest in 2025. We receive full support including design/build know-how, mentoring, and CFRP spar materials."
                )}
              </p>
              <a
                href="https://x.com/torica_official"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky"
              >
                {L("X（旧Twitter）を見る →", "View on X →")}
              </a>
            </div>
            <div className="flex w-full max-w-md justify-center rounded-2xl bg-white p-6 ring-1 ring-line">
              <img loading="lazy" decoding="async"
                src="/images/torica_logo.webp"
                alt="東京理科大学鳥人間サークル鳥科ロゴ"
                className="h-40 w-40 object-contain"
              />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
            {L("ご支援いただきたい内容", "How you can support")}
          </p>
          
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                title: L("技術連携", "Technical collaboration"),
                detail: L(
                  "設計・製作レビュー、材料/設備の提供、メンタリング",
                  "Design/build reviews, materials/equipment, mentoring"
                ),
              },
              {
                title: L("資金・物品サポート", "Funding & equipment"),
                detail: L(
                  "製作費・渡航費のご支援、工具や機材のご提供",
                  "Support for build and travel costs, tools and equipment"
                ),
              },
              {
                title: L("広報・コラボ", "PR & collaboration"),
                detail: L(
                  "共同イベント、講演、メディア露出、採用ブランディング",
                  "Joint events, talks, media exposure, recruiting branding"
                ),
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-panel p-6 shadow-sm ring-1 ring-line"
              >
                <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-ink-2">{item.detail}</p>
              </div>
            ))}
          </div>
          <p className="text-base !text-white">
            {L(
              "SOARAは、前例のない有志高校生チームとして鳥人間コンテストに挑み、またその過程でものづくりの面白さを同・次世代に広めることを目指して活動しています。しかしこれらの実現には、高額な開発・製作資金、設計・試作における技術的なサポートなど、高校生だけでは困難なことが多数存在しており、多くの方々のご支援が必要となります。",
              "SOARA challenges the Birdman Contest as a first-of-its-kind volunteer high school team and aims to spread the joy of making to our and the next generation. Achieving this requires significant funding and technical support for design and prototyping—help that is difficult for high school students alone."
            )}
          </p>
        </section>

        <section className="rounded-3xl bg-gradient-to-br from-sky/10 via-panel to-well p-8 shadow-soara ring-1 ring-[#369bff]/25">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] !text-white">
                Contact
              </p>
              <h2 className="text-3xl font-bold !text-white">
                {L("ご相談はこちらから", "Let's talk")}
              </h2>
              <p className="text-base !text-white">
                {L(
                  "高校生チームだからこそ学びに真摯で、動きが速いのが強みです。貴社・貴団体の強みと結びつく形での連携をご提案します。",
                  "As a high school team, we learn fast and move quickly. We propose collaborations that connect with your organization’s strengths."
                )}
              </p>            
              <p className="text-base !text-white">
                {L(
                  "私たちの目指す夢と目標にご共感いただいた皆さまからのご支援を、心よりお待ちしております。何卒よろしくお願い申し上げます。",
                  "We sincerely welcome support from those who share our dream and goals."
                )}
              </p>
              <br/>
              
            </div>
            <div className="rounded-2xl bg-panel p-6 shadow-sm ring-1 ring-line">
              <p className="text-sm font-semibold text-ink-2">SNS</p>
              <div className="mt-3 flex items-center gap-4">
                <a
                  href="https://www.instagram.com/soara.hpa/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-[#369bff] hover:text-sky"
                >
                  <img loading="lazy" decoding="async"
                    src="/images/instagram_logo.webp"
                    alt="Instagram"
                    className="h-5 w-5"
                  />
                  @soara.hpa
                </a>
                <a
                  href="https://x.com/soara_hpa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-[#369bff] hover:text-sky"
                >
                  <img loading="lazy" decoding="async" src="/images/x_logo_w.png" alt="X" className="h-4 w-4" />
                  @soara_hpa
                </a>
              </div>
              <p className="mt-4 text-sm text-ink-2">
                {L(
                  "活動の様子や技術解説を週次で発信予定です。是非フォローをお願いします。",
                  "We post weekly updates and technical explanations. Please follow us."
                )}
              </p>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-panel/85 p-5 shadow-sm ring-1 ring-line md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-ink-2">
              {L(
                "ご相談はこちらから。フォームまたはEメールでご連絡ください。",
                "Get in touch via the form or email."
              )}
            </p>
            <div className="flex flex-wrap items-center gap-3 md:flex-nowrap">
              <a
                href="/contacts"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0050a7] px-4 py-2.5 text-sm font-semibold text-white shadow-soara transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0050a7]"
              >
                {L("お問い合わせフォームへ", "Contact form")}
              </a>
              <a
                href="mailto:soara.hpa@gmail.com"
                className="inline-flex items-center gap-2 rounded-lg bg-panel px-4 py-2.5 text-sm font-semibold text-sky ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0050a7]"
              >
                soara.hpa@gmail.com
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
