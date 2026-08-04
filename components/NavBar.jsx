"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import NavLinks from "./NavLinks";
import { useLanguage } from "../contexts/LanguageContext";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [hasEnteredSite, setHasEnteredSite] = useState(() => pathname !== "/");
  const { language, toggleLanguage } = useLanguage();

  useEffect(() => {
    const updateEntryState = () => {
      setHasEnteredSite(pathname !== "/");
    };
    const enter = () => setHasEnteredSite(true);
    updateEntryState();
    window.addEventListener("soara:site-entered", enter);
    return () => window.removeEventListener("soara:site-entered", enter);
  }, [pathname]);

  useEffect(() => {
    const close = (event) => event.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    if (isOpen) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const logo = (
    <a href="/" className="soara-logo" aria-label="SOARA ホーム">
      <span className="soara-logo-image relative block h-9 w-[132px]">
        <Image
          src="/logos/soara_logo_yoko_black_transparent.webp"
          alt="SOARA"
          fill
          priority
          className="object-contain brightness-0 invert"
        />
      </span>
    </a>
  );

  return (
    <header className={`soara-navigation ${hasEnteredSite ? "site-entered" : "soara-navigation-intro-hidden"}`} aria-hidden={!hasEnteredSite}>
      <aside className="soara-sidebar" aria-label="主要ナビゲーション">
        <div className="soara-sidebar-top">{logo}</div>
        <nav className="soara-sidebar-nav" aria-label="サイトナビゲーション">
          <NavLinks variant="sidebar" />
        </nav>
        <div className="soara-sidebar-bottom">
          <a href="/supporters" className="soara-sidebar-support">SUPPORT <span aria-hidden>↗</span></a>
          <button type="button" onClick={toggleLanguage} aria-pressed={language === "en"} className="soara-language-switch">
            <span className={language === "jp" ? "is-current" : ""}>JP</span><i aria-hidden />
            <span className={language === "en" ? "is-current" : ""}>EN</span>
          </button>
        </div>
      </aside>

      <div className="soara-mobile-bar">
        {logo}
        <button type="button" className="soara-menu-button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"} aria-expanded={isOpen} aria-controls="soara-mobile-menu">
          {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div className="soara-mobile-menu" id="soara-mobile-menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
            <nav aria-label="モバイルナビゲーション" className="soara-mobile-menu-inner">
              <NavLinks variant="mobile" containerStyles="soara-mobile-links" onNavigate={() => setIsOpen(false)} />
              <div className="soara-mobile-menu-footer">
                <button type="button" onClick={toggleLanguage} aria-pressed={language === "en"} className="soara-language-switch"><span className={language === "jp" ? "is-current" : ""}>JP</span><i aria-hidden /><span className={language === "en" ? "is-current" : ""}>EN</span></button>
                <a href="/supporters" onClick={() => setIsOpen(false)} className="soara-button soara-button-primary">SUPPORT <span aria-hidden>→</span></a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
