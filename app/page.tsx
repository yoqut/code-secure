"use client";

import { useEffect, useRef, useState } from "react";

// 15 bosqich — har biri o'z navbatida "kod ochilayotgandek" chiqadi
const stages = [
  "Bu — oddiy xabar emas... u sekin-asta ochiladi.",
  "Salom! 👋",
  "Bu xabar bir qizga atalgan — uning ismi Sevinch.",
  "Uni yozayotgan yigit — Muhammadali, kasbi dasturchi.",
  "Ikkalamiz ham bir joydanmiz — Narpay.",
  "Sevinch 2004-yil 1-yanvarda, Muhammadali esa 2000-yil 25-avgustda tug‘ilgan.",
  "5-iyun kuni Telegramda birinchi marta yozishgan edik.",
  "14-iyun kuni birinchi bor yuzma-yuz uchrashdik.",
  "O‘sha kuni birga pitsa yeganimiz esimda, sen ham eslaysanmi?",
  "5-iyul kuni yana uchrashdik.",
  "Shu kunlardan beri sen haqingda ko‘p o‘ylayman.",
  "Muhammadali sifatida senga bir gapni tan olmoqchiman...",
  "Sening kulging kunimni yorug‘ qiladi.",
  "Va endi, eng muhim so‘zni aytish payti keldi...",
  "SENI SEVAMAN",
];

const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz01";
const PAUSE_BETWEEN_MS = 1300;

function scrambledPreview(target: string, revealCount: number) {
  let out = "";
  for (let i = 0; i < target.length; i++) {
    const c = target[i];
    if (c === " " || i < revealCount) {
      out += c;
    } else {
      out += SCRAMBLE[Math.floor(Math.random() * SCRAMBLE.length)];
    }
  }
  return out;
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [completedLines, setCompletedLines] = useState<string[]>([]);
  const [stageIndex, setStageIndex] = useState(-1);
  const [displayText, setDisplayText] = useState("");
  const [finished, setFinished] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (stageIndex < 0 || stageIndex >= stages.length) return;

    const target = stages[stageIndex];
    const totalFrames = Math.min(Math.max(target.length * 2, 24), 46);
    let frame = 0;

    const id = setInterval(() => {
      frame++;
      const revealCount = Math.floor((frame / totalFrames) * target.length);
      setDisplayText(scrambledPreview(target, revealCount));

      if (frame >= totalFrames) {
        clearInterval(id);
        setDisplayText(target);
        setCompletedLines((prev) => [...prev, target]);

        if (stageIndex < stages.length - 1) {
          timeoutRef.current = setTimeout(() => {
            setDisplayText("");
            setStageIndex((i) => i + 1);
          }, PAUSE_BETWEEN_MS);
        } else {
          setFinished(true);
        }
      }
    }, 35);

    return () => {
      clearInterval(id);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [stageIndex]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [completedLines, displayText]);

  function handleStart() {
    setStarted(true);
    setCompletedLines([]);
    setFinished(false);
    setStageIndex(0);
  }

  const visibleCompleted = finished ? completedLines.slice(0, -1) : completedLines;
  const progress = Math.round(
    ((finished ? stages.length : completedLines.length) / stages.length) * 100
  );

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
      {started &&
        [10, 25, 45, 65, 80, 92].map((left, i) => (
          <span
            key={i}
            className="floating-heart"
            style={{
              left: `${left}%`,
              animationDuration: `${6 + (i % 3)}s`,
              animationDelay: `${i * 0.9}s`,
            }}
          >
            💗
          </span>
        ))}

      <main className="relative z-10 w-full max-w-md rounded-3xl bg-white/70 p-6 shadow-xl backdrop-blur-sm sm:p-8">
        {!started && (
          <div className="flex flex-col items-center gap-6 text-center">
            <p className="text-5xl">💌</p>
            <p className="text-lg leading-relaxed text-rose-900">
              Senga sekin-asta ochiladigan bir xabar bor...
            </p>
            <button
              onClick={handleStart}
              className="rounded-full bg-rose-500 px-10 py-3 text-lg font-semibold text-white shadow-md transition active:scale-95 hover:bg-rose-600"
            >
              Ochish
            </button>
          </div>
        )}

        {started && (
          <div className="flex flex-col gap-4">
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-rose-100">
              <div
                className="h-full rounded-full bg-rose-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div
              ref={scrollRef}
              className="flex max-h-[60vh] flex-col gap-3 overflow-y-auto pr-1"
            >
              {visibleCompleted.map((line, i) => (
                <p
                  key={i}
                  className="text-base leading-relaxed text-rose-900/70"
                >
                  {line}
                </p>
              ))}

              {!finished && (
                <p className="font-mono text-lg leading-relaxed text-rose-800">
                  {displayText}
                  <span className="animate-pulse">▌</span>
                </p>
              )}
            </div>

            {finished && (
              <div className="flex flex-col items-center gap-5 py-4 text-center">
                <p className="heartbeat text-4xl font-bold tracking-wide text-rose-600 sm:text-5xl">
                  {displayText} ❤️
                </p>
                <button
                  onClick={handleStart}
                  className="rounded-full border border-rose-300 px-6 py-2 text-sm font-medium text-rose-600 transition active:scale-95 hover:bg-rose-50"
                >
                  Qayta ko‘rish
                </button>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
