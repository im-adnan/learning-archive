"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ChevronLeft, ChevronRight, Download, Plus, Minus } from "lucide-react"

interface PdfViewerProps {
  file: File
}

export function PdfViewer({ file }: PdfViewerProps) {
  const [url, setUrl] = useState<string>("")
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [scale, setScale] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (file) {
      const fileUrl = URL.createObjectURL(file)
      setUrl(fileUrl)
      setLoading(false)

      return () => {
        URL.revokeObjectURL(fileUrl)
      }
    }
  }, [file])

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1)
    }
  }

  const handleZoomIn = () => {
    setScale(Math.min(scale + 0.1, 2))
  }

  const handleZoomOut = () => {
    setScale(Math.max(scale - 0.1, 0.5))
  }

  return (
    <div className="h-full flex flex-col">
      <div className="border-b p-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={handlePrevPage} disabled={currentPage <= 1}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-1">
            <Input
              type="number"
              value={currentPage}
              onChange={(e) => {
                const page = Number.parseInt(e.target.value)
                if (page > 0 && page <= totalPages) {
                  setCurrentPage(page)
                }
              }}
              className="w-16 h-8"
              min={1}
              max={totalPages}
            />
            <span className="text-sm text-muted-foreground">/ {totalPages}</span>
          </div>
          <Button variant="outline" size="icon" onClick={handleNextPage} disabled={currentPage >= totalPages}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={handleZoomOut}>
            <Minus className="h-4 w-4" />
          </Button>
          <span className="text-sm">{Math.round(scale * 100)}%</span>
          <Button variant="outline" size="icon" onClick={handleZoomIn}>
            <Plus className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              const link = document.createElement("a")
              link.href = url
              link.download = file.name
              link.click()
            }}
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 flex justify-center">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <p>Loading PDF...</p>
          </div>
        ) : (
          <iframe
            src={`${url}#page=${currentPage}`}
            className="w-full h-full border"
            style={{ transform: `scale(${scale})`, transformOrigin: "center top" }}
          />
        )}
      </div>
    </div>
  )
}

