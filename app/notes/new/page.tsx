import { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export default async function NewNotePage() {
  const supabase = createServerComponentClient({ cookies })
  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (!session) {
    redirect("/login")
  }

  // Create a new empty note
  const { data: note, error } = await supabase
    .from("notes")
    .insert({
      user_id: session.user.id,
      title: "Untitled Note",
      content: {},
      plain_content: "",
    })
    .select()
    .single()

  if (error) {
    console.error("Error creating note:", error)
    return (
      <div className="p-4">
        <h1 className="text-xl font-bold">Error creating note</h1>
        <p className="text-muted-foreground">{error.message}</p>
      </div>
    )
  }

  redirect(`/notes/${note.id}`)
}

