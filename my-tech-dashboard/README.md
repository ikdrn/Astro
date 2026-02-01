# Personal Tech Dashboard

あなたのための個人用技術情報ダッシュボード

## 🚀 技術スタック

- **Framework:** Astro 4.x (SSR Mode)
- **UI Framework:** React
- **Styling:** Tailwind CSS
- **Database:** Supabase
- **Deployment:** Vercel
- **Icons:** Lucide React

## 📋 機能

- 🌤️ リアルタイム天気情報（東京）
- 🔥 Hacker Newsのトップストーリー
- 📰 技術記事フィード（Zenn/Qiita風）
- 🔖 ブックマーク機能（Supabase連携）

## 🛠️ セットアップ

### 1. 依存関係のインストール

```bash
cd my-tech-dashboard
npm install
```

### 2. Supabaseのセットアップ

1. [Supabase](https://supabase.com)でプロジェクトを作成
2. SQL Editorで `db_schema.sql` を実行してテーブルを作成
3. プロジェクトのURLとAnon Keyを取得

### 3. 環境変数の設定

`.env` ファイルを作成し、以下を記述:

```bash
PUBLIC_SUPABASE_URL=your_supabase_project_url
PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. 開発サーバーの起動

```bash
npm run dev
```

ブラウザで `http://localhost:4321` を開く

## 📦 ビルド

```bash
npm run build
```

## 🚀 デプロイ

Vercelへのデプロイ:

1. Vercelアカウントでプロジェクトをインポート
2. 環境変数を設定
3. デプロイ

## 📝 プロジェクト構造

```
my-tech-dashboard/
├── src/
│   ├── components/
│   │   ├── BookmarkButton.tsx  # Reactコンポーネント
│   │   └── Card.astro          # カードコンポーネント
│   ├── layouts/
│   │   └── Layout.astro        # ベースレイアウト
│   ├── lib/
│   │   ├── supabase.ts         # Supabaseクライアント
│   │   └── utils.ts            # ユーティリティ関数
│   ├── pages/
│   │   └── index.astro         # メインページ
│   └── styles/
│       └── global.css          # グローバルスタイル
├── public/
│   └── favicon.svg
├── db_schema.sql               # データベーススキーマ
└── astro.config.mjs           # Astro設定
```

## 🎨 カスタマイズ

- `src/pages/index.astro` でデータソースを追加/変更
- `tailwind.config.mjs` でテーマをカスタマイズ
- `src/components/Card.astro` でカードデザインを変更

## 📄 ライセンス

MIT
