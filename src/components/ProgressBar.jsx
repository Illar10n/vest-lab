export function ProgressBar({
  label,
  value,
  size = 'md',
  barClassName = 'bg-lab-accent',
}) {
  const clamped = Math.max(0, Math.min(100, value ?? 0));
  const barHeight = size === 'sm' ? 'h-1.5' : 'h-2';

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="text-slate-400">{label}</span>
        <span className="font-semibold text-white">{clamped}%</span>
      </div>
      <div className={`${barHeight} w-full overflow-hidden rounded-full bg-white/10`}>
        <div
          className={`h-full rounded-full transition-all duration-300 ${barClassName}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}