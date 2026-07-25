export default function ProgressLocks({
  total,
  completed,
}: {
  total: number;
  completed: number;
}) {
  const percent = Math.round((completed / total) * 100);

  return (
    <div className="w-full max-w-md">
      <div className="mb-2 flex items-center justify-between text-xs font-medium text-rose-400">
        <span>
          {completed}/{total} tilsim ochildi
        </span>
        <span>{percent}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-rose-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-rose-400 to-pink-500 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
