"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { BookOpen, Compass, Plane, Radio, Rocket, Users } from "lucide-react";
import contentData from "../data/content.json";
import InstagramFeed from "../components/InstagramFeed";
import CrowdfundingCard from "../components/CrowdfundingCard";
import FlightReport from "../components/FlightReport";
import { useLanguage } from "../contexts/LanguageContext";

// ▼ ヒーローの写真スライドとメンバー顔写真は data/content.json で編集できます
//   (home.heroImages / home.faceGallery)
const heroImages = contentData.home.heroImages || [];
const faceGallery = contentData.home.faceGallery || [];
const exploreIcons = [Compass, Plane, Users, BookOpen, Rocket, Radio];
const WHEEL_THRESHOLD = 28;
const TOUCH_THRESHOLD = 42;

// メインヒーロー背景画像に重ねる夜間オーバーレイ(数値を下げると背景が透けます)
const heroOverlay = `linear-gradient(180deg, rgba(7,13,23,0.86) 0%, rgba(8,16,29,0.80) 50%, rgba(6,11,20,0.94) 100%)`;

function HomeIntro({ phase, onEnter, language }) {
  const [mounted, setMounted] = useState(false);
  const L = (jp, en) => (language === "en" ? en : jp);
  useEffect(() => setMounted(true), []);
  const intro = (
    <section
      className="soara-home-intro"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label="SOARA introduction"
    >
      <div className="soara-home-intro-sidebar-guide" aria-hidden="true" />
      <div className="soara-home-intro-logo" aria-hidden="true">
        <Image
          src="/logos/soara_logo_yoko_black_transparent.webp"
          alt=""
          fill
          sizes="(max-width: 767px) 240px, (max-width: 1440px) 440px, 560px"
          className="object-contain brightness-0 invert"
          priority
        />
      </div>
      <div className="soara-home-intro-content">
        <p className="soara-home-intro-eyebrow">
          <span aria-hidden="true" />
          2026 Birdman Contest Glider Division
        </p>
        <h1 className="soara-home-intro-title">
          <span className="soara-home-intro-title-line soara-home-intro-title-line-first">
            {L("常識の向こうへ、", "Beyond the limits,")}
          </span>
          <span className="soara-home-intro-title-line soara-home-intro-title-line-second">
            {language === "en" ? "beyond the blue sky." : <><span>碧空</span>の彼方へ。</>}
          </span>
        </h1>
        <button
          type="button"
          className="soara-home-intro-enter"
          onClick={onEnter}
          aria-label="SOARA公式サイトを見る"
        >
          <span>SCROLL TO ENTER</span>
          <span aria-hidden="true">↓</span>
        </button>
      </div>
    </section>
  );

  if (!mounted) {
    return <div className="soara-home-intro-fallback" aria-hidden="true" />;
  }
  return createPortal(intro, document.body);
}

function MissionBlock({ mission, index, reduceMotion }) {
  const blockRef = useRef(null);
  const videoRef = useRef(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const videos = mission.videos || (mission.video ? [mission.video] : []);
  const currentVideo = videos[currentVideoIndex];
  const hasMultipleVideos = videos.length > 1;
  const number = String(index + 1).padStart(2, "0");
  const englishTitle = index === 0 ? "FLY THE DREAM" : "SHARE THE JOY OF MAKING";

  useEffect(() => {
    const block = blockRef.current;
    if (!block) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setIsRevealed(true);
        }
      },
      { threshold: 0.5, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(block);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isInView && !reduceMotion) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView, reduceMotion, currentVideoIndex]);

  const handleVideoEnded = () => {
    if (hasMultipleVideos) {
      setCurrentVideoIndex((current) => (current + 1) % videos.length);
    }
  };

  const englishTitleLines = index === 1 ? ["SHARE THE JOY", "OF MAKING"] : [englishTitle];

  return (
    <section
      ref={blockRef}
      className={`soara-mission-block ${isRevealed || reduceMotion ? "is-revealed" : ""}`}
      data-direction={index === 0 ? "right" : "left"}
    >
      {currentVideo && (
        <video
          key={currentVideo}
          ref={videoRef}
          className="soara-mission-video"
          muted
          loop={!hasMultipleVideos}
          playsInline
          preload="metadata"
          aria-hidden="true"
          onEnded={handleVideoEnded}
        >
          <source src={currentVideo} type="video/mp4" />
        </video>
      )}
      <div className="soara-mission-video-overlay" aria-hidden="true" />
      <div className="soara-mission-center-statement">
        <span className="soara-mission-number">{number}</span>
        <h3 className="soara-mission-english-title">
          {englishTitleLines.map((line) => <span key={line}>{line}</span>)}
        </h3>
        <p className="soara-mission-japanese-title">{mission.title}</p>
      </div>
      <div className="soara-mission-description">
        <p className="soara-mission-description-eyebrow">{number} / {englishTitle}</p>
        <h3 className="soara-mission-description-title">{mission.title}</h3>
        <p className="soara-mission-description-body">{mission.description}</p>
        {mission.credit && <p className="soara-mission-source">{mission.credit}</p>}
      </div>
      <p className="soara-mission-scroll-guide" aria-hidden="true">SCROLL TO REVEAL <span>↓</span></p>
    </section>
  );
}

export default function Home() {
  const { language } = useLanguage();
  const L = (jp, en) => (language === "en" ? en : jp);
  const pick = (entry) => (language === "en" ? entry.en : entry.jp);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [faceIndex, setFaceIndex] = useState(0);
  const [introPhase, setIntroPhase] = useState("visible");
  const heroTitleRef = useRef(null);
  const postSloganRef = useRef(null);
  const introExitTimerRef = useRef(null);
  const introScrollTimerRef = useRef(null);
  const introWheelDeltaRef = useRef(0);
  const introTouchStartRef = useRef(null);
  const meta = contentData.meta || { members: 21, schools: 13, schoolsNote: "全国13校・アメリカ含む" };
  const homeMissions =
    language === "en"
      ? [
          {
            icon: "/images/icons/matsubara.jpg",
            title: "Make the dream of flying our own aircraft real",
            description:
              "By challenging together, we want to prove we can break through tough barriers.",
            video: "/videos/mission1.mp4",
            credit: "Source: YTV official Birdman Contest YouTube channel",
          },
          {
            icon: "/images/icons/partial_blur.webp",
            title:
              "Share the joy of making with our and the next generation",
            description:
              "We want to inspire more peers to choose STEM and making through SOARA.",
            videos: [
              "/videos/mission2-1.mp4",
              "/videos/mission2-2.mp4",
              "/videos/mission2-3.mp4",
              "/videos/mission2-4.mp4",
            ],
            credit: "Source: SOARA member footage",
          },
        ]
      : contentData.home.missions;
  const goal2026 =
    language === "en"
      ? {
          label: "Goal 2026",
          headline: "Achieve a 200m glide at Lake Biwa",
          description:
            "We analyze past records, design for stability, and prepare the team to break the next barrier in the glider division.",
        }
      : contentData.home.goal2026;
  const goalHeadlineLines =
    language === "jp" && goal2026.headline === "私たちが挑んだ「200m」という壁"
      ? ["私たちが挑んだ、", "「200m」", "という壁"]
      : [goal2026.headline];
  const pageNavigation =
    language === "en"
      ? [
          {
            href: "/about",
            icon: "📖",
            title: "About SOARA",
            description: "Mission details and team history",
          },
          {
            href: "/aircraft",
            icon: "✈️",
            title: "Aircraft",
            description: "The aircraft we designed and built",
          },
          {
            href: "/members",
            icon: "👥",
            title: "Members",
            description: "Meet the people building SOARA",
          },
          {
            href: "/supporters",
            icon: "🤝",
            title: "For supporters",
            description: "Partners and support opportunities",
          },
          {
            href: "/birdman",
            icon: "🌊",
            title: "What is Birdman?",
            description: "Contest history and why we challenge it",
          },
          {
            href: "/blog",
            icon: "📝",
            title: "Blog",
            description: "Latest updates on design, build, and events",
          },
        ]
      : contentData.home.pageNavigation;
  const notifications =
    language === "en"
      ? [
          { date: "2026/1/06", title: "Completed spar testing" },
          { date: "2025/11/14", title: "Website redesign launched" },
          { date: "2025/10/27", title: "Started work at our temporary workshop" },
          {
            date: "2025/10/06",
            title: "Partnered with TUS Birdman Team Torica",
          },
          {
            date: "2025/9/17",
            title: "Temporary workshop location confirmed with support",
          },
          {
            date: "2025/9/13",
            title: "Joined HoPE-hosted fall exchange event",
          },
          {
            date: "2025/7/30",
            title: "Preparing aircraft design explanations on the aircraft page",
          },
          { date: "2025/7/28", title: "Official website launched" },
        ]
      : contentData.home.notifications;

  useEffect(() => {
    const isIntroActive = introPhase === "visible" || introPhase === "leaving";
    const surface = document.querySelector(".soara-surface");
    if (!isIntroActive) {
      surface?.removeAttribute("inert");
      surface?.removeAttribute("data-intro-state");
      document.body.classList.remove("soara-intro-open");
      return undefined;
    }
    surface?.setAttribute("inert", "");
    surface?.setAttribute("data-intro-state", introPhase);
    document.body.classList.add("soara-intro-open");
    return () => {
      surface?.removeAttribute("inert");
      document.body.classList.remove("soara-intro-open");
    };
  }, [introPhase]);

  useEffect(() => () => {
    if (introExitTimerRef.current) window.clearTimeout(introExitTimerRef.current);
    if (introScrollTimerRef.current) window.clearTimeout(introScrollTimerRef.current);
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(media.matches);
    const handler = (event) => setReduceMotion(event.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reduceMotion || heroImages.length <= 1) return;
    const timer = window.setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [currentSlide, reduceMotion]);

  useEffect(() => {
    if (heroImages.length < 2) return;
    const next = heroImages[(currentSlide + 1) % heroImages.length];
    const previous = heroImages[(currentSlide - 1 + heroImages.length) % heroImages.length];
    [next, previous].forEach((slide) => {
      const image = new window.Image();
      image.src = slide.src;
      image.decode?.().catch(() => {});
    });
  }, [currentSlide]);

  useEffect(() => {
    const interval = setInterval(() => {
      setFaceIndex((prev) => (prev + 2) % faceGallery.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // 次に表示する顔写真2枚を先読みして、切り替え時のチラつきを防ぐ
  useEffect(() => {
    if (faceGallery.length === 0) return;
    [2, 3].forEach((offset) => {
      const image = new window.Image();
      image.src = faceGallery[(faceIndex + offset) % faceGallery.length];
    });
  }, [faceIndex]);




  const goToSlide = (nextIndex) => {
    const safeIndex =
      ((nextIndex % heroImages.length) + heroImages.length) % heroImages.length;
    setCurrentSlide(safeIndex);
  };

  const startIntroExit = useCallback(() => {
    if (introPhase === "leaving" || introPhase === "entered") return;
    window.scrollTo(0, 0);
    setIntroPhase("leaving");
    window.dispatchEvent(new CustomEvent("soara:site-entered"));
    introScrollTimerRef.current = window.setTimeout(() => {
      const target = postSloganRef.current;
      if (target) {
        const mobileHeaderOffset = window.innerWidth < 1024 ? 68 : 0;
        window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - mobileHeaderOffset);
      }
    }, reduceMotion ? 0 : 220);
    introExitTimerRef.current = window.setTimeout(() => {
      setIntroPhase("entered");
      postSloganRef.current?.focus({ preventScroll: true });
    }, reduceMotion ? 200 : 1080);
  }, [introPhase, reduceMotion]);

  useEffect(() => {
    if (introPhase !== "visible") return undefined;
    const onWheel = (event) => {
      if (event.deltaY <= 0) return;
      introWheelDeltaRef.current += event.deltaY;
      if (introWheelDeltaRef.current >= WHEEL_THRESHOLD) startIntroExit();
    };
    const onTouchStart = (event) => {
      const touch = event.touches[0];
      introTouchStartRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
    };
    const onTouchMove = (event) => {
      const touch = event.touches[0];
      const start = introTouchStartRef.current;
      if (!touch || !start) return;
      const deltaY = start.y - touch.clientY;
      const deltaX = Math.abs(start.x - touch.clientX);
      if (deltaY >= TOUCH_THRESHOLD && deltaY > deltaX) startIntroExit();
    };
    const onKeyDown = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(event.key)) {
        event.preventDefault();
        startIntroExit();
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [introPhase, startIntroExit]);

  return (
    <div className="soara-home relative flex min-h-screen flex-col">
      {introPhase !== "entered" && (
        <HomeIntro phase={introPhase} onEnter={startIntroExit} language={language} />
      )}
      <div className="pointer-events-none absolute inset-0 soara-grid" aria-hidden />
      <section id="main-hero" className="soara-home-hero theme-dark-gradient relative isolate overflow-hidden px-6 pb-16 pt-28 sm:px-8 lg:px-12">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/images/website-hero-mk3.webp')" }}
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10"
          style={{ background: heroOverlay }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 -z-5 soara-grid opacity-100 mix-blend-multiply"
          aria-hidden
        />
        <div className="soara-hero-shell">
          <div className="soara-hero-content space-y-8">
            <div className="space-y-4">
              <p className="soara-hero-eyebrow inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] text-hud">
                <span className="h-px w-8 bg-hud/60" aria-hidden />
                2026 Birdman Contest Glider Division
              </p>
              <h1 ref={heroTitleRef} tabIndex={-1} className="soara-hero-slogan text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-[52px]">
                <span className="soara-hero-slogan-line soara-hero-slogan-line-first">
                  {L("常識の向こうへ、", "Beyond the limits,")}
                </span>
                <span className="soara-hero-slogan-line soara-hero-slogan-line-second">
                  {L("碧空の彼方へ。", "beyond the blue sky.")}
                </span>
              </h1>
              <p className="soara-hero-english mt-3 text-base font-semibold tracking-tight text-ink sm:text-lg lg:text-xl">
                {L(
                  "Beyond the limits, beyond the blue sky.",
                  "A high school team aiming to soar at Birdman 2026."
                )}
              </p>
            <div className="soara-hero-description max-w-2xl space-y-8 text-lg leading-relaxed text-ink-2">
              <p>
                {L(
                  `全国と海外から集まった${meta.members}人の高校生が、史上初の高校生有志チームとして2026年鳥人間コンテスト滑空機部門に出場しました。`,
                  `SOARA is a team of ${meta.members} high school students from across Japan and overseas — the first-ever volunteer high school team to compete in the Birdman Contest glider division.`
                )}
              </p>
              <p>
                {L(
                  "自分たちで設計し、自分たちの手で作った機体で琵琶湖の空へ。挑戦はここで終わりではなく、ものづくりを楽しむ仲間を増やしながら次の一歩へ進みます。",
                  "We designed and built our aircraft ourselves, and flew it over Lake Biwa. The challenge does not end here — we keep growing a community that enjoys making things."
                )}
                </p>
              </div>
            </div>

            <div className="soara-hero-actions flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="/supporters"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#369bff] to-[#0050a7] px-6 py-3 text-base font-semibold text-white shadow-soara transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#369bff]"
              >
                {L("サポーターになる", "Become a supporter")}
                <span aria-hidden>→</span>
              </a>
              <a
                href="https://forms.gle/2vZGsXn6kLM6GRZv8"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#369bff] bg-panel px-6 py-3 text-base font-semibold text-sky transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#369bff]"
              >
                {L("メンバーになる", "Join the team")}
                <span aria-hidden>↗</span>
              </a>
              <a
                href="/about#mission-detail"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-panel px-6 py-3 text-base font-semibold text-sky shadow-sm ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0050a7]"
              >
                {L("ミッションを見る", "See our mission")}
              </a>
            </div>

          </div>

        </div>
      </section>

      <div ref={postSloganRef} id="home-after-slogan" tabIndex={-1}>
        <FlightReport />
      </div>

      <CrowdfundingCard />

      <section className="soara-intro-media-section">
          <div className="soara-hero-media-grid relative">
            <div className="absolute inset-0 -z-10 translate-x-6 translate-y-6 rounded-3xl bg-gradient-to-br from-sky/10 via-panel to-well blur-2xl" />
            <div className="soara-hero-carousel relative overflow-hidden rounded-3xl border border-line bg-panel shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-black/0" />
              <div className="soara-carousel-viewport relative h-[360px] w-full overflow-hidden sm:h-[420px]">
                {heroImages.map((image, index) => {
                  // 現在のスライドと前後1枚だけ読み込む(初回に全枚数を取得しない)
                  const gap = Math.abs(index - currentSlide);
                  const distance = Math.min(gap, heroImages.length - gap);
                  const shouldLoad = distance <= 1;
                  return (
                    <div
                      key={image.src}
                      aria-hidden={index !== currentSlide}
                      className={`soara-carousel-slide ${index === currentSlide ? "is-active" : ""}`}
                    >
                      {shouldLoad && (
                        <img
                          src={image.src}
                          alt={pick(image.caption)}
                          className="h-full w-full object-cover"
                          decoding="async"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-xl bg-black/40 px-4 py-3 text-white backdrop-blur">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/80">
                    SOARA Photo Gallery
                  </p>
                  <p className="text-sm font-semibold">
                    {pick(heroImages[currentSlide].caption)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToSlide(currentSlide - 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    aria-label={L("前の写真", "Previous photo")}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(currentSlide + 1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    aria-label={L("次の写真", "Next photo")}
                  >
                    →
                  </button>
                </div>
              </div>
              <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => goToSlide(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      currentSlide === index
                        ? "w-6 bg-panel"
                        : "w-2.5 bg-white/60"
                    }`}
                    aria-label={L(
                      `写真 ${index + 1} に切り替え`,
                      `Switch to photo ${index + 1}`
                    )}
                  />
                ))}
              </div>
            </div>
            <div className="soara-member-preview-stack mt-4 rounded-2xl border border-line bg-panel/90 p-4 shadow-sm lg:mt-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-3">
                Meet the Faces
              </p>
              <div className="mt-3 grid gap-3">
                {[0, 1].map((offset) => {
                  const src = faceGallery[(faceIndex + offset) % faceGallery.length];
                  return (
                    <Link
                      key={src}
                      href="/members"
                      className="soara-member-preview-item group relative block h-36 overflow-hidden rounded-xl bg-panel-2 ring-1 ring-line"
                    >
                      <img
                        src={src}
                        alt={L("SOARAメンバー", "SOARA member")}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="soara-member-preview-label absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-3 py-2 text-xs font-semibold text-white">
                        {L("メンバー紹介へ →", "Meet the members →")}
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
      </section>

      <section className="soara-home-mission" aria-labelledby="mission-title">
        <header className="soara-mission-intro">
          <div className="soara-mission-intro-inner">
            <p className="soara-mission-intro-eyebrow">Mission</p>
            <h2 id="mission-title" className="soara-mission-intro-title">
              {L("SOARAのミッション", "SOARA’s Mission")}
            </h2>
            <p className="soara-mission-intro-lead">
              {L(
                "飛ばす夢とものづくりの楽しさ、両方を次世代に届けるための2本柱です。",
                "Two pillars to deliver both the dream of flight and the joy of making to the next generation."
              )}
            </p>
          </div>
        </header>
        <div className="soara-mission-stage">
          {homeMissions.map((mission, index) => (
            <MissionBlock
              key={mission.title}
              mission={mission}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>
      </section>

      <section className="soara-home-target theme-light px-6 py-16 sm:px-8 lg:px-12">
        <div className="soara-challenge-inner mx-auto max-w-screen-xl overflow-hidden rounded-3xl border border-[#369bff]/20 bg-gradient-to-br from-sky/10 via-panel to-well shadow-soara">
          <div className="soara-challenge-layout grid gap-10 p-10 lg:p-12">
            <div className="soara-challenge-copy space-y-5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
                {goal2026.label}
              </p>
              <h3 className="soara-challenge-title text-3xl font-bold text-ink">
                {goalHeadlineLines.map((line, index) => (
                  <span key={`${line}-${index}`}>
                    {line === "「200m」" ? (
                      <span className="soara-challenge-distance">
                        <span className="soara-challenge-bracket soara-challenge-bracket-open">「</span>
                        200m
                        <span className="soara-challenge-bracket soara-challenge-bracket-close">」</span>
                      </span>
                    ) : (
                      line
                    )}
                  </span>
                ))}
              </h3>
              <p className="text-lg leading-relaxed text-ink-2 whitespace-pre-line">
                {goal2026.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/about#goals"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0050a7] px-5 py-3 text-base font-semibold text-white shadow-soara transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0050a7]"
                >
                  {L("なぜ200mなのか詳しく見る", "Why 200m?")}
                  <span aria-hidden>→</span>
                </a>
                <a
                  href="/aircraft"
                  className="inline-flex items-center gap-2 rounded-xl bg-panel px-5 py-3 text-base font-semibold text-sky ring-1 ring-[#369bff]/30 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0050a7]"
                >
                  {L("機体を見る", "See aircraft")}
                </a>
              </div>
            </div>
            <div className="soara-challenge-media relative lg:-mt-6">
              <div className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-2xl bg-gradient-to-br from-[#369bff]/25 via-panel to-transparent blur-2xl" />
              <div className="space-y-4">
                <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-lg">
                    <img
                      src="/analysis/flight-path.png"
                      alt={L("定常滑空の軌道図", "Glide flight path")}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                </div>
                <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-lg">
                    <img
                      src="/analysis/torica-25.webp"
                      alt={L("鳥人間コンテストの記録推移", "Birdman contest record trends")}
                      className="h-56 w-full object-cover sm:h-64"
                      loading="lazy"
                      decoding="async"
                    />
                    <p className="border-t border-line px-4 py-2 text-xs text-ink-3">
                      {L(
                        "433mを記録した理想的な滑空 | 出典：ytv公式鳥人間コンテストYoutubeチャンネル",
                        "Ideal 433m glide | Source: YTV official Birdman Contest YouTube"
                      )}
                    </p>
                  </div>
                </div>
            </div>
           
          </div>
        </div>
      </section>

      <section className="soara-explore-section theme-dark bg-panel px-6 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-screen-xl space-y-10">
          <div className="soara-explore-heading text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
              Explore
            </p>
            <h3 className="mt-2 text-3xl font-bold text-ink sm:text-4xl">
              {L("もっと知る", "Explore more")}
            </h3>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {pageNavigation.map((nav, index) => {
              const ExploreIcon = exploreIcons[index % exploreIcons.length];
              return (
              <a
                key={nav.href}
                href={nav.href}
                className="soara-explore-card group relative block overflow-hidden p-7"
              >
                <div className="relative flex items-start gap-4">
                  <div className="soara-explore-icon flex h-11 w-11 shrink-0 items-center justify-center">
                    <ExploreIcon aria-hidden="true" strokeWidth={1.65} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-xl font-semibold text-ink">
                      {nav.title}
                    </h4>
                    <p className="text-sm text-ink-2">{nav.description}</p>
                    <span className="soara-explore-link inline-flex items-center gap-2 text-sm font-semibold text-sky">
                      {L("詳しく見る", "Learn more")}
                      <span aria-hidden>→</span>
                    </span>
                  </div>
                </div>
              </a>
              );
            })}
          </div>
        </div>
      </section>

      <InstagramFeed />

      <section className="soara-home-news theme-light px-6 pb-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-screen-xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
                News
              </p>
              <h3 className="mt-2 text-3xl font-bold text-ink">
                {L("お知らせ", "News")}
              </h3>
            </div>
            <a
              href="/supporters"
              className="hidden items-center gap-2 rounded-xl bg-panel px-4 py-2 text-sm font-semibold text-sky ring-1 ring-line transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0050a7] sm:inline-flex"
            >
              {L("サポートのご相談はこちら", "Support inquiries")}
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line bg-panel shadow-sm">
            {notifications.map((notification, index) => (
              <div
                key={`${notification.date}-${notification.title}`}
                className={`flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:gap-6 ${
                  index !== notifications.length - 1
                    ? "border-b border-line"
                    : ""
                }`}
              >
                <span className="w-32 shrink-0 text-sm font-semibold text-ink-3">
                  {notification.date}
                </span>
                <p className="text-base font-medium text-ink">
                  {notification.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
