import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

type TextSize = "default" | "medium" | "large" | "extra-large"
type ContrastMode = "normal" | "high" | "low"

interface AccessibilityContextType {
  textSize: TextSize
  setTextSize: (size: TextSize) => void
  contrastMode: ContrastMode
  setContrastMode: (mode: ContrastMode) => void
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined)

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [textSize, setTextSize] = useState<TextSize>("default")
  const [contrastMode, setContrastMode] = useState<ContrastMode>("normal")

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedTextSize = localStorage.getItem("textSize") as TextSize
    const savedContrastMode = localStorage.getItem("contrastMode") as ContrastMode

    if (savedTextSize) setTextSize(savedTextSize)
    if (savedContrastMode) setContrastMode(savedContrastMode)
  }, [])

  // Apply text size to document
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute("data-text-size", textSize)
    localStorage.setItem("textSize", textSize)
  }, [textSize])

  // Apply contrast mode to document
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute("data-contrast", contrastMode)
    localStorage.setItem("contrastMode", contrastMode)
  }, [contrastMode])

  return (
    <AccessibilityContext.Provider
      value={{
        textSize,
        setTextSize,
        contrastMode,
        setContrastMode,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  )
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext)
  if (!context) {
    throw new Error("useAccessibility must be used within AccessibilityProvider")
  }
  return context
}
