import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useAccessibility } from "@/contexts/accessibility-context"
import { Settings, Type, Contrast, X, Check } from "lucide-react"

export function AccessibilityControls() {
  const [isOpen, setIsOpen] = useState(false)
  const { textSize, setTextSize, contrastMode, setContrastMode } = useAccessibility()

  const textSizes = [
    { value: "default", label: "Default", size: "text-sm" },
    { value: "medium", label: "Medium", size: "text-base" },
    { value: "large", label: "Large", size: "text-lg" },
    { value: "extra-large", label: "Extra Large", size: "text-xl" },
  ] as const

  const contrastModes = [
    { value: "normal", label: "Normal Contrast", description: "Standard colors" },
    { value: "high", label: "High Contrast", description: "Enhanced visibility" },
    { value: "low", label: "Low Contrast", description: "Reduced eye strain" },
  ] as const

  return (
    <>
      {/* Floating Accessibility Button */}
      <Button
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full shadow-xl hover:scale-110 transition-transform"
        aria-label="Open accessibility settings"
        aria-expanded={isOpen}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Settings className="h-6 w-6" />}
      </Button>

      {/* Accessibility Panel */}
      {isOpen && (
        <Card className="fixed bottom-24 right-6 z-50 w-80 md:w-96 shadow-2xl border-2 animate-in slide-in-from-bottom-4">
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center gap-3 pb-3 border-b">
              <Settings className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="text-lg font-bold text-foreground">Accessibility Settings</h2>
            </div>

            {/* Text Size Controls */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Type className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="font-semibold text-foreground">Text Size</h3>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {textSizes.map((size) => (
                  <Button
                    key={size.value}
                    variant={textSize === size.value ? "default" : "outline"}
                    onClick={() => setTextSize(size.value)}
                    className="relative justify-start h-auto py-3"
                    aria-pressed={textSize === size.value}
                  >
                    <span className={size.size}>{size.label}</span>
                    {textSize === size.value && <Check className="h-4 w-4 ml-auto" aria-hidden="true" />}
                  </Button>
                ))}
              </div>
            </div>

            {/* Contrast Mode Controls */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Contrast className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="font-semibold text-foreground">Contrast Mode</h3>
              </div>
              <div className="space-y-2">
                {contrastModes.map((mode) => (
                  <Button
                    key={mode.value}
                    variant={contrastMode === mode.value ? "default" : "outline"}
                    onClick={() => setContrastMode(mode.value)}
                    className="w-full justify-start h-auto py-3 px-4"
                    aria-pressed={contrastMode === mode.value}
                  >
                    <div className="flex items-start gap-3 w-full">
                      <div className="flex-1 text-left">
                        <div className="font-medium">{mode.label}</div>
                        <div className="text-xs opacity-80">{mode.description}</div>
                      </div>
                      {contrastMode === mode.value && <Check className="h-4 w-4 mt-1" aria-hidden="true" />}
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Info Text */}
            <p className="text-xs text-muted-foreground text-center pt-3 border-t">
              Your preferences are saved automatically
            </p>
          </div>
        </Card>
      )}
    </>
  )
}
