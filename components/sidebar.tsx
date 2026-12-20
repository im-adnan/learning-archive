"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { ModeToggle } from "@/components/mode-toggle"
import { cn } from "@/lib/utils"
import { Archive, File, FolderClosed, Hash, Lock, LogOut, Menu, Settings, Star, Trash2, Plus } from "lucide-react"

interface SidebarProps {
  userId: string
}

export function Sidebar({ userId }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [folders, setFolders] = useState<any[]>([])
  const [tags, setTags] = useState<any[]>([])
  const pathname = usePathname()
  const supabase = createClientComponentClient()

  useEffect(() => {
    const fetchFolders = async () => {
      const { data } = await supabase
        .from("folders")
        .select("*")
        .eq("user_id", userId)
        .is("parent_id", null)
        .order("name")

      if (data) {
        setFolders(data)
      }
    }

    const fetchTags = async () => {
      const { data } = await supabase.from("tags").select("*").eq("user_id", userId).order("name")

      if (data) {
        setTags(data)
      }
    }

    fetchFolders()
    fetchTags()
  }, [userId, supabase])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    window.location.href = "/login"
  }

  return (
    <div
      className={cn("flex flex-col border-r bg-background transition-all duration-300", collapsed ? "w-16" : "w-64")}
    >
      <div className="flex items-center justify-between p-4">
        {!collapsed && <h1 className="text-xl font-bold">Notes</h1>}
        <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)}>
          <Menu className="h-5 w-5" />
        </Button>
      </div>
      <ScrollArea className="flex-1">
        <nav className="px-2 py-2">
          <ul className="space-y-1">
            <li>
              <Button
                asChild
                variant="ghost"
                className={cn("w-full justify-start", pathname === "/notes" && "bg-accent")}
              >
                <Link href="/notes">
                  <File className="mr-2 h-4 w-4" />
                  {!collapsed && <span>All notes</span>}
                </Link>
              </Button>
            </li>
            <li>
              <Button
                asChild
                variant="ghost"
                className={cn("w-full justify-start", pathname === "/notes/favorites" && "bg-accent")}
              >
                <Link href="/notes/favorites">
                  <Star className="mr-2 h-4 w-4" />
                  {!collapsed && <span>Favorites</span>}
                </Link>
              </Button>
            </li>
            <li>
              <Button
                asChild
                variant="ghost"
                className={cn("w-full justify-start", pathname === "/notes/locked" && "bg-accent")}
              >
                <Link href="/notes/locked">
                  <Lock className="mr-2 h-4 w-4" />
                  {!collapsed && <span>Locked notes</span>}
                </Link>
              </Button>
            </li>
            <li>
              <Button
                asChild
                variant="ghost"
                className={cn("w-full justify-start", pathname === "/notes/archived" && "bg-accent")}
              >
                <Link href="/notes/archived">
                  <Archive className="mr-2 h-4 w-4" />
                  {!collapsed && <span>Archived</span>}
                </Link>
              </Button>
            </li>
          </ul>

          {!collapsed && folders.length > 0 && (
            <>
              <Separator className="my-4" />
              <div className="flex items-center justify-between px-2 py-2">
                <h2 className="text-sm font-semibold">Folders</h2>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <ul className="space-y-1">
                {folders.map((folder) => (
                  <li key={folder.id}>
                    <Button asChild variant="ghost" className="w-full justify-start">
                      <Link href={`/notes/folders/${folder.id}`}>
                        <FolderClosed className="mr-2 h-4 w-4" />
                        <span className="truncate">{folder.name}</span>
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {!collapsed && tags.length > 0 && (
            <>
              <Separator className="my-4" />
              <div className="flex items-center justify-between px-2 py-2">
                <h2 className="text-sm font-semibold">Tags</h2>
                <Button variant="ghost" size="icon" className="h-7 w-7">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <ul className="space-y-1">
                {tags.map((tag) => (
                  <li key={tag.id}>
                    <Button asChild variant="ghost" className="w-full justify-start">
                      <Link href={`/notes/tags/${tag.id}`}>
                        <Hash className="mr-2 h-4 w-4" style={{ color: tag.color || undefined }} />
                        <span className="truncate">{tag.name}</span>
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            </>
          )}

          <Separator className="my-4" />
          <ul className="space-y-1">
            <li>
              <Button
                asChild
                variant="ghost"
                className={cn("w-full justify-start", pathname === "/notes/trash" && "bg-accent")}
              >
                <Link href="/notes/trash">
                  <Trash2 className="mr-2 h-4 w-4" />
                  {!collapsed && <span>Trash</span>}
                </Link>
              </Button>
            </li>
            <li>
              <Button
                asChild
                variant="ghost"
                className={cn("w-full justify-start", pathname === "/settings" && "bg-accent")}
              >
                <Link href="/settings">
                  <Settings className="mr-2 h-4 w-4" />
                  {!collapsed && <span>Settings</span>}
                </Link>
              </Button>
            </li>
          </ul>
        </nav>
      </ScrollArea>
      <div className="p-4 border-t flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={handleSignOut}>
          <LogOut className="h-5 w-5" />
        </Button>
        {!collapsed && <ModeToggle />}
      </div>
    </div>
  )
}

