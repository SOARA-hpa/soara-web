// GitHub Actions上のビルドでのみ、静的書き出しに不要なAPIルートを除外する。
// ローカル開発・ローカルビルドには影響しない(checkoutは使い捨てのため安全)。
import { rmSync, existsSync } from "node:fs";

if (process.env.GITHUB_ACTIONS === "true" && existsSync("app/api")) {
  rmSync("app/api", { recursive: true, force: true });
  console.log("[prepare-build] GitHub Actions検出: app/api を除外しました(静的書き出し用)");
}
