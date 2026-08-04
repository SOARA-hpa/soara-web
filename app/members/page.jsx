"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import contentData from "../../data/content.json";
import membersData from "../../data/members.json";
import { useLanguage } from "../../contexts/LanguageContext";

// ▼ メンバーの追加・編集・並び替えは data/members.json を編集してください
const members = membersData;



const MembersPage = () => {
  const [hoveredMember, setHoveredMember] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const triggerRefs = useRef([]);
  const profileContentRef = useRef(null);
  const profileDialogRef = useRef(null);
  const openedFromIndexRef = useRef(null);
  const profileWasOpenRef = useRef(false);
  const { language } = useLanguage();
  const L = (jp, en) => (language === "en" ? en : jp);
  const activeMember = activeIndex === null ? null : members[activeIndex];
  const isProfileOpen = activeIndex !== null;

  // ホバー時に切り替わる写真を先読みして、初回ホバー時のチラつきを防ぐ
  useEffect(() => {
    members.forEach((member) => {
      if (member.altImage) {
        const image = new window.Image();
        image.src = member.altImage;
      }
    });
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const scrollY = window.scrollY;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const previousStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      width: document.body.style.width,
      paddingRight: document.body.style.paddingRight,
    };
    const move = (direction) => {
      setActiveIndex((index) => (index + direction + members.length) % members.length);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") move(-1);
      if (event.key === "ArrowRight") move(1);
      if (event.key !== "Tab") return;
      const focusable = profileDialogRef.current?.querySelectorAll(
        'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = "100%";
    document.body.style.paddingRight = `${scrollbarWidth}px`;
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      Object.assign(document.body.style, previousStyles);
      window.scrollTo(0, scrollY);
      triggerRefs.current[openedFromIndexRef.current]?.focus();
    };
  // Keep the page lock stable while moving between members.
  }, [isProfileOpen]);

  useEffect(() => {
    if (activeIndex === null) {
      profileWasOpenRef.current = false;
      return;
    }
    requestAnimationFrame(() => {
      profileContentRef.current?.scrollTo({ top: 0, behavior: "auto" });
      if (!profileWasOpenRef.current) {
        profileDialogRef.current?.querySelector("button")?.focus();
      }
      profileWasOpenRef.current = true;
    });
  }, [activeIndex]);

  return (
    <div className="soara-members-page theme-light relative flex flex-col pb-20 pt-24">
      <div className="absolute inset-0 soara-grid pointer-events-none" aria-hidden />
      <div className="flex w-full flex-col gap-10">
        <header className="soara-members-header mx-auto w-full max-w-screen-xl space-y-3 px-6 sm:px-8 lg:px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
            Members
          </p>
          <h1 className="text-4xl font-bold text-ink sm:text-5xl">
            {L(
              "多様な背景が一つの翼になる",
              "Different backgrounds, one wing"
            )}
          </h1>
          <p className="text-lg text-ink-2">
            {L(
              `東京・山口・海外まで、${contentData.meta?.schools ?? 13}校から集まった${contentData.meta?.members ?? 21}名。役割も専門も異なる仲間が、同じ目標に向かって動いています。`,
              `${contentData.meta?.members ?? 21} members from ${contentData.meta?.schools ?? 13} schools across Tokyo, Yamaguchi, and overseas. Different roles, one shared goal.`
            )}
          </p>
        </header>

        <div className="soara-members-grid grid grid-cols-1">
          {members.map((member, index) => {
            const displayImage =
              hoveredMember === member.name && member.altImage
                ? member.altImage
                : member.image;
            const displayName = language === "en" ? member.englishName : member.name;
            const subName = language === "en" ? member.name : member.englishName;
            return (
            <article
              key={member.name}
              className={`soara-member-unit ${Math.floor(index / 2) % 2 === 1 ? "soara-member-unit-reverse" : ""}`}
              ref={(node) => { triggerRefs.current[index] = node; }}
              role="button"
              tabIndex={0}
              aria-label={L(`${member.name}のプロフィールを開く`, `Open ${member.englishName}'s profile`)}
              onClick={() => {
                openedFromIndexRef.current = index;
                setActiveIndex(index);
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openedFromIndexRef.current = index;
                  setActiveIndex(index);
                }
              }}
              onMouseEnter={() => setHoveredMember(member.name)}
              onMouseLeave={() => setHoveredMember(null)}
            >
              <div className="soara-member-photo relative overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  layoutId={`member-photo-${member.name}`}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Image
                    src={displayImage}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 25vw"
                  />
                </motion.div>
              </div>
              <div className="soara-member-info">
              <div className="flex items-center gap-2">
                <span className="soara-member-role text-xs font-semibold text-sky">
                  {member.position}
                </span>
              </div>
              <h2 className="soara-member-name mt-3 text-2xl font-bold text-ink">
                {displayName}
              </h2>
              <p className="soara-member-name-english text-sm text-ink-3">
                {subName}
              </p>
              <div className="soara-member-school mt-3 text-sm text-ink-2">
                <p>{member.school}</p>
                <p>{member.grade}</p>
              </div>
              <p className="soara-member-bio mt-4 flex-1 text-sm leading-relaxed text-ink-2">
                {member.introduction}
              </p>
              </div>
            </article>
            );
          })}
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-sky/10 via-panel to-well p-8 shadow-soara ring-1 ring-[#369bff]/25">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
                Recruiting
              </p>
              <h3 className="text-2xl font-bold text-ink">
                {L(
                  "ものづくりに挑みたい仲間を募集中",
                  "We’re recruiting makers"
                )}
              </h3>
              <p className="text-base text-ink-2">
                {L(
                  "設計・製作・電装・マーケティング・映像など、専門を問わず参画できます。",
                  "Join across design, fabrication, electronics, marketing, media, and more."
                )}
              </p>
            </div>
            <a
              href="/contacts"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0050a7] px-5 py-3 text-base font-semibold text-white shadow-soara transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0050a7]"
            >
              {L("加入・見学のご相談はこちらから", "Inquiries to join or visit")}
            </a>
          </div>
        </div>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {activeMember && (
              <>
                <motion.div
                  className="soara-member-profile-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  onMouseDown={(event) => {
                    if (event.target === event.currentTarget) setActiveIndex(null);
                  }}
                />
                <motion.article
                  ref={profileDialogRef}
                  className="soara-member-profile-view"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="member-profile-title"
                  initial={{ opacity: 0, scale: 0.985, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.985, y: 10 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.div
                    className="soara-member-profile-photo"
                    layoutId={`member-photo-${activeMember.name}`}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Image
                      src={activeMember.image}
                      alt={activeMember.name}
                      fill
                      sizes="(max-width: 1023px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </motion.div>
                  <div ref={profileContentRef} className="soara-member-profile-content">
                    <button
                      type="button"
                      className="soara-member-profile-close"
                      onClick={() => setActiveIndex(null)}
                      aria-label={L("メンバー詳細を閉じる", "Close member profile")}
                    >
                      <X aria-hidden="true" />
                    </button>
                    <p className="soara-member-profile-index" aria-hidden="true">
                      {String(activeIndex + 1).padStart(2, "0")}
                    </p>
                    <p className="soara-member-profile-role">{activeMember.position}</p>
                    <h2 id="member-profile-title" className="soara-member-profile-name">
                      {language === "en" ? activeMember.englishName : activeMember.name}
                    </h2>
                    <p className="soara-member-profile-name-en">
                      {language === "en" ? activeMember.name : activeMember.englishName}
                    </p>
                    <div className="soara-member-profile-school">
                      <p>{activeMember.school}</p>
                      <p>{activeMember.grade}</p>
                    </div>
                    <p className="soara-member-profile-bio">{activeMember.introduction}</p>
                    <nav className="soara-member-profile-nav" aria-label={L("メンバーを移動", "Browse members")}>
                      <button type="button" onClick={() => setActiveIndex((index) => (index - 1 + members.length) % members.length)}>
                        <ChevronLeft aria-hidden="true" />
                        <span>{L("前のメンバー", "Previous")}</span>
                      </button>
                      <span aria-live="polite">{activeIndex + 1} / {members.length}</span>
                      <button type="button" onClick={() => setActiveIndex((index) => (index + 1) % members.length)}>
                        <span>{L("次のメンバー", "Next")}</span>
                        <ChevronRight aria-hidden="true" />
                      </button>
                    </nav>
                  </div>
                </motion.article>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
};

export default MembersPage;
