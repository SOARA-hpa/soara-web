"use client";

import React, { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";

const ContactPage = () => {
  const { language } = useLanguage();
  const L = (jp, en) => (language === "en" ? en : jp);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("");

    try {
      const subject = L(
        `SOARAお問い合わせ: ${formData.name}`,
        `SOARA inquiry: ${formData.name}`
      );
      const body = [
        L(`お名前/ご所属: ${formData.name}`, `Name / Organization: ${formData.name}`),
        L(`メールアドレス: ${formData.email}`, `Email: ${formData.email}`),
        "",
        formData.message,
      ].join("\n");
      const mailto = `mailto:soara.hpa@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative flex flex-col px-6 pb-20 pt-24 sm:px-8 lg:px-12">
      <div className="absolute inset-0 soara-grid pointer-events-none" aria-hidden />
      <div className="mx-auto flex w-full max-w-screen-md flex-col gap-10">
        <header className="space-y-3 rounded-3xl bg-panel/90 p-8 shadow-soara ring-1 ring-line">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ink-3">
            Contact
          </p>
          <h1 className="text-4xl font-bold text-ink sm:text-5xl">
            {L("ご相談・お問い合わせ", "Contact & Inquiries")}
          </h1>
          <p className="text-lg text-ink-2">
            {L(
              "スポンサー/パートナーシップ、取材やイベント登壇などのご連絡をお待ちしています。2営業日以内の返信を心がけています。",
              "We welcome sponsorships, partnerships, media inquiries, and event requests. We aim to reply within two business days."
            )}
          </p>
          <div className="flex flex-col gap-2 text-sm text-ink-2 sm:flex-row sm:items-center sm:justify-between">
            <span>Mail: soara.hpa@gmail.com</span>
            <span>
              {L("拠点: 東京都 / オンライン対応可", "Base: Tokyo / Remote available")}
            </span>
          </div>
        </header>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-3xl bg-panel p-8 shadow-sm ring-1 ring-line"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-semibold text-ink">
                {L("お名前 / ご所属", "Name / Organization")}
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border-2 border-transparent bg-well px-4 py-3 text-base text-ink transition focus:border-[#369bff] focus:bg-panel-2 focus:ring-4 focus:ring-[#369bff]/20"
                placeholder={L("例: SOARA株式会社 / 田中太郎", "e.g., SOARA Inc. / Taro Tanaka")}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-ink">
                {L("メールアドレス", "Email")}
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border-2 border-transparent bg-well px-4 py-3 text-base text-ink transition focus:border-[#369bff] focus:bg-panel-2 focus:ring-4 focus:ring-[#369bff]/20"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-semibold text-ink">
              {L("ご用件", "Message")}
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full rounded-xl border-2 border-transparent bg-well px-4 py-3 text-base text-ink transition focus:border-[#369bff] focus:bg-panel-2 focus:ring-4 focus:ring-[#369bff]/20"
              placeholder={L(
                "サポート・取材・イベント連携など、お気軽にお知らせください。",
                "Please tell us about support, media, or event collaboration."
              )}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-[#369bff] to-[#0050a7] px-6 py-3 text-base font-semibold text-white shadow-soara transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#369bff] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? L("送信中...", "Sending...") : L("送信する", "Send")}
          </button>

          {submitStatus === "success" && (
            <div className="rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800 ring-1 ring-green-200">
              {L(
                "メールアプリを開きました。内容を確認して送信してください。",
                "Your mail app opened. Please review and send."
              )}
            </div>
          )}

          {submitStatus === "error" && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200">
              {L(
                "送信に失敗しました。時間を置いて再度お試しください。",
                "Sending failed. Please try again later."
              )}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
