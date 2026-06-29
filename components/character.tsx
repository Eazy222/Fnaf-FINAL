"use client"

import type { CSSProperties } from "react"

export type CharacterConfig = {
  id: string
  name: string
  src: string
  /** horizontal center, as a % of the stage width */
  left: number
  /** distance of the feet from the stage bottom, as a % of stage height */
  bottom: number
  /** width of the sprite, as a % of the stage width */
  width: number
  /** breathing animation duration in seconds */
  bobDuration: number
  /** offset so the characters don't all bob in unison */
  bobDelay: number
  /** spotlight flicker duration in seconds */
  flickerDuration: number
  flickerDelay: number
  /** flip the sprite horizontally */
  flip?: boolean
}

type CharacterProps = {
  character: CharacterConfig
  animate: boolean
  spotlights: boolean
}

export function Character({ character, animate, spotlights }: CharacterProps) {
  const {
    name,
    src,
    left,
    bottom,
    width,
    bobDuration,
    bobDelay,
    flickerDuration,
    flickerDelay,
    flip,
  } = character

  const wrapperStyle: CSSProperties = {
    left: `${left}%`,
    bottom: `${bottom}%`,
    width: `${width}%`,
  }

  const bobStyle = {
    "--bob-duration": `${bobDuration}s`,
    "--bob-delay": `${bobDelay}s`,
  } as CSSProperties

  const flickerStyle = {
    "--flicker-duration": `${flickerDuration}s`,
    "--flicker-delay": `${flickerDelay}s`,
  } as CSSProperties

  return (
    <div
      className="absolute -translate-x-1/2"
      style={wrapperStyle}
      aria-hidden="false"
    >
      <div className={animate ? "animate-bob" : ""} style={bobStyle}>
        <div className="relative">
          {/* Flickering spotlight cone above the character */}
          {spotlights && (
            <div
              className={`pointer-events-none absolute -inset-x-[40%] -top-[55%] bottom-[-6%] ${
                animate ? "animate-flicker" : ""
              }`}
              style={{
                ...flickerStyle,
                background:
                  "radial-gradient(60% 75% at 50% 18%, rgba(255,244,200,0.85) 0%, rgba(255,230,150,0.4) 32%, rgba(255,220,120,0.12) 55%, rgba(255,220,120,0) 72%)",
                opacity: animate ? undefined : 0.5,
              }}
            />
          )}

          {/* Soft contact shadow on the floor */}
          <div
            className="pointer-events-none absolute bottom-0 left-1/2 h-[6%] w-[78%] -translate-x-1/2 translate-y-1/2 rounded-[50%]"
            style={{
              background:
                "radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 70%)",
            }}
          />

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src || "/placeholder.svg"}
            alt={`${name}, a pixel-art animatronic character on the stage`}
            className="pixelated relative block h-auto w-full select-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.6)]"
            style={flip ? { transform: "scaleX(-1)" } : undefined}
            draggable={false}
          />
        </div>
      </div>
    </div>
  )
}
