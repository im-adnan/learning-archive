'use client'

import { useState, useEffect } from 'react'
import { Header } from '../components/header'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from 'next/image'
import { db } from '../firebase/config'
import { collection, getDocs } from 'firebase/firestore'

interface ProductPrices {
  '5ml': number;
  '10ml': number;
  '20ml': number;
}

interface Product {
  id: string;
  name: string;
  prices: ProductPrices;
  description: string;
  type: string;
  inventory: number;
  imageUrl: string;
}

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([])
  const [priceRange, setPriceRange] = useState([0, 100])
  const [selectedType, setSelectedType] = useState("all")
  const [selectedSize, setSelectedSize] = useState<keyof ProductPrices>("5ml")
  const [sortOrder, setSortOrder] = useState("default")

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    const productsCollection = collection(db, 'products')
    const productsSnapshot = await getDocs(productsCollection)
    const productsList = productsSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as Product[]
    setProducts(productsList)
  }

  const filteredProducts = products.filter(product => 
    product.prices[selectedSize] >= priceRange[0] && product.prices[selectedSize] <= priceRange[1] &&
    (selectedType === "all" || product.type === selectedType)
  ).sort((a, b) => {
    if (sortOrder === "price_asc") return a.prices[selectedSize] - b.prices[selectedSize]
    if (sortOrder === "price_desc") return b.prices[selectedSize] - a.prices[selectedSize]
    return 0
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Shop Our Attars</h1>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-1 space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Price Range</h2>
              <Slider
                defaultValue={[0, 100]}
                max={100}
                step={1}
                onValueChange={setPriceRange}
              />
              <div className="flex justify-between mt-2 text-gray-700">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Fragrance Type</h2>
              <Select onValueChange={setSelectedType}>
                <SelectTrigger className="text-gray-700">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="floral">Floral</SelectItem>
                  <SelectItem value="woody">Woody</SelectItem>
                  <SelectItem value="musky">Musky</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Size</h2>
              <Select onValueChange={(value) => setSelectedSize(value as keyof ProductPrices)}>
                <SelectTrigger className="text-gray-700">
                  <SelectValue placeholder="Select size" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5ml">5ml</SelectItem>
                  <SelectItem value="10ml">10ml</SelectItem>
                  <SelectItem value="20ml">20ml</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-2 text-gray-800">Sort By</h2>
              <Select onValueChange={setSortOrder}>
                <SelectTrigger className="text-gray-700">
                  <SelectValue placeholder="Sort order" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="price_asc">Price: Low to High</SelectItem>
                  <SelectItem value="price_desc">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="md:col-span-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id}>
                <CardHeader>
                  <div className="relative w-full h-48 mb-4">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-lg"
                    />
                  </div>
                  <CardTitle className="text-gray-800">{product.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{product.description}</p>
                  <p className="text-xl font-bold mt-2 text-gray-800">${product.prices[selectedSize].toFixed(2)}</p>
                  <p className="text-sm text-gray-600">In stock: {product.inventory}</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Select defaultValue={selectedSize} onValueChange={(value) => setSelectedSize(value as keyof ProductPrices)}>
                    <SelectTrigger className="w-[100px] text-gray-700">
                      <SelectValue placeholder="Size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="5ml">5ml</SelectItem>
                      <SelectItem value="10ml">10ml</SelectItem>
                      <SelectItem value="20ml">20ml</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button>Add to Cart</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

