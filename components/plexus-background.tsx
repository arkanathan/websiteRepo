"use client"

import { useEffect, useRef } from "react"

export default function PlexusBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // --- CONFIGURATION ---
    const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789$#%&@ΞΦΨΩλπΣΔΘ"
    const PARTICLE_COUNT = 150 // Density of data
    const SCANNER_RADIUS = 180 // Size of the Hunter's vision
    const DECRYPT_SPEED = 2 // How fast chars scramble when active

    // Colors
    const COLOR_IDLE = "148, 163, 184" // Slate-400 (was Slate-500)
    const COLOR_ACTIVE = "0, 243, 255" // Cyan (Decrypted)

    let width = 0
    let height = 0
    const mouse = { x: -1000, y: -1000 }

    // --- GLYPH CLASS ---
    class Glyph {
      x: number
      y: number
      char: string
      size: number
      vx: number
      vy: number
      decryptTimer: number

      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.char = CHARS[Math.floor(Math.random() * CHARS.length)]
        this.size = Math.floor(Math.random() * 10) + 8 // Random font size
        this.vx = (Math.random() - 0.5) * 0.3 // Slow drift X
        this.vy = (Math.random() - 0.5) * 0.3 // Slow drift Y
        this.decryptTimer = 0
      }

      update() {
        // 1. Physics (Drift)
        this.x += this.vx
        this.y += this.vy

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1
        if (this.y < 0 || this.y > height) this.vy *= -1

        // 2. Interaction (The Hunter)
        const dx = this.x - mouse.x
        const dy = this.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        // IS ACTIVE?
        if (dist < SCANNER_RADIUS) {
          // DECRYPTION EFFECT: Scramble character rapidly
          this.decryptTimer++
          if (this.decryptTimer % DECRYPT_SPEED === 0) {
            this.char = CHARS[Math.floor(Math.random() * CHARS.length)]
          }

          // VISUALS: Bright & Connected
          const alpha = 1 - dist / SCANNER_RADIUS // Fade out at edges

          // Draw Connection Line (The Tether)
          ctx!.beginPath()
          ctx!.moveTo(this.x, this.y)
          ctx!.lineTo(mouse.x, mouse.y)
          ctx!.strokeStyle = `rgba(${COLOR_ACTIVE}, ${alpha * 0.3})`
          ctx!.lineWidth = 1
          ctx!.stroke()

          // Draw Glowy Text
          ctx!.font = `bold ${this.size + 2}px monospace`
          ctx!.fillStyle = `rgba(${COLOR_ACTIVE}, ${alpha})`
          ctx!.shadowBlur = 10
          ctx!.shadowColor = `rgba(${COLOR_ACTIVE}, ${alpha})`
          ctx!.fillText(this.char, this.x, this.y)
          ctx!.shadowBlur = 0 // Reset for performance
        } else {
          // IDLE STATE: Faint & Static
          ctx!.font = `${this.size}px monospace`
          ctx!.fillStyle = `rgba(${COLOR_IDLE}, 0.4)`
          ctx!.fillText(this.char, this.x, this.y)
        }
      }
    }

    let glyphs: Glyph[] = []

    // --- INIT ---
    const init = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
      glyphs = []
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        glyphs.push(new Glyph())
      }
    }

    // --- LOOP ---
    let animationFrameId: number
    const animate = () => {
      // Clear with slight trail? No, keep it clean for this effect.
      ctx.clearRect(0, 0, width, height)

      glyphs.forEach((g) => g.update())

      // Optional: Draw "Scanner Ring" around mouse
      if (mouse.x > 0) {
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, SCANNER_RADIUS, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${COLOR_ACTIVE}, 0.1)`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    init()
    animate()

    // --- LISTENERS ---
    const handleResize = () => init()
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
    }

    window.addEventListener("resize", handleResize)
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <div className="fixed inset-0 -z-10 bg-[#020617] overflow-hidden">
      {/* 1. Background Grid (The Static Noise) */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#00f3ff 1px, transparent 1px), linear-gradient(90deg, #00f3ff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* 2. Vignette (Focus the eye) */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_100%)] pointer-events-none z-10" />

      {/* 3. The Canvas Layer */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
    </div>
  )
}
