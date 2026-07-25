const HEARTS = [
  { left: "4%", size: 18, duration: 14, delay: 0 },
  { left: "12%", size: 12, duration: 11, delay: 2 },
  { left: "20%", size: 22, duration: 16, delay: 1 },
  { left: "29%", size: 14, duration: 12, delay: 4 },
  { left: "38%", size: 20, duration: 15, delay: 0.5 },
  { left: "47%", size: 12, duration: 10, delay: 3 },
  { left: "56%", size: 24, duration: 17, delay: 2.5 },
  { left: "65%", size: 15, duration: 13, delay: 1.5 },
  { left: "73%", size: 18, duration: 14, delay: 5 },
  { left: "81%", size: 12, duration: 11, delay: 3.5 },
  { left: "89%", size: 21, duration: 16, delay: 0.8 },
  { left: "96%", size: 14, duration: 12, delay: 4.5 },
];

export default function FloatingHearts({ dense = false }: { dense?: boolean }) {
  const hearts = dense
    ? [
        ...HEARTS,
        ...HEARTS.map((h) => ({
          ...h,
          left: `${(parseFloat(h.left) + 4) % 100}%`,
          delay: h.delay + 1.5,
        })),
      ]
    : HEARTS;

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {hearts.map((h, i) => (
        <span
          key={i}
          className="absolute bottom-[-10%] animate-float-up text-rose-400/40"
          style={{
            left: h.left,
            fontSize: h.size,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          ❤
        </span>
      ))}
    </div>
  );
}
