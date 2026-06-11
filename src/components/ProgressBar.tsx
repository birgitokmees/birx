type Props = {
  value: number
  max: number
  label?: string
}

export function ProgressBar({ value, max, label }: Props) {
  const pct = Math.round((value / max) * 100)
  return (
    <div>
      {label && (
        <div className="flex justify-between text-sm mb-2">
          <span className="text-warm-500">{label}</span>
          <span className="text-accent-soft font-medium tabular-nums">{pct}%</span>
        </div>
      )}
      <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-honey transition-all duration-500 motion-reduce:transition-none shadow-[0_0_12px_color-mix(in_srgb,var(--color-accent)_45%,transparent)]"
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  )
}
