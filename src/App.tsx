import { useEffect, useState } from "react";
import FloatingHearts from "@/components/FloatingHearts";
import ProgressLocks from "@/components/ProgressLocks";
import PuzzleCard from "@/components/PuzzleCard";
import FinalReveal from "@/components/FinalReveal";
import { puzzles, GIRL_NAME } from "@/lib/puzzles";
import type { Stage } from "@/lib/storage";
import { clearProgress, loadProgress, saveProgress } from "@/lib/storage";

export default function App() {
  const [stage, setStage] = useState<Stage>("intro");
  const [stepIndex, setStepIndex] = useState(0);
  const [restored, setRestored] = useState(false);
  const [celebration, setCelebration] = useState<{ emoji: string; text: string } | null>(
    null
  );

  // Sahifa qayta ochilganda (masalan javob qidirib chiqib ketib qaytganda)
  // avvalgi joyidan davom etishi uchun saqlangan progressni tiklaymiz.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const saved = loadProgress();
    if (saved) {
      setStage(saved.stage);
      setStepIndex(Math.min(saved.stepIndex, puzzles.length - 1));
    }
    setRestored(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (!restored) return;
    saveProgress({ stage, stepIndex });
  }, [restored, stage, stepIndex]);

  function reset() {
    setStage("intro");
    setStepIndex(0);
    clearProgress();
  }

  function advance() {
    if (stepIndex + 1 >= puzzles.length) {
      setStage("final");
    } else {
      setStepIndex((i) => i + 1);
    }
  }

  function goBack() {
    setStepIndex((i) => Math.max(0, i - 1));
  }

  function handleSolved() {
    const special = puzzles[stepIndex].specialReveal;
    if (special) {
      setCelebration(special);
      setTimeout(() => {
        setCelebration(null);
        advance();
      }, 2200);
    } else {
      advance();
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-rose-50 via-pink-50 to-orange-50 px-4 py-16">
      <FloatingHearts dense={stage === "final"} />

      {celebration && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-rose-500/90 backdrop-blur-sm">
          <div className="animate-pop text-7xl">{celebration.emoji}</div>
          <p className="animate-fade-in font-serif text-4xl font-bold text-white">
            {celebration.text}
          </p>
        </div>
      )}

      <div className="relative z-10 flex w-full flex-col items-center gap-8">
        {stage !== "intro" && (
          <ProgressLocks
            total={puzzles.length}
            completed={stage === "final" ? puzzles.length : stepIndex}
          />
        )}

        {stage === "puzzle" && (
          <p className="-mt-4 text-center text-xs text-rose-400/70">
            Javobni qidirib chiqib ketsang ham xavotir olma — qaytganingda xuddi shu
            tilsimdan davom etasan 💾
          </p>
        )}

        {stage === "intro" && (
          <div className="w-full max-w-md animate-fade-in rounded-3xl border border-rose-200/60 bg-white/70 p-8 text-center shadow-xl backdrop-blur-md">
            <div className="mb-4 text-5xl">💌</div>
            <h1 className="mb-3 font-serif text-3xl font-bold text-rose-600">
              {GIRL_NAME} uchun sirli xabar
            </h1>
            <p className="mb-8 text-neutral-600">
              Senga maxsus tilsimlangan xabar tayyorladim. Har bir tilsimni yechib bor —
              oxirida seni kutib turgan narsani ko&apos;rasan...
            </p>
            <button
              onClick={() => setStage("puzzle")}
              className="rounded-full bg-rose-500 px-8 py-3 font-medium text-white shadow-md transition hover:bg-rose-600 active:scale-95"
            >
              Boshlash 🔐
            </button>
          </div>
        )}

        {stage === "puzzle" && (
          <PuzzleCard
            key={puzzles[stepIndex].id}
            puzzle={puzzles[stepIndex]}
            onSolved={handleSolved}
            onBack={stepIndex > 0 ? goBack : undefined}
          />
        )}

        {stage === "final" && <FinalReveal onReplay={reset} />}
      </div>
    </main>
  );
}
