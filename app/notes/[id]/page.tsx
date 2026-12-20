import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { notFound, redirect } from "next/navigation"
import { NoteEditor } from "@/components/note-editor"

export default async function NotePage({ params }: { params: { id: string } }) {
  const supabase = createServerComponentClient({ cookies })
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect("/login")
  }

  const { data: note } = await supabase
    .from("notes")
    .select("*")
    .eq("id", params.id)
    .eq("user_id", session.user.id)
    .single()

  if (!note) {
    notFound()
  }

  // Update last accessed timestamp
  await supabase.from("notes").update({ last_accessed_at: new Date().toISOString() }).eq("id", params.id)

  return <NoteEditor note={note} />
}

