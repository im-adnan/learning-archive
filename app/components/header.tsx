'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Heart, Search, Menu, X } from 'lucide-react'
import { auth } from '../firebase/config'
import { signOut } from 'firebase/auth'

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<{ email: string | null } | null>(null)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((authUser) => {
      setUser(authUser ? { email: authUser.email } : null);
    })

    return () => unsubscribe()
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const navigateTo = (path: string) => {
    router.push(path)
    setIsMobileMenuOpen(false)
  }

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      router.push('/')
    } catch (error) {
      console.error("Error signing out: ", error)
    }
  }

  return (
    <header className="bg-white shadow-sm relative">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-primary">Mushk - E - Bahar</Link>
        <nav className="hidden md:flex space-x-4">
          <Link href="/" className="text-gray-600 hover:text-primary">Home</Link>
          <Link href="/shop" className="text-gray-600 hover:text-primary">Shop</Link>
          <Link href="/membership" className="text-gray-600 hover:text-primary">Membership</Link>
          <Link href="/about" className="text-gray-600 hover:text-primary">About</Link>
          <Link href="/contact" className="text-gray-600 hover:text-primary">Contact</Link>
          {user && (
            <Link href="/admin" className="text-gray-600 hover:text-primary">Admin</Link>
          )}
        </nav>
        <div className="flex items-center space-x-4">
          <div className="relative hidden md:block">
            <Input
              type="search"
              placeholder="Search..."
              className="pl-8 pr-2 py-1 rounded-full"
            />
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          </div>
          <Link href="/favorites" className="text-gray-600 hover:text-primary">
            <Heart className="h-6 w-6" />
          </Link>
          <Link href="/cart" className="text-gray-600 hover:text-primary">
            <ShoppingCart className="h-6 w-6" />
          </Link>
          {user ? (
            <Button onClick={handleSignOut} variant="ghost" className="text-gray-600 hover:text-primary">Sign Out</Button>
          ) : (
            <Link href="/auth" className="text-gray-600 hover:text-primary">Sign In</Link>
          )}
          <Button variant="ghost" className="md:hidden" onClick={toggleMobileMenu} aria-label="Menu">
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-md z-50">
          <nav className="flex flex-col p-4 space-y-4">
            <Button variant="ghost" onClick={() => navigateTo('/')}>Home</Button>
            <Button variant="ghost" onClick={() => navigateTo('/shop')}>Shop</Button>
            <Button variant="ghost" onClick={() => navigateTo('/membership')}>Membership</Button>
            <Button variant="ghost" onClick={() => navigateTo('/about')}>About</Button>
            <Button variant="ghost" onClick={() => navigateTo('/contact')}>Contact</Button>
            {user && (
              <Button variant="ghost" onClick={() => navigateTo('/admin')}>Admin</Button>
            )}
            {user ? (
              <Button variant="ghost" onClick={handleSignOut}>Sign Out</Button>
            ) : (
              <Button variant="ghost" onClick={() => navigateTo('/auth')}>Sign In</Button>
            )}
            <div className="relative">
              <Input
                type="search"
                placeholder="Search..."
                className="pl-8 pr-2 py-1 rounded-full w-full"
              />
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

