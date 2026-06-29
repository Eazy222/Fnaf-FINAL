type CrtOverlayProps = {
  active: boolean
}

export function CrtOverlay({ active }: CrtOverlayProps) {
  if (!active) return null

  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {/* Static horizontal scanlines */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 1px, rgba(0,0,0,0.35) 2px, rgba(0,0,0,0.35) 3px)",
        }}
      />

      {/* Subtle RGB aperture grille */}
      <div
        className="absolute inset-0 opacity-15 mix-blend-color-burn"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to right, rgba(255,0,0,0.5) 0px, rgba(0,255,0,0.5) 1px, rgba(0,0,255,0.5) 2px, rgba(0,0,0,0) 3px)",
        }}
      />

      {/* Moving scan sweep */}
      <div className="absolute inset-0">
        <div
          className="animate-crt-scan absolute inset-x-0 h-1/3"
          style={{
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>

      {/* Edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 120% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 82%, rgba(0,0,0,0.8) 100%)",
        }}
      />

      {/* Faint screen tint */}
      <div className="absolute inset-0 bg-[#0a1410] opacity-10" />
    </div>
  )
}
