"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useToast } from "@/components/ui/use-toast"
import { DrawingCanvas } from "@/components/drawing-canvas"
import { PdfViewer } from "@/components/pdf-viewer"
import { cn } from "@/lib/utils"
import { ArrowLeft, Download, type File, Lock, Star, Trash2, Upload } from "lucide-react"

interface Note {
  id: string
  title: string | null
  content: any
  plain_content: string | null
  is_favorite: boolean | null
  is_locked: boolean | null
  color: string | null
}

interface NoteEditorProps {
  note: Note
}

export function NoteEditor({ note }: NoteEditorProps) {
  const [title, setTitle] = useState(note.title || "")
  const [content, setContent] = useState(note.content || {})
  const [plainContent, setPlainContent] = useState(note.plain_content || "")
  const [isFavorite, setIsFavorite] = useState(note.is_favorite || false)
  const [isLocked, setIsLocked] = useState(note.is_locked || false)
  const [selectedColor, setSelectedColor] = useState(note.color || "")
  const [activeTab, setActiveTab] = useState("edit")
  const [isSaving, setIsSaving] = useState(false)
  const [showColorPicker, setShowColorPicker] = useState(false)
  const [pdfFile, setPdfFile] = useState<File | null>(null)
  const editorRef = useRef<HTMLDivElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()
  const { toast } = useToast()
  const supabase = createClientComponentClient()

  // Auto-save timer
  useEffect(() => {
    const timer = setTimeout(() => {
      saveNote()
    }, 2000)

    return () => clearTimeout(timer)
  }, [title, content, plainContent, isFavorite, isLocked, selectedColor])

  const saveNote = async () => {
    if (isSaving) return

    setIsSaving(true)
    try {
      const { error } = await supabase
        .from("notes")
        .update({
          title,
          content,
          plain_content: plainContent,
          is_favorite: isFavorite,
          is_locked: isLocked,
          color: selectedColor,
          updated_at: new Date().toISOString(),
        })
        .eq("id", note.id)

      if (error) throw error
    } catch (error: any) {
      toast({
        title: "Error saving note",
        description: error.message,
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleContentChange = (e: React.FormEvent<HTMLDivElement>) => {
    const newContent = e.currentTarget.innerHTML
    setContent({ ...content, html: newContent })
    setPlainContent(e.currentTarget.textContent || "")
  }

  const handleImportPdf = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === "application/pdf") {
      setPdfFile(file)
      setActiveTab("pdf")
    } else {
      toast({
        title: "Invalid file",
        description: "Please select a PDF file",
        variant: "destructive",
      })
    }
  }

  const handleExportPdf = async () => {
    // This would be implemented with a PDF generation library
    toast({
      title: "Export PDF",
      description: "PDF export functionality would be implemented here",
    })
  }

  const handleDeleteNote = async () => {
    if (confirm("Are you sure you want to delete this note?")) {
      try {
        const { error } = await supabase.from("notes").update({ is_archived: true }).eq("id", note.id)

        if (error) throw error

        router.push("/notes")
        router.refresh()
      } catch (error: any) {
        toast({
          title: "Error deleting note",
          description: error.message,
          variant: "destructive",
        })
      }
    }
  }

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => router.push("/notes")}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-xl font-bold border-none focus-visible:ring-0 focus-visible:ring-offset-0 h-auto py-0"
            placeholder="Untitled Note"
          />
        </div>
        <div className="flex items-center gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => setIsFavorite(!isFavorite)}>
                  <Star className={cn("h-5 w-5", isFavorite && "fill-yellow-400 text-yellow-400")} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>{isFavorite ? "Remove from favorites" : "Add to favorites"}</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={() => setIsLocked(!isLocked)}>
                  <Lock className={cn("h-5 w-5", isLocked && "fill-blue-400 text-blue-400")} />
                </Button>
              </TooltipTrigger>
              <TooltipContent>{isLocked ? "Unlock note" : "Lock note"}</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={handleImportPdf}>
                  <Upload className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Import PDF</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="application/pdf"
            className="hidden"
          />

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={handleExportPdf}>
                  <Download className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Export as PDF</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={handleDeleteNote}>
                  <Trash2 className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Delete note</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <div className="border-b px-4">
          <TabsList>
            <TabsTrigger value="edit">Edit</TabsTrigger>
            <TabsTrigger value="draw">Draw</TabsTrigger>
            {pdfFile && <TabsTrigger value="pdf">PDF</TabsTrigger>}
          </TabsList>
        </div>

        <TabsContent value="edit" className="flex-1 p-4 overflow-auto">
          <div
            ref={editorRef}
            contentEditable
            className="outline-none min-h-full p-4"
            dangerouslySetInnerHTML={{ __html: content.html || "" }}
            onInput={handleContentChange}
          />
        </TabsContent>

        <TabsContent value="draw" className="flex-1 overflow-hidden">
          <DrawingCanvas />
        </TabsContent>

        {pdfFile && (
          <TabsContent value="pdf" className="flex-1 overflow-auto">
            <PdfViewer file={pdfFile} />
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}

