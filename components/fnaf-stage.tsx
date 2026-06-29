"use client"

import { useState } from "react"
import { Character, type CharacterConfig } from "@/components/character"
import { CrtOverlay } from "@/components/crt-overlay"

const CHARACTERS: CharacterConfig[] = [
  {
    id: "foxy",
    name: "Foxy",
    src: "/foxy.png",
    left: 11,
    bottom: 4,
    width: 15,
    bobDuration: 3.4,
    bobDelay: 0.2,
    flickerDuration: 5.1,
    flickerDelay: 0.6,
  },
  {
    id: "bonnie",
    name: "Bonnie",
    src: "/bonnie.png",
    left: 33,
    bottom: 26,
    width: 16,
    bobDuration: 2.9,
    bobDelay: 0.5,
    flickerDuration: 4.3,
    flickerDelay: 0,
  },
  {
    id: "freddy",
    name: "Freddy",
    src: "/freddy.png",
    left: 50,
    bottom: 25,
    width: 17,
    bobDuration: 3.2,
    bobDelay: 0,
    flickerDuration: 4.8,
    flickerDelay: 0.3,
  },
  {
    id: "chica",
    name: "Chica",
    src: "/chica.png",
    left: 67,
    bottom: 26,
    width: 16,
    bobDuration: 2.6,
    bobDelay: 0.8,
    flickerDuration: 3.9,
    flickerDelay: 0.9,
  },
  {
    id: "golden-freddy",
    name: "Golden Freddy",
    src: "/golden-freddy.png",
    left: 89,
    bottom: 4,
    width: 15,
    bobDuration: 3.9,
    bobDelay: 0.4,
    flickerDuration: 5.6,
    flickerDelay: 1.2,
  },
]

export function FnafStage() {
  const [animate, setAnimate] = useState(true)
  const [spotlights, setSpotlights] = useState(true)
  const [crt, setCrt] = useState(true)

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-[#0b0d10] p-4 sm:p-6">
      <header className="text-center">
        <h1 className="font-mono text-2xl font-bold tracking-tight text-[#e8b73a] sm:text-3xl text-balance">
          {"Freddy Fazbear's Pizza — Show Stage"}
        </h1>
        <p className="mt-1 font-mono text-xs text-[#7d8794] sm:text-sm text-pretty">
          {"Cam 1A · Live Feed"}
        </p>
      </header>

      {/* Stage viewport — keeps the source artwork's square framing, scales responsively */}
      <div className="w-full max-w-4xl">
        <div
          className="relative aspect-square w-full overflow-hidden rounded-lg border-2 border-[#1c2128] bg-black shadow-2xl"
          role="img"
          aria-label="A pixel-art Five Nights at Freddy's stage with Freddy, Bonnie, Chica, Foxy and Golden Freddy"
        >
          {/* Background scene */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/stage-bg.png"
            alt=""
            aria-hidden="true"
            className="pixelated absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />

          {/* Layered characters */}
          {CHARACTERS.map((character) => (
            <Character
              key={character.id}
              character={character}
              animate={animate}
              spotlights={spotlights}
            />
          ))}

          {/* Ambient dark wash to blend characters into the scene */}
          <div
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                "radial-gradient(140% 100% at 50% 35%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)",
            }}
          />

          {/* CRT monitor simulation */}
          <div className={crt ? "animate-crt-screen" : ""}>
            <CrtOverlay active={crt} />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <ToggleButton label="Idle Motion" active={animate} onClick={() => setAnimate((v) => !v)} />
        <ToggleButton label="Spotlights" active={spotlights} onClick={() => setSpotlights((v) => !v)} />
        <ToggleButton label="CRT Filter" active={crt} onClick={() => setCrt((v) => !v)} />
      </div>
    </main>
  )
}

function ToggleButton({
  label,
  active,
  onClick,
}: {
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-md border px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wide transition-colors ${
        active
          ? "border-[#e8b73a] bg-[#e8b73a]/15 text-[#e8b73a]"
          : "border-[#2a313a] bg-transparent text-[#6b7480] hover:border-[#3a424d] hover:text-[#9aa4b0]"
      }`}
    >
      {label}
      <span className="ml-2 opacity-70">{active ? "ON" : "OFF"}</span>
    </button>
  )
}
