import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { NotesList } from "@/components/notes-list"
import { SearchBar } from "@/components/search-bar"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"

export default async function NotesPage() {
  const supabase = createServerComponentClient({ cookies })
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    return null
  }

  const { data: notes } = await supabase
    .from("notes")
    .select("*")
    .eq("user_id", session.user.id)
    .eq("is_archived", false)
    .order("updated_at", { ascending: false })

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <h1 className="text-2xl font-bold">All notes</h1>
        <div className="flex items-center gap-2">
          <SearchBar />
          <Button asChild>
            <Link href="/notes/new">
              <Plus className="h-4 w-4 mr-2" />
              New Note
            </Link>
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-auto p-4">
        <NotesList notes={notes || []} />
      </div>
    </div>
  )
}

