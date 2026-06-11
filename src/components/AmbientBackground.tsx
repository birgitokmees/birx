export function AmbientBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-orb -top-32 -left-32 h-[28rem] w-[28rem] bg-accent/30" />
      <div className="ambient-orb top-1/3 -right-24 h-80 w-80 bg-honey/25" />
      <div className="ambient-orb -bottom-24 left-1/3 h-72 w-72 bg-sage/20" />
      <div
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(247,242,236,0.035) 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
    </div>
  )
}
