"use client"

export default function Scanlines() {
  return (
    <div className="fixed inset-0 z-[55] pointer-events-none" aria-hidden="true">
      {/* Horizontal scanlines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.1) 2px, rgba(0,240,255,0.1) 4px)",
        }}
      />
      {/* Slow moving scan beam */}
      <div
        className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f0ff]/20 to-transparent"
        style={{
          animation: "scanBeam 8s linear infinite",
        }}
      />
      <style jsx>{`
        @keyframes scanBeam {
          0% {
            top: -2px;
          }
          100% {
            top: 100%;
          }
        }
      `}</style>
    </div>
  )
}
