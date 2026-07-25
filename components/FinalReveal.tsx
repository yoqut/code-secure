"use client";

import Image from "next/image";
import { BOY_NAME, GIRL_NAME, timeline } from "@/lib/puzzles";

export default function FinalReveal({ onReplay }: { onReplay: () => void }) {
  return (
    <div className="relative w-full max-w-lg animate-fade-in text-center">
      <div
        className="pointer-events-none absolute left-1/2 top-0 z-0 -translate-x-1/2 opacity-[0.14]"
        aria-hidden="true"
      >
        <Image src="/love.webp" alt="" width={480} height={480} priority />
      </div>

      <div className="relative z-10">
        <div className="mb-4 text-6xl animate-pop">💖</div>
        <h1 className="mb-3 font-serif text-4xl font-bold text-rose-600 sm:text-5xl">
          {GIRL_NAME}, men seni sevaman!
        </h1>
        <p className="mb-8 text-neutral-600">
          Barcha tilsimlarni yechding va shu bilan mening yuragimga yo&apos;l topding. ❤️
        </p>

        <div className="mb-8 rounded-3xl border border-rose-200/60 bg-white/80 p-6 text-left shadow-xl backdrop-blur-md">
          <p className="mb-4 text-center text-sm font-semibold uppercase tracking-widest text-rose-400">
            Bizning kichik tariximiz
          </p>
          <ol className="space-y-4">
            {timeline.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-100 text-sm font-semibold text-rose-500">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium text-neutral-800">{item.date}</p>
                  <p className="text-sm text-neutral-500">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="mb-6 text-sm text-neutral-500">
          {BOY_NAME} dan {GIRL_NAME}ga, cheksiz sevgi bilan. 🌹
        </p>

        <button
          onClick={onReplay}
          className="rounded-full border border-rose-300 bg-white/70 px-6 py-2 text-sm text-rose-500 transition hover:bg-rose-50 active:scale-95"
        >
          Qaytadan ko&apos;rish ↺
        </button>
      </div>
    </div>
  );
}
