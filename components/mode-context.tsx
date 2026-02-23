"use client"

import React, { createContext, useContext, useState } from "react"

interface ModeContextType {
  isRetroMode: boolean
  setRetroMode: (value: boolean) => void
  isGatewayOpen: boolean
  setGatewayOpen: (value: boolean) => void
}

const ModeContext = createContext<ModeContextType | undefined>(undefined)

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [isRetroMode, setRetroMode] = useState(false)
  const [isGatewayOpen, setGatewayOpen] = useState(false)

  return (
    <ModeContext.Provider value={{ isRetroMode, setRetroMode, isGatewayOpen, setGatewayOpen }}>
      {children}
    </ModeContext.Provider>
  )
}

export function useMode() {
  const context = useContext(ModeContext)
  if (context === undefined) {
    throw new Error("useMode must be used within a ModeProvider")
  }
  return context
}
