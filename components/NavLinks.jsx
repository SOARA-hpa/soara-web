"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { translations, useLanguage } from "../contexts/LanguageContext";

// ▼ ナビゲーションの項目はここで編集できます(表示名は LanguageContext.js)
const links = [
  { filePath: "/", fileName: "home" },
  { filePath: "/about", fileName: "about" },
  { filePath: "/aircraft", fileName: "aircraft" },
  { filePath: "/members", fileName: "members" },
  { filePath: "/blog", fileName: "blog" },
  { filePath: "/birdman", fileName: "birdman" },
  { filePath: "/supporters", fileName: "supporters" },
  { filePath: "/contacts", fileName: "contacts" },
];

export default function NavLinks({ containerStyles, variant = "desktop", onNavigate }) {
  const pathName = usePathname();
  const { language } = useLanguage();
  const navLabels = translations[language]?.nav || translations.en.nav;

  // モバイル: 全幅・大きめタップ領域のリスト
  if (variant === "mobile") {
    return (
      <ul className={containerStyles}>
        {links.map((fileLink) => {
          const isActive =
            fileLink.filePath === "/"
              ? pathName === "/"
              : pathName.startsWith(fileLink.filePath);

          return (
            <li key={fileLink.filePath}>
              <Link
                href={fileLink.filePath}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition ${
                  isActive
                    ? "bg-sky/10 text-hud"
                    : "text-ink-2 active:bg-panel-2 hover:bg-panel-2 hover:text-ink"
                }`}
              >
                {navLabels[fileLink.fileName]}
                <span
                  aria-hidden
                  className={isActive ? "text-hud" : "text-ink-3"}
                >
                  →
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul className={containerStyles}>
      {links.map((fileLink) => {
        const isActive =
          fileLink.filePath === "/"
            ? pathName === "/"
            : pathName.startsWith(fileLink.filePath);

        return (
          <Link
            key={fileLink.filePath}
            href={fileLink.filePath}
            className="group relative"
          >
            <motion.span
              className={`relative z-10 inline-block whitespace-nowrap rounded-lg px-2 py-1 text-sm capitalize transition-colors duration-200 ${
                isActive ? "text-hud" : "text-ink-2 hover:text-ink"
              }`}
              initial={{ y: 0 }}
              whileHover={{ y: -3 }}
              whileTap={{ y: -2 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              aria-current={isActive ? "page" : undefined}
            >
              {navLabels[fileLink.fileName]}
              <span
                className={`absolute inset-x-1 -bottom-1 h-0.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-hud opacity-100 shadow-[0_0_8px_rgba(0,212,255,0.8)]"
                    : "bg-sky/0 opacity-0 group-hover:bg-sky group-hover:opacity-60"
                }`}
              />
            </motion.span>
          </Link>
        );
      })}
    </ul>
  );
}
