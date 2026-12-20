"use client"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const colors = [
  { name: "Red", value: "#ef4444" },
  { name: "Orange", value: "#f97316" },
  { name: "Yellow", value: "#eab308" },
  { name: "Green", value: "#22c55e" },
  { name: "Blue", value: "#3b82f6" },
  { name: "Purple", value: "#a855f7" },
  { name: "Pink", value: "#ec4899" },
  { name: "Gray", value: "#6b7280" },
]

interface ColorPickerProps {
  selectedColor: string
  onColorChange: (color: string) => void
}

export function ColorPicker({ selectedColor, onColorChange }: ColorPickerProps) {
  return (
    <div className="flex flex-wrap gap-2 p-2">
      {colors.map((color) => (
        <Button
          key={color.value}
          variant="ghost"
          size="icon"
          className={cn("rounded-full w-8 h-8", selectedColor === color.value && "ring-2 ring-offset-2")}
          style={{ backgroundColor: color.value }}
          onClick={() => onColorChange(color.value)}
        >
          <span className="sr-only">{color.name}</span>
        </Button>
      ))}
    </div>
  )
}

