# SOARA サイト編集ガイド

コードを書かなくても、ほとんどの更新は **`data/content.json` を編集するだけ** でできます。

## よくある更新はここ

| やりたいこと | 編集する場所 |
|---|---|
| お知らせ(News)の追加 | `data/content.json` → `home.notifications` に1行追加 |
| トップの写真スライドを差し替え | 画像を `public/images/pics/` に置き、`home.heroImages` に追記 |
| メンバー顔写真の追加 | 画像を `public/images/people/` に置き、`home.faceGallery` に追記 |
| **メンバー欄の追加・編集・並び替え** | `data/members.json` を編集（詳細は `data/MEMBERS_HOWTO.md`） |
| **Instagram投稿の表示** | `instagram.posts` に投稿URLを追加(下記参照) |
| ミッション・2026年目標の文言 | `home.missions` / `home.goal2026` |
| メンバー数・学校数 | `meta.members` / `meta.schools` |
| ブログ記事 | `/admin` ページから追加(`data/posts.json` に保存) |
| **クラファンの金額・支援者数の更新** | `crowdfunding.currentAmount` / `supporters` にCAMPFIREの数字を転記。終了したら `enabled: false` |

## Instagram投稿の載せ方(APIキー不要)

1. Instagramアプリ/Webで載せたい投稿を開く
2. 右上「…」→「リンクをコピー」
3. `data/content.json` の `instagram.posts` に貼る:

```json
"instagram": {
  "posts": [
    "https://www.instagram.com/p/XXXXXXXXXXX/",
    "https://www.instagram.com/reel/YYYYYYYYYYY/"
  ]
}
```

保存すればトップページ「最新の活動」に公式埋め込みカードとして表示されます。
URLを空にするとフォローへの誘導カードが表示されます。

## デザインの調整

- **色**: すべて `app/globals.css` の `@theme` で一括管理(`canvas` 背景 / `panel` カード / `ink` 文字 / `sky`・`hud` アクセント)。ここを変えると全ページに反映。
- **見出しフォント**: `app/layout.js` の `Chakra_Petch` を差し替え
- **ナビの項目**: `components/NavLinks.jsx` の `links` 配列、表示名は `contexts/LanguageContext.js`
- **フッター**: `components/PageFooter.jsx`
- **カウントダウンの日時**: `app/page.js` の `countdownTargetMs`

## 開発・確認

```bash
npm install
npm run dev   # http://localhost:3000
npm run build # 本番ビルド確認
```

## 構成メモ

- 各ページ: `app/<ページ名>/page.jsx`
- 共通部品: `components/`
- 英語表記はページ内の `L("日本語", "English")` で切替
- 旧Juicer埋め込み(`SocialMediaFeed`)は廃止し、`components/InstagramFeed.jsx` に置換済み
