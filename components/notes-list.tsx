"use client"

import { useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { formatDate, truncateText } from "@/lib/utils"
import { Star } from "lucide-react"

interface Note {
  id: string
  title: string | null
  plain_content: string | null
  is_favorite: boolean | null
  updated_at: string
}

interface NotesListProps {
  notes: Note[]
}

export function NotesList({ notes }: NotesListProps) {
  const [sortBy, setSortBy] = useState<"updated_at" | "title">("updated_at")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const sortedNotes = [...notes].sort((a, b) => {
    if (sortBy === "updated_at") {
      return sortOrder === "desc"
        ? new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
        : new Date(a.updated_at).getTime() - new Date(b.updated_at).getTime()
    } else {
      const titleA = a.title || ""
      const titleB = b.title || ""
      return sortOrder === "desc" ? titleB.localeCompare(titleA) : titleA.localeCompare(titleB)
    }
  })

  if (notes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-4">
        <h3 className="text-xl font-semibold mb-2">No notes found</h3>
        <p className="text-muted-foreground mb-4">Create a new note to get started</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {sortedNotes.map((note) => (
        <Link key={note.id} href={`/notes/${note.id}`}>
          <Card className="h-full cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium truncate">{note.title || "Untitled Note"}</h3>
                {note.is_favorite && <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />}
              </div>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {truncateText(note.plain_content || "", 100)}
              </p>
              <p className="text-xs text-muted-foreground">{formatDate(note.updated_at)}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}

