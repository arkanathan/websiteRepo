"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Terminal, ShieldAlert, Lock } from "lucide-react"
import { useMode } from "@/components/mode-context"

export default function CommandGateway() {
  const { isGatewayOpen, setGatewayOpen, setRetroMode } = useMode()
  const [input, setInput] = useState("")
  const [error, setError] = useState(false)
  const [success, setSuccess] = useState(false)
  const [hintVisible, setHintVisible] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const hintTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Focus input when opened
  useEffect(() => {
    if (isGatewayOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    } else {
      // Reset state on close
      setInput("")
      setError(false)
      setSuccess(false)
      setHintVisible(false)
    }
  }, [isGatewayOpen])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const code = input.trim().toUpperCase()

    if (code === "INIT" || code === "DEPARTURE" || code === "MACAN") {
      setSuccess(true)
      setTimeout(() => {
        setRetroMode(true)
        setGatewayOpen(false)
      }, 1500)
    } else {
      setError(true)
      setInput("")
      setTimeout(() => setError(false), 500)
    }
  }

  const handleMouseEnter = () => {
    hintTimerRef.current = setTimeout(() => setHintVisible(true), 3000)
  }

  const handleMouseLeave = () => {
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current)
    setHintVisible(false)
  }

  return (
    <AnimatePresence>
      {isGatewayOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGatewayOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-md bg-[#050505] border border-[#FFB000] shadow-[0_0_30px_rgba(255,176,0,0.2)] overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-3 border-b border-[#FFB000]/30 bg-[#FFB000]/5">
              <div className="flex items-center gap-2 text-[#FFB000] text-xs font-bold tracking-widest">
                <Terminal className="w-3 h-3" />
                SECURE_GATEWAY
              </div>
              <button
                onClick={() => setGatewayOpen(false)}
                className="text-[#FFB000]/50 hover:text-[#FFB000] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-8">
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FFB000]/10 mb-3 border border-[#FFB000]/30">
                  {success ? (
                    <Lock className="w-6 h-6 text-[#FFB000] animate-pulse" />
                  ) : (
                    <ShieldAlert className="w-6 h-6 text-[#FFB000]" />
                  )}
                </div>
                <h3 className="text-[#FFB000] font-mono text-sm font-bold tracking-[0.2em] mb-1">
                  AUTHENTICATION REQUIRED
                </h3>
                <p className="text-[#FFB000]/60 text-[10px] font-mono">Enter override sequence to proceed</p>
              </div>

              <form onSubmit={handleSubmit} className="relative">
                <motion.div
                  animate={error ? { x: [-10, 10, -10, 10, 0] } : { x: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <div
                    className="relative group"
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#FFB000] font-mono text-lg">
                      &gt;
                    </span>
                    <input
                      ref={inputRef}
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value.toUpperCase())}
                      className={`w-full bg-[#0a0a0a] border-2 py-3 pl-8 pr-4 font-mono text-sm tracking-widest outline-none transition-all duration-300 ${
                        success
                          ? "border-[#39ff14] text-[#39ff14]"
                          : error
                            ? "border-red-500 text-red-500 placeholder-red-500/50"
                            : "border-[#FFB000]/30 focus:border-[#FFB000] text-[#FFB000]"
                      }`}
                      placeholder={error ? "ACCESS_DENIED" : "ENTER_CODE"}
                      disabled={success}
                    />
                    
                    {/* Blinking Cursor Effect (Visual only, actual cursor is in input) */}
                    {!input && !error && !success && (
                      <span className="absolute left-8 top-1/2 -translate-y-1/2 w-2 h-4 bg-[#FFB000] animate-pulse opacity-50 pointer-events-none" />
                    )}
                  </div>
                </motion.div>

                {/* Feedback Messages */}
                <div className="h-6 mt-2 text-center">
                  {success && (
                    <span className="text-[#39ff14] text-xs font-mono font-bold tracking-widest animate-pulse">
                      PERMISSION_GRANTED... LOADING
                    </span>
                  )}
                  {hintVisible && !success && !error && (
                    <span className="text-[#FFB000]/30 text-[10px] font-mono animate-fade-in">
                      HINT: Try 'INIT'
                    </span>
                  )}
                </div>
              </form>
            </div>

            {/* Decorative Footer */}
            <div className="h-1 w-full bg-gradient-to-r from-[#FFB000]/0 via-[#FFB000]/50 to-[#FFB000]/0" />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
