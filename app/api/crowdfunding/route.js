import { NextResponse } from "next/server";
import contentData from "../../../data/content.json";

/**
 * CAMPFIREのプロジェクトページから支援総額・支援者数を取得して返します。
 * ページ内のmetaタグ(note:current_amount など)を読むだけなので、APIキーは不要です。
 * 10分間キャッシュするため、アクセスが多くてもCAMPFIRE側に負荷はかかりません。
 *
 * 取得に失敗した場合は data/content.json に書かれた数字をそのまま返します。
 */

export const revalidate = 600; // 10分

const pickMeta = (html, name) => {
  const re = new RegExp(
    `<meta[^>]+(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`,
    "i",
  );
  const reReversed = new RegExp(
    `<meta[^>]+content=["']([^"']*)["'][^>]*(?:name|property)=["']${name}["']`,
    "i",
  );
  return (html.match(re) || html.match(reReversed) || [])[1] ?? null;
};

export async function GET() {
  const cf = contentData.crowdfunding || {};
  const fallback = {
    currentAmount: cf.currentAmount ?? 0,
    targetAmount: cf.targetAmount ?? 0,
    supporters: cf.supporters ?? 0,
    endDate: cf.endDate ?? null,
    source: "fallback",
  };

  if (!cf.url) return NextResponse.json(fallback);

  try {
    const controller = new AbortController();
    let timeout;
    const request = fetch(cf.url, {
      headers: { "User-Agent": "SOARA-Website/1.0 (+https://soarahpa.com)" },
      next: { revalidate },
      signal: controller.signal,
    }).catch(() => null);
    const expires = new Promise((resolve) => {
      timeout = setTimeout(() => {
        controller.abort();
        resolve(null);
      }, 8000);
    });
    const res = await Promise.race([request, expires]);
    clearTimeout(timeout);
    if (!res.ok) return NextResponse.json(fallback);

    const html = await res.text();
    const num = (v) => {
      const n = Number(String(v ?? "").replace(/[^0-9.]/g, ""));
      return Number.isFinite(n) && n > 0 ? n : null;
    };

    const currentAmount = num(pickMeta(html, "note:current_amount"));
    const targetAmount = num(pickMeta(html, "note:target_amount"));
    const supporters = num(pickMeta(html, "note:supporters"));
    const endDate = pickMeta(html, "note:end_at");

    // 金額が取れなければ取得失敗とみなす(ページ構造の変更に備える)
    if (currentAmount === null) return NextResponse.json(fallback);

    return NextResponse.json({
      currentAmount,
      targetAmount: targetAmount ?? fallback.targetAmount,
      supporters: supporters ?? 0,
      endDate: endDate || fallback.endDate,
      source: "campfire",
      fetchedAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(fallback);
  }
}
