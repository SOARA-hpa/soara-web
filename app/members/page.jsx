"use client";

import React, { useState } from "react";
import Image from "next/image";
import contentData from "../../data/content.json";
import membersData from "../../data/members.json";
import { useLanguage } from "../../contexts/LanguageContext";

// ▼ メンバーの追加・編集・並び替えは data/members.json を編集してください
const members = membersData;



const MembersPage = () => {
  const [hoveredMember, setHoveredMember] = useState(null);
  const { language } = useLanguage();
  const L = (jp, en) => (language === "en" ? en : jp);

  return (
    <div className="relative flex flex-col px-6 pb-20 pt-24 sm:px-8 lg:px-12">
      <div className="absolute inset-0 soara-grid pointer-events-none" aria-hidden />
      <div className="mx-auto flex w-full max-w-screen-xl flex-col gap-10">
        <header className="space-y-3 rounded-3xl bg-panel/90 p-8 shadow-soara ring-1 ring-line">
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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => {
            const displayImage =
              hoveredMember === member.name && member.altImage
                ? member.altImage
                : member.image;
            const displayName = language === "en" ? member.englishName : member.name;
            const subName = language === "en" ? member.name : member.englishName;
            return (
            <div
              key={member.name}
              className="flex h-full flex-col rounded-2xl bg-panel p-6 shadow-sm ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg"
              onMouseEnter={() => setHoveredMember(member.name)}
              onMouseLeave={() => setHoveredMember(null)}
            >
              <div className="mb-4 flex justify-center">
                <div className="relative h-32 w-32 overflow-hidden rounded-2xl ring-2 ring-sky/25">
                  <Image
                    src={displayImage}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
              </div>
              <div className="flex items-center justify-center gap-2">
                <span className="rounded-full bg-sky/15 px-3 py-1 text-xs font-semibold text-sky">
                  {member.position}
                </span>
              </div>
              <h2 className="mt-3 text-center text-2xl font-bold text-ink">
                {displayName}
              </h2>
              <p className="text-center text-sm text-ink-3">
                {subName}
              </p>
              <div className="mt-3 text-center text-sm text-ink-2">
                <p>{member.school}</p>
                <p>{member.grade}</p>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-2">
                {member.introduction}
              </p>
            </div>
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
    </div>
  );
};

export default MembersPage;
