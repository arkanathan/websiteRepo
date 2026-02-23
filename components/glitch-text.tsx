"use client"

import type React from "react"

interface GlitchTextProps {
  children: React.ReactNode
  className?: string
}

export default function GlitchText({ children, className = "" }: GlitchTextProps) {
  return <span className={`inline-block glitch-hover neon-text ${className}`}>{children}</span>
}
