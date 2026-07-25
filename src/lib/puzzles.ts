export type Puzzle = {
  id: number;
  icon: string;
  label: string;
  prompt: string;
  hint: string;
  type: "text" | "choice";
  options?: string[];
  accepted: string[];
  /** Botga borib qaytish kabi qo'shimcha amallar ro'yxati */
  steps?: string[];
  /** Yangi oynada ochiladigan tashqi havola (masalan Telegram bot) */
  externalLink?: { url: string; label: string };
  /** To'g'ri javobdan keyin ko'rsatiladigan maxsus animatsiyali sarlavha */
  specialReveal?: { emoji: string; text: string };
};

export const GIRL_NAME = "Sevinch";
export const BOY_NAME = "Muhammadali";

export const timeline = [
  { date: "5-iyun", text: "Telegramdan birinchi bor yozishgan kun" },
  { date: "14-iyun", text: "Birinchi uchrashuv" },
  { date: "5-iyul", text: "Ikkinchi uchrashuv" },
];

function normalize(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[.,]/g, "-")
    .replace(/\s*-\s*/g, "-");
}

export function isCorrect(puzzle: Puzzle, value: string): boolean {
  const normalized = normalize(value);
  return puzzle.accepted.some((answer) => normalize(answer) === normalized);
}

export const puzzles: Puzzle[] = [
  {
    id: 1,
    icon: "🎧",
    label: "1-tilsim",
    prompt:
      "Pastdagi botga kirib sirni och. Bot senga bir audio yuboradi — o'sha audio necha soniyaligini yoz.",
    steps: [
      "Pastdagi tugma orqali botni och",
      "\"/start\" bbuyrug'ini yubor",
      "Tellegramda bir-birimizga birinchi marta yozgan kunimizni oy:kun tartibida, raqaamda, orasida \":\" bilan yoz (format: II:KK)",
      "Bot yuborgan audio necha soniyaligini diqqat bilan tingla",
    ],
    externalLink: { url: "https://t.me/SuralarQuron_bot", label: "Botni ochish 🤖" },
    hint: "Oyni oldin, kunni keyin yoz — ikkalasi ham ikki xonali raqam bo'lsin.",
    type: "text",
    accepted: ["15"],
  },
  {
    id: 2,
    icon: "🏬",
    label: "2-tilsim",
    prompt: "Birincchi marta uchrashgan joyimizning brend nomi necha harfdan iborat ekkan?",
    hint: "O'sha joyning to'liq nomini xayolingda yoz va harflarini (bo'shliqsiz) birma-bir sanab chiq.",
    type: "text",
    accepted: ["15"],
  },
  {
    id: 3,
    icon: "🖤",
    label: "3-tilsim",
    prompt:
      "1- va 2-tilsim savollarida yashiringan ortiqcha harflarni esla va ularning tarjimasini yoz.",
    hint: "Ikkala savolni yana bir bor diqqat bilan o'qib chiq — javob bitta so'zda.",
    type: "text",
    accepted: ["qora"],
    specialReveal: { emoji: "🖤", text: "Qoravoyim" },
  },
  {
    id: 4,
    icon: "🌍",
    label: "4-tilsim",
    prompt: "Birinchi marta uchrashgan sanamizda mustaqillikka erishgan davlat qaysi?",
    hint: "Bu davlat Afrikada joylashgan, nomi \"M\" harfi bilan boshlanadi.",
    type: "text",
    accepted: ["Malavi", "Malawi"],
  },
];
