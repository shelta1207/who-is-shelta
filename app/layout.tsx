import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://who-is-sheltanpx-cmd.shelta-1207.workers.dev"
  ),
  title: {
    default: "Who is Shelta? | しぇるたって、どんな人？",
    template: "%s | Who is Shelta?",
  },
  description:
    "ゲームとおしゃべりが大好きなShelta（しぇるた）のプロフィールサイト。100の質問や深層部、恋愛観など、Sheltaのことをもっと深く知ることができます。",
};
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
