"use client"

import { useEffect, useState } from "react"

export function useKonamiCode() {
  const [triggered, setTriggered] = useState(false)
  const SEQUENCE = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ]

  useEffect(() => {
    let cursor = 0
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === SEQUENCE[cursor]) {
        cursor++
        if (cursor === SEQUENCE.length) {
          setTriggered(true)
          cursor = 0
        }
      } else {
        cursor = 0
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return { triggered, setTriggered }
}
