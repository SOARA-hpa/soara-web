/** @type {import('next').NextConfig} */
// GitHub Actions(公開デプロイ)または STATIC_EXPORT=1 のときだけ静的書き出し。
// ローカル開発(npm run dev)では /admin と API がそのまま使えます。
const isStatic = process.env.GITHUB_ACTIONS === "true" || process.env.STATIC_EXPORT;
const nextConfig = {
  ...(isStatic ? { output: "export" } : {}),
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
