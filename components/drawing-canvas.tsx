"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { ColorPicker } from "@/components/color-picker"
import { Eraser, Pencil, Save, Trash2, Undo, Redo } from "lucide-react"

export function DrawingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ctx, setCtx] = useState<CanvasRenderingContext2D | null>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [tool, setTool] = useState<"pencil" | "eraser">("pencil")
  const [color, setColor] = useState("#000000")
  const [size, setSize] = useState(5)
  const [history, setHistory] = useState<ImageData[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  // Initialize canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext("2d")
    if (!context) return

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Set initial canvas background to white
    context.fillStyle = "#ffffff"
    context.fillRect(0, 0, canvas.width, canvas.height)

    setCtx(context)

    // Save initial state
    const initialState = context.getImageData(0, 0, canvas.width, canvas.height)
    setHistory([initialState])
    setHistoryIndex(0)

    // Handle resize
    const handleResize = () => {
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height)
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      context.putImageData(imageData, 0, 0)
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!ctx || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.beginPath()
    ctx.moveTo(x, y)
    setIsDrawing(true)

    // Set drawing styles
    if (tool === "pencil") {
      ctx.strokeStyle = color
      ctx.lineWidth = size
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
    } else {
      ctx.strokeStyle = "#ffffff"
      ctx.lineWidth = size * 2
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
    }
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !ctx || !canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.lineTo(x, y)
    ctx.stroke()
  }

  const stopDrawing = () => {
    if (!isDrawing || !ctx || !canvasRef.current) return

    ctx.closePath()
    setIsDrawing(false)

    // Save state to history
    const canvas = canvasRef.current
    const currentState = ctx.getImageData(0, 0, canvas.width, canvas.height)

    // Remove any states after current index (if we've undone and then drawn something new)
    const newHistory = history.slice(0, historyIndex + 1)
    setHistory([...newHistory, currentState])
    setHistoryIndex(newHistory.length)
  }

  const clearCanvas = () => {
    if (!ctx || !canvasRef.current) return

    const canvas = canvasRef.current
    ctx.fillStyle = "#ffffff"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Save cleared state
    const clearedState = ctx.getImageData(0, 0, canvas.width, canvas.height)
    setHistory([...history, clearedState])
    setHistoryIndex(history.length)
  }

  const undo = () => {
    if (historyIndex <= 0 || !ctx || !canvasRef.current) return

    const newIndex = historyIndex - 1
    const canvas = canvasRef.current
    ctx.putImageData(history[newIndex], 0, 0)
    setHistoryIndex(newIndex)
  }

  const redo = () => {
    if (historyIndex >= history.length - 1 || !ctx || !canvasRef.current) return

    const newIndex = historyIndex + 1
    const canvas = canvasRef.current
    ctx.putImageData(history[newIndex], 0, 0)
    setHistoryIndex(newIndex)
  }

  const saveDrawing = () => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const image = canvas.toDataURL("image/png")

    // Create a temporary link and trigger download
    const link = document.createElement("a")
    link.href = image
    link.download = `drawing-${new Date().toISOString()}.png`
    link.click()
  }

  return (
    <div className="h-full flex flex-col">
      <div className="border-b p-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant={tool === "pencil" ? "default" : "outline"} size="icon" onClick={() => setTool("pencil")}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant={tool === "eraser" ? "default" : "outline"} size="icon" onClick={() => setTool("eraser")}>
            <Eraser className="h-4 w-4" />
          </Button>
          <div className="w-32">
            <Slider value={[size]} min={1} max={20} step={1} onValueChange={(value) => setSize(value[0])} />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={undo} disabled={historyIndex <= 0}>
            <Undo className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={redo} disabled={historyIndex >= history.length - 1}>
            <Redo className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={clearCanvas}>
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={saveDrawing}>
            <Save className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {tool === "pencil" && (
        <div className="border-b p-2">
          <ColorPicker selectedColor={color} onColorChange={setColor} />
        </div>
      )}

      <div className="flex-1 overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-crosshair"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </div>
    </div>
  )
}

