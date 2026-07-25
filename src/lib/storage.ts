export type Stage = "intro" | "puzzle" | "final";

export type Progress = {
  stage: Stage;
  stepIndex: number;
};

const KEY = "sevinch-tilsim-progress";

export function loadProgress(): Progress | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Progress;
    if (!parsed.stage || typeof parsed.stepIndex !== "number") return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveProgress(progress: Progress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // localStorage unavailable (private mode va h.k.) — sekin o'tkazib yuboramiz
  }
}

export function clearProgress() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // e'tiborsiz qoldiramiz
  }
}
