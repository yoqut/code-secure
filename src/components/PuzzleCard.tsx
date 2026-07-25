import { useState } from "react";
import type { Puzzle } from "@/lib/puzzles";
import { isCorrect } from "@/lib/puzzles";

export default function PuzzleCard({
  puzzle,
  onSolved,
  onBack,
}: {
  puzzle: Puzzle;
  onSolved: () => void;
  onBack?: () => void;
}) {
  const [value, setValue] = useState("");
  const [shake, setShake] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showSticker, setShowSticker] = useState(false);

  function tryAnswer(answer: string) {
    if (isCorrect(puzzle, answer)) {
      onSolved();
      setValue("");
      setAttempts(0);
      setShowHint(false);
    } else {
      setAttempts((a) => a + 1);
      setShake(true);
      setShowSticker(true);
      setTimeout(() => setShake(false), 500);
      setTimeout(() => setShowSticker(false), 1600);
    }
  }

  return (
    <div
      key={puzzle.id}
      className={`relative w-full max-w-md rounded-3xl border border-rose-200/60 bg-white/70 p-8 shadow-xl backdrop-blur-md animate-fade-in ${
        shake ? "animate-shake" : ""
      }`}
    >
      {onBack && (
        <button
          onClick={onBack}
          className="absolute -top-3 -left-3 z-20 rounded-full border border-rose-200 bg-white px-3 py-1.5 text-xs font-medium text-rose-500 shadow-sm transition hover:bg-rose-50 active:scale-95"
        >
          ← Orqaga
        </button>
      )}
      {showSticker && (
        <div className="pointer-events-none absolute -top-14 left-1/2 z-20 -translate-x-1/2 animate-pop">
          <img
            src="/sticker.webp"
            alt="noto'g'ri javob"
            width={88}
            height={88}
            className="rounded-2xl border-2 border-white shadow-lg"
          />
        </div>
      )}
      <div className="mb-2 text-center text-4xl">{puzzle.icon}</div>
      <p className="mb-1 text-center text-xs font-semibold uppercase tracking-widest text-rose-400">
        {puzzle.label}
      </p>
      <p className="mb-4 text-center text-lg text-neutral-700">{puzzle.prompt}</p>

      {puzzle.steps && (
        <ol className="mb-4 list-decimal space-y-1 rounded-xl bg-rose-50/70 px-6 py-3 text-sm text-neutral-600">
          {puzzle.steps.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      )}

      {puzzle.externalLink && (
        <div className="mb-5 text-center">
          <a
            href={puzzle.externalLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full border border-rose-300 bg-white px-6 py-2 text-sm font-medium text-rose-500 shadow-sm transition hover:bg-rose-50 active:scale-95"
          >
            {puzzle.externalLink.label}
          </a>
        </div>
      )}

      {puzzle.type === "text" ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            tryAnswer(value);
          }}
          className="flex flex-col items-center gap-4"
        >
          <input
            autoFocus
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Javobni shu yerga yoz..."
            className="w-full rounded-xl border border-rose-200 bg-white px-4 py-3 text-center text-lg text-neutral-800 outline-none ring-rose-300 focus:ring-2"
          />
          <button
            type="submit"
            className="rounded-full bg-rose-500 px-8 py-2.5 font-medium text-white shadow-md transition hover:bg-rose-600 active:scale-95"
          >
            Ochish 🔓
          </button>
        </form>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {puzzle.options?.map((opt) => (
            <button
              key={opt}
              onClick={() => tryAnswer(opt)}
              className="rounded-xl border border-rose-200 bg-white px-4 py-3 text-neutral-700 shadow-sm transition hover:border-rose-400 hover:bg-rose-50 active:scale-95"
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      <div className="mt-5 text-center">
        {attempts >= 1 && !showHint && (
          <button
            onClick={() => setShowHint(true)}
            className="text-sm text-rose-400 underline underline-offset-2 hover:text-rose-500"
          >
            Yordam kerakmi? 💡
          </button>
        )}
        {showHint && <p className="text-sm italic text-neutral-500">{puzzle.hint}</p>}
      </div>
    </div>
  );
}
