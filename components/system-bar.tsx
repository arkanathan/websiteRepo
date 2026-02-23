"use client"

import { useState, useEffect, useRef } from "react"

export default function SystemBar() {
  const [latency, setLatency] = useState(4)
  const [uptime, setUptime] = useState(0)
  const [threatLevel, setThreatLevel] = useState<"LOW" | "ELEVATED">("LOW")
  const frameRef = useRef<number>(0)

  // Live fluctuating latency
  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(Math.floor(Math.random() * 16) + 2)
    }, 800)
    return () => clearInterval(interval)
  }, [])

  // Uptime counter
  useEffect(() => {
    const interval = setInterval(() => {
      setUptime((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  // Occasional threat level flicker
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.92) {
        setThreatLevel("ELEVATED")
        setTimeout(() => setThreatLevel("LOW"), 2000)
      }
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Breathing pulse animation
  useEffect(() => {
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate)
    }
    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [])

  const formatUptime = (s: number) => {
    const h = String(Math.floor(s / 3600)).padStart(2, "0")
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0")
    const sec = String(s % 60).padStart(2, "0")
    return `${h}:${m}:${sec}`
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-7 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1a1a2e] flex items-center justify-between px-4 font-mono text-[9px] tracking-wider select-none">
      <div className="flex items-center gap-4">
        <span className="text-[#00f0ff] font-bold">MACAN_OS v2.0</span>
        <span className="text-[#444]">|</span>
        <span className="text-[#666]">
          KERNEL: <span className="text-[#888]">6.8.0-cyb</span>
        </span>
        <span className="text-[#444]">|</span>
        <span className="text-[#666]">
          SECURE_BOOT: <span className="text-[#39ff14]">ENABLED</span>
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-[#666]">
          UPTIME:{" "}
          <span className="text-[#00f0ff] tabular-nums">{formatUptime(uptime)}</span>
        </span>
        <span className="text-[#444]">|</span>
        <span className="text-[#666]">
          LATENCY:{" "}
          <span
            className={`tabular-nums transition-colors duration-300 ${
              latency > 12 ? "text-[#ff006e]" : latency > 8 ? "text-yellow-500" : "text-[#39ff14]"
            }`}
          >
            {String(latency).padStart(2, "0")}ms
          </span>
        </span>
        <span className="text-[#444]">|</span>
        <span className="text-[#666]">
          THREAT_LEVEL:{" "}
          <span
            className={`font-bold transition-all duration-500 ${
              threatLevel === "LOW" ? "text-[#39ff14]" : "text-[#ff006e] animate-pulse"
            }`}
          >
            {threatLevel}
          </span>
        </span>
        <div
          className={`w-1.5 h-1.5 rounded-full transition-colors duration-500 ${
            threatLevel === "LOW" ? "bg-[#39ff14] animate-pulse" : "bg-[#ff006e] animate-ping"
          }`}
        />
      </div>
    </div>
  )
}
