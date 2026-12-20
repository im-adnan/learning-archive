'use client'

import { useState, useEffect } from 'react'
import { Header } from '../components/header'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { db } from '../firebase/config'
import { collection, addDoc, getDocs, doc, deleteDoc, updateDoc } from 'firebase/firestore'
import Image from 'next/image'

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

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [newProduct, setNewProduct] = useState<Omit<Product, 'id'>>({ 
    name: '', 
    prices: { '5ml': 0, '10ml': 0, '20ml': 0 }, 
    description: '', 
    type: '', 
    inventory: 0,
    imageUrl: ''
  })
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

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

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await addDoc(collection(db, 'products'), newProduct)
      setNewProduct({ 
        name: '', 
        prices: { '5ml': 0, '10ml': 0, '20ml': 0 }, 
        description: '', 
        type: '', 
        inventory: 0, 
        imageUrl: '' 
      })
      fetchProducts()
    } catch (error) {
      console.error("Error adding product: ", error)
    }
  }

  const handleEditProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingProduct) return

    try {
      const productRef = doc(db, 'products', editingProduct.id)
      await updateDoc(productRef, editingProduct)
      setEditingProduct(null)
      fetchProducts()
    } catch (error) {
      console.error("Error updating product: ", error)
    }
  }

  const handleDeleteProduct = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'products', id))
      fetchProducts()
    } catch (error) {
      console.error("Error deleting product: ", error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Add New Product</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <Input
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                required
              />
              <div className="grid grid-cols-3 gap-4">
                <Input
                  type="number"
                  placeholder="5ml Price"
                  value={newProduct.prices['5ml']}
                  onChange={(e) => setNewProduct({...newProduct, prices: {...newProduct.prices, '5ml': parseFloat(e.target.value)}})}
                  required
                />
                <Input
                  type="number"
                  placeholder="10ml Price"
                  value={newProduct.prices['10ml']}
                  onChange={(e) => setNewProduct({...newProduct, prices: {...newProduct.prices, '10ml': parseFloat(e.target.value)}})}
                  required
                />
                <Input
                  type="number"
                  placeholder="20ml Price"
                  value={newProduct.prices['20ml']}
                  onChange={(e) => setNewProduct({...newProduct, prices: {...newProduct.prices, '20ml': parseFloat(e.target.value)}})}
                  required
                />
              </div>
              <Textarea
                placeholder="Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                required
              />
              <Select onValueChange={(value) => setNewProduct({...newProduct, type: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="floral">Floral</SelectItem>
                  <SelectItem value="woody">Woody</SelectItem>
                  <SelectItem value="musky">Musky</SelectItem>
                </SelectContent>
              </Select>
              <Input
                type="number"
                placeholder="Inventory"
                value={newProduct.inventory}
                onChange={(e) => setNewProduct({...newProduct, inventory: parseInt(e.target.value)})}
                required
              />
              <Input
                type="url"
                placeholder="Image URL"
                value={newProduct.imageUrl}
                onChange={(e) => setNewProduct({...newProduct, imageUrl: e.target.value})}
                required
              />
              <Button type="submit">Add Product</Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Manage Products</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Image</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Prices (5ml/10ml/20ml)</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Inventory</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      {product.imageUrl && (
                        <Image src={product.imageUrl} alt={product.name} width={50} height={50} />
                      )}
                    </TableCell>
                    <TableCell>{product.name}</TableCell>
                    <TableCell>${product.prices['5ml']} / ${product.prices['10ml']} / ${product.prices['20ml']}</TableCell>
                    <TableCell>{product.type}</TableCell>
                    <TableCell>{product.inventory}</TableCell>
                    <TableCell>
                      <Button variant="outline" className="mr-2" onClick={() => setEditingProduct(product)}>Edit</Button>
                      <Button variant="destructive" onClick={() => handleDeleteProduct(product.id)}>Delete</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {editingProduct && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Edit Product</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleEditProduct} className="space-y-4">
                <Input
                  placeholder="Product Name"
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                  required
                />
                <div className="grid grid-cols-3 gap-4">
                  <Input
                    type="number"
                    placeholder="5ml Price"
                    value={editingProduct.prices['5ml']}
                    onChange={(e) => setEditingProduct({...editingProduct, prices: {...editingProduct.prices, '5ml': parseFloat(e.target.value)}})}
                    required
                  />
                  <Input
                    type="number"
                    placeholder="10ml Price"
                    value={editingProduct.prices['10ml']}
                    onChange={(e) => setEditingProduct({...editingProduct, prices: {...editingProduct.prices, '10ml': parseFloat(e.target.value)}})}
                    required
                  />
                  <Input
                    type="number"
                    placeholder="20ml Price"
                    value={editingProduct.prices['20ml']}
                    onChange={(e) => setEditingProduct({...editingProduct, prices: {...editingProduct.prices, '20ml': parseFloat(e.target.value)}})}
                    required
                  />
                </div>
                <Textarea
                  placeholder="Description"
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                  required
                />
                <Select onValueChange={(value) => setEditingProduct({...editingProduct, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="floral">Floral</SelectItem>
                    <SelectItem value="woody">Woody</SelectItem>
                    <SelectItem value="musky">Musky</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  placeholder="Inventory"
                  value={editingProduct.inventory}
                  onChange={(e) => setEditingProduct({...editingProduct, inventory: parseInt(e.target.value)})}
                  required
                />
                <Input
                  type="url"
                  placeholder="Image URL"
                  value={editingProduct.imageUrl}
                  onChange={(e) => setEditingProduct({...editingProduct, imageUrl: e.target.value})}
                  required
                />
                {editingProduct.imageUrl && (
                  <Image src={editingProduct.imageUrl} alt={editingProduct.name} width={100} height={100} />
                )}
                <Button type="submit">Update Product</Button>
                <Button variant="outline" onClick={() => setEditingProduct(null)}>Cancel</Button>
              </form>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  )
}

