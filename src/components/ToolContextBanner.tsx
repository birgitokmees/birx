type ToolContextBannerProps = {
  why: string
  context: string
}

export function ToolContextBanner({ why, context }: ToolContextBannerProps) {
  return (
    <div className="glass-panel p-5 mb-6 border-l-2 border-l-accent/60">
      <p className="text-sm font-medium text-accent-soft leading-relaxed">{why}</p>
      <p className="text-sm text-warm-500 mt-2 leading-relaxed">{context}</p>
    </div>
  )
}
