import { Chakra_Petch, Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import NavBar from "../components/NavBar";
import { LanguageProvider } from "../contexts/LanguageContext";
import PageFooter from "../components/PageFooter";
import LoadingGate from "../components/LoadingGate";
import CrowdfundingBanner from "../components/CrowdfundingBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

// 見出し用ディスプレイフォント(計器風の欧文)
const chakraPetch = Chakra_Petch({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata = {
  title: "SOARA | 史上初の高校生有志鳥人間チーム",
  description: "史上初の高校生有志鳥人間チーム, SOARAの公式ウェブサイトです。",
  icons: {
    icon: [
      {
        media: "(prefers-color-scheme: light)",
        url: "/favicon-light.ico",
        href: "/favicon-light.ico",
      },
      {
        media: "(prefers-color-scheme: dark)",
        url: "/favicon-dark.ico",
        href: "/favicon-dark.ico",
      },
    ],
    shortcut: [
      {
        url: "/favicon-light.ico",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/favicon-dark.ico",
        media: "(prefers-color-scheme: dark)",
      },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className="bg-canvas">
      <head />
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${notoSansJP.variable} ${chakraPetch.variable} antialiased flex flex-col w-full min-h-screen items-stretch bg-canvas text-ink-2`}
      >
        <LoadingGate />
        <LanguageProvider>
          <div className="soara-surface flex min-h-screen flex-col">
            <NavBar />
            <main className="site-main flex-1">{children}</main>
            <PageFooter />
            <CrowdfundingBanner />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
