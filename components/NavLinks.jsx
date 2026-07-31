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

  if (variant === "sidebar") {
    return (
      <ul className="soara-sidebar-links">
        {links.map((fileLink, index) => {
          const isActive = fileLink.filePath === "/" ? pathName === "/" : pathName.startsWith(fileLink.filePath);
          return (
            <li key={fileLink.filePath}>
              <Link href={fileLink.filePath} aria-current={isActive ? "page" : undefined} className="soara-sidebar-link">
                <span className="soara-nav-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                <span>{navLabels[fileLink.fileName]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    );
  }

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
                className={`relative flex items-center justify-between rounded-lg py-2.5 pl-4 pr-3 text-base font-semibold transition active:bg-panel-2 ${
                  isActive ? "text-hud" : "text-ink-2 hover:bg-panel-2 hover:text-ink"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden
                    className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-hud shadow-[0_0_8px_rgba(0,212,255,0.8)]"
                  />
                )}
                {navLabels[fileLink.fileName]}
                <span aria-hidden className={isActive ? "text-hud" : "text-ink-3/50"}>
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
