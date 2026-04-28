import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI業務改善ポートフォリオ | コスト削減支援",
  description:
    "中小企業経営者・個人事業主向けに、AIエージェント構築・業務自動化・チャットボット導入でコスト削減を実現するポートフォリオサイト。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
