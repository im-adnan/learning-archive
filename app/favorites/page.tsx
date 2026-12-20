'use client'

import { useState } from 'react'
import { Header } from '../components/header'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Image from 'next/image'

const initialFavorites = [
  { id: 1, name: "Rose Attar", price: 49.99, description: "A delicate floral fragrance" },
  { id: 2, name: "Sandalwood Attar", price: 59.99, description: "A rich woody aroma" },
  { id: 3, name: "Musk Attar", price: 54.99, description: "An intense musky scent" },
]

export default function Favorites() {
  const [favorites, setFavorites] = useState(initialFavorites)

  const removeFromFavorites = (id: number) => {
    setFavorites(favorites.filter(item => item.id !== id))
  }

  const moveToCart = (id: number) => {
    // In a real application, this would add the item to the cart
    // and then remove it from favorites
    removeFromFavorites(id)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Your Favorites</h1>
        {favorites.length === 0 ? (
          <p className="text-center text-gray-600">You haven't added any favorites yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favorites.map(item => (
              <Card key={item.id}>
                <CardHeader>
                  <Image
                    src="https://images.unsplash.com/photo-1616011462023-a3446ca98c04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80"
                    alt={item.name}
                    width={200}
                    height={200}
                    className="mx-auto rounded-lg"
                  />
                  <CardTitle>{item.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.description}</p>
                  <p className="text-xl font-bold mt-2">${item.price.toFixed(2)}</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button variant="outline" onClick={() => removeFromFavorites(item.id)}>Remove</Button>
                  <Button onClick={() => moveToCart(item.id)}>Move to Cart</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

