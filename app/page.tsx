"use client";

import { useState } from "react";
export default function Home() {
    const [isImageOpen, setIsImageOpen] = useState(false);
  return (
    <main className="min-h-screen bg-[#F7F6F2] text-[#252C38]">
      {/* Header */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
               <a href="/" className="inline-flex items-center">
          <img
            src="/images/shelta-logo.png"
            alt="SHELTA"
            className="h-14 w-auto object-contain"
          />
        </a>

        <span className="text-xs tracking-[0.2em] text-gray-500">
          PERSONAL PROFILE
        </span>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-8 pb-32 pt-10">
      

        <h1 className="whitespace-nowrap text-5xl font-light leading-tight tracking-tight md:text-8xl">
          Who is <span className="font-semibold">Shelta?</span>
        </h1>

        <p className="mt-8 text-lg text-gray-500 md:text-xl">
          しぇるたって、どんな人？
        </p>

        <div className="mt-10 max-w-2xl text-sm leading-8 text-[#526174] md:text-base">
          <p className="mb-2 font-semibold text-[#252b36]">
            【自己紹介】
          </p>

          <p className="mb-6 text-lg font-medium text-[#252b36]">
            Hi, it’s me Shelta.
            <br />
            Not in the shelter.
          </p>

          <p className="mb-5">
            ゲームと喋ることが好きな狂人
            <br />
            Shelta / しぇるた🥤🆓
            <br />
            と申します。以後お見知り置きを。
          </p>

          <div className="mt-6 mb-6 border-l-2 border-[#7894A8] pl-4">
            <p className="text-sm leading-7 text-gray-500">
              ちなみに、🥤🆓 はSheltaのファンマークです！
              <br />
              つけてくれる人がいたら、めちゃくちゃ喜びます（笑）
            </p>
          </div>

          <p className="mb-2 font-semibold text-[#252b36]">
            【基礎プロフィール】
          </p>

          <ul className="space-y-1">
            <li>・MBTI/エニアグラム：ENTP/4w5</li>
            <li>・身長：185cm以上</li>
            <li>・三度の飯よりコーラが好き</li>
            <li>・「話すこと」が好き</li>
            <li>・ゲームはスマホ派</li>
            <li>・音楽好き（主にボカロ等）</li>
            <li>・推し：ビビアン(ゼンゼロ)、秦谷美鈴(学マス)、レム(リゼロ)など…</li>
            <li>・趣味で小説を書いている(公開はしてない)</li>
            <li>・実はアメリカからの帰国子女</li>
          </ul>
        </div>
      
        <a
          href="#contents"
          className="mt-14 inline-block rounded-full bg-[#252C38] px-10 py-4 text-sm text-white transition hover:bg-[#7894A8]"
        >
          EXPLORE MORE　↓
        </a>
      </section>
 {/* Profile Movie */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="text-sm tracking-[0.3em] text-blue-600">
              PROFILE MOVIE
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-wide text-gray-900">
              Meet Shelta
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-600">
              文章だけでは伝わらない、Sheltaの雰囲気を動画で紹介します。
            </p>
          </div>

          <div className="overflow-hidden rounded-xl bg-black shadow-lg">
            <div className="aspect-video">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/WayHlgcIiCU"
                title="Who is Shelta? - Profile Movie"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
            {/* Get to Know Shelta */}
      <section className="border-t border-gray-200 px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <div className="mb-8">
              <p className="text-xs tracking-[0.3em] text-[#7894A8]">
                GET TO KNOW SHELTA
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-[#252C38] md:text-3xl">
                Sheltaって、こんな人。
              </h2>
              <p className="mt-3 text-sm leading-7 text-gray-500">
                性格や趣味、交流スタイルなど、Sheltaのことをもう少し詳しく紹介します。
              </p>
            </div>

           <button
  type="button"
  onClick={() => setIsImageOpen(true)}
  className="block w-full cursor-zoom-in"
  aria-label="紹介画像を拡大する"
>
  <img
    src="/images/profile-introduction.png"
    alt="Sheltaの自己紹介・性格・趣味・交流スタイル"
    className="h-auto w-full rounded-lg"
  />
  <p className="mt-3 text-center text-xs text-gray-400">
    タップして拡大　↗
  </p>
</button>
          </div>
        </div>
      </section>
            {/* Social & Links */}
      <section className="border-t border-[#e5e5e5] bg-[#faf9f6] px-8 py-24">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs tracking-[0.25em] text-[#7894a8]">
            SOCIAL & LINKS
          </p>

          <h2 className="mb-3 text-4xl font-light text-[#252b36]">
            SNS・活動場所
          </h2>

          <p className="mb-16 text-sm text-[#78818c]">
            気になるところがあれば、ぜひ覗いてみてください！
          </p>

          {/* SNS Links */}
          <div className="grid gap-12 md:grid-cols-2">
            {/* PERSONAL ACCOUNTS */}
            <div>
              <h3 className="mb-6 border-b border-[#dcdcdc] pb-3 text-sm font-semibold tracking-widest text-[#252b36]">
                PERSONAL ACCOUNTS
              </h3>

              <div className="space-y-5">
                <a
                  href="https://x.com/Shelta_1207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#526174] hover:text-[#7894a8]"
                >
                  X <span className="float-right">↗</span>
                </a>

                <a
                  href="https://www.youtube.com/@shelta_1207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#526174] hover:text-[#7894a8]"
                >
                  YouTube
                  <span className="text-xs text-[#9ca3af]">
                    （主にコメント用）
                  </span>
                  <span className="float-right">↗</span>
                </a>

                <a
                  href="https://twitcasting.tv/shelta_1207"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#526174] hover:text-[#7894a8]"
                >
                  TwitCasting <span className="float-right">↗</span>
                </a>

                <a
                  href="https://www.mirrativ.com/user/109094644"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#526174] hover:text-[#7894a8]"
                >
                  Mirrativ <span className="float-right">↗</span>
                </a>
              </div>
            </div>

            {/* COMMUNITY */}
            <div>
              <h3 className="mb-6 border-b border-[#dcdcdc] pb-3 text-sm font-semibold tracking-widest text-[#252b36]">
                COMMUNITY
              </h3>

              <div className="space-y-5">
                <a
                  href="https://x.com/Supremooon_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#526174] hover:text-[#7894a8]"
                >
                  しゅぷりむ～ん X <span className="float-right">↗</span>
                </a>

                <a
                  href="https://www.youtube.com/@Supremooon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[#526174] hover:text-[#7894a8]"
                >
                  しゅぷりむ～ん YouTube
                  <span className="float-right">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Discord Community */}
          <div className="mt-16 overflow-hidden rounded-2xl bg-[#5865F2] p-8 text-white md:p-10">
            <p className="text-xs font-semibold tracking-[0.25em] text-white/70">
              OFFICIAL DISCORD COMMUNITY
            </p>

            <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-2xl font-bold md:text-3xl">
                  🏠 Shelta’s Shelter
                </h3>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/90">
                  ゲーム・音楽・アニメ・創作・日常の雑談まで。
                  好きなことを語り合える、自由な交流コミュニティです。
                  初めての方も大歓迎！
                </p>
              </div>

              <a
                href="https://discord.gg/2qNRgzpmyw"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#5865F2] transition hover:bg-gray-100"
              >
                Discordに参加する ↗
              </a>
            </div>
          </div>
        </div>
      </section>
     
      {/* Contents */}
      <section
        id="contents"
        className="border-t border-gray-200 bg-white px-8 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-xs tracking-[0.3em] text-[#7894A8]">
            CONTENTS
          </p>

          <h2 className="mt-5 text-4xl font-light md:text-5xl">
            Get to know me.
          </h2>

          <p className="mt-5 text-gray-500">
            気になるところから、自由に覗いてみてください。
          </p>
{/* Discord Community */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            <a
              href="/questions"
              className="group border border-gray-200 p-8 transition hover:-translate-y-1 hover:border-[#7894A8]"
            >
              <span className="text-sm text-[#7894A8]">01 / ABOUT ME</span>
              <h3 className="mt-8 text-2xl font-medium">
                一問一答！100の質問！
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-500">
                趣味や好きなもの、日常のこと。
                まずは気軽にSheltaを知るためのページ。
              </p>
              <p className="mt-10 text-sm group-hover:text-[#7894A8]">
                READ MORE　→
              </p>
            </a>

            <a
              href="/deep"
              className="group border border-gray-200 p-8 transition hover:-translate-y-1 hover:border-[#7894A8]"
            >
              <span className="text-sm text-[#7894A8]">02 / INNER SELF</span>
              <h3 className="mt-8 text-2xl font-medium">
                Sheltaの深層部
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-500">
                何を考え、何を大切にしているのか。
                表面的なプロフィールだけでは分からない内面へ。
              </p>
              <p className="mt-10 text-sm group-hover:text-[#7894A8]">
                READ MORE　→
              </p>
            </a>

            <a
              href="/love"
              className="group border border-gray-200 p-8 transition hover:-translate-y-1 hover:border-[#7894A8]"
            >
              <span className="text-sm text-[#7894A8]">03 / RELATIONSHIP</span>
              <h3 className="mt-8 text-2xl font-medium">
                番外編〜恋愛観について〜
              </h3>
              <p className="mt-4 text-sm leading-7 text-gray-500">
                人を好きになること、愛情の形、
                人との距離感について。
              </p>
              <p className="mt-10 text-sm group-hover:text-[#7894A8]">
                READ MORE　→
              </p>
            </a>
          </div>
        </div>
      </section>

          {/* Footer */}
      <footer className="px-8 py-12 text-center">
        <a href="/" className="inline-block">
          <img
            src="/images/shelta-logo.png"
            alt="SHELTA"
            className="mx-auto h-20 w-auto object-contain"
          />
        </a>
        <p className="mt-3 text-xs tracking-widest text-gray-400">
          THANK YOU FOR VISITING.
        </p>
        <p className="mt-8 text-xs text-gray-400">
          © 2026 Shelta. All Rights Reserved.
        </p>
      </footer>
          {isImageOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3"
          onClick={() => setIsImageOpen(false)}
        >
          <button
            type="button"
            onClick={() => setIsImageOpen(false)}
            className="absolute right-5 top-5 z-10 text-3xl text-white"
            aria-label="閉じる"
          >
            ×
          </button>

          <img
            src="/images/profile-introduction.png"
            alt="Sheltaの自己紹介・性格・趣味・交流スタイル"
            className="max-h-[90vh] max-w-full rounded-lg object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}