"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

const modalMotion = {
  initial: { opacity: 0, scale: 0.98, y: 12 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.98, y: 12 },
};

export default function BlogPage() {
  const { language } = useLanguage();
  const L = (jp, en) => (language === "en" ? en : jp);
  const [activePost, setActivePost] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch("/api/posts");
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-xl text-ink-2">
          {L("読み込み中...", "Loading...")}
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex flex-col px-6 pb-20 pt-24 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute inset-0 soara-grid" aria-hidden />
      <div className="mx-auto flex w-full max-w-screen-xl flex-col gap-10">
        <header className="rounded-3xl bg-panel/90 p-8 shadow-soara ring-1 ring-line">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
                Blog
              </p>
              <h1 className="text-4xl font-bold text-ink sm:text-5xl">
                {L("SOARA-活動報告", "SOARA Updates")}
              </h1>
              <p className="text-lg text-ink-2">
                {L(
                  "設計・制作・広報の進捗やイベントでの学びを時系列順にお届けします。",
                  "Design, build, and outreach updates in chronological order."
                )}
              </p>
            </div>
            <Link
              href="/admin"
              className="group flex shrink-0 items-center gap-2 rounded-xl bg-[#0050a7] px-4 py-3 font-semibold text-white shadow-sm transition hover:bg-[#003d80] sm:px-6"
            >
              <Plus className="h-5 w-5" />
              <span className="hidden sm:inline">{L("記事を投稿", "New post")}</span>
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => setActivePost(post)}
              className="group flex h-full flex-col overflow-hidden rounded-2xl bg-panel text-left shadow-sm ring-1 ring-line transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-black/0" />
                <span className="absolute bottom-3 left-3 rounded-full bg-panel/90 px-3 py-1 text-xs font-semibold text-sky shadow-sm">
                  {post.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-5">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-ink-3">
                  <span>{post.date}</span>
                  <span>{L("レポート", "Report")}</span>
                </div>
                <h2 className="text-xl font-bold text-ink">
                  {post.title}
                </h2>
                <p className="text-sm leading-relaxed text-ink-2">
                  {post.excerpt}
                </p>
                <span className="mt-auto inline-flex items-center text-sm font-semibold text-sky">
                  {L("もっと読む", "Read more")}
                  <span className="ml-1" aria-hidden>
                    →
                  </span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activePost && (
          <>
            <motion.div
              className="pointer-events-auto fixed inset-0 z-40 bg-black/35 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActivePost(null)}
            />
            <motion.section
              className="pointer-events-auto fixed inset-4 z-50 overflow-hidden rounded-3xl bg-panel shadow-2xl ring-1 ring-line sm:inset-8 lg:inset-12"
              initial={modalMotion.initial}
              animate={modalMotion.animate}
              exit={modalMotion.exit}
              transition={{ duration: 0.2 }}
            >
              <div className="relative h-56 w-full sm:h-72">
                <Image
                  src={activePost.image}
                  alt={activePost.title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/0" />
                <div className="absolute bottom-4 left-4 right-16 text-white">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    {activePost.category}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                    {activePost.title}
                  </h2>
                  <div className="mt-1 flex items-center gap-2 text-sm text-white/80">
                    <span>{activePost.date}</span>
                    {activePost.author && (
                      <>
                        <span>•</span>
                        <span>{L("投稿者", "Author")}: {activePost.author}</span>
                      </>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-panel/90 text-ink-2 shadow-sm transition hover:bg-panel-2"
                  aria-label={L("閉じる", "Close")}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="h-[calc(100%-14rem)] overflow-y-auto px-6 pb-10 pt-6 sm:h-[calc(100%-18rem)] sm:px-10">
                <div className="mx-auto max-w-3xl space-y-6">
                  {activePost.body.map((item, index) => {
                    // Check if item is an object
                    if (typeof item === "object" && item !== null) {
                      if (item.type === "image" && item.src) {
                        return (
                          <div key={index} className="w-full">
                            <div className="relative h-64 w-full overflow-hidden rounded-2xl ring-1 ring-line sm:h-96">
                              <img
                                src={item.src}
                                 alt={item.alt || L("ブログ画像", "Blog image")}
                                className="h-full w-full object-cover"
                                onError={(e) => {
                                  console.error("Image failed to load:", item.src);
                                  e.target.style.display = "none";
                                }}
                              />
                              {item.caption && (
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                                  <p className="text-sm text-white">{item.caption}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      } else if (item.type === "text") {
                        // Handle new format text object
                        return (
                          <p key={index} className="text-base leading-relaxed text-ink-2">
                            {item.content}
                          </p>
                        );
                      }
                    }
                    // Otherwise, render as string (old format)
                    return (
                      <p key={index} className="text-base leading-relaxed text-ink-2">
                        {item}
                      </p>
                    );
                  })}
                  <div className="mt-8 rounded-2xl bg-gradient-to-br from-sky/10 to-panel p-6 ring-1 ring-[#369bff]/25">
                    <p className="text-sm text-ink-2">
                      {L(
                        "詳細や参加希望は、お問い合わせフォームからご連絡ください。",
                        "For details or participation, please contact us via the form."
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
