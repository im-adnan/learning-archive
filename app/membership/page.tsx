import { Header } from '../components/header'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from 'lucide-react'

const membershipTiers = [
  {
    name: "Silver",
    price: 9.99,
    benefits: [
      "10% discount on all products",
      "Free shipping on orders over $50",
      "Early access to new launches",
    ]
  },
  {
    name: "Gold",
    price: 19.99,
    benefits: [
      "15% discount on all products",
      "Free shipping on all orders",
      "Early access to new launches",
      "Exclusive monthly attar sample",
    ]
  },
  {
    name: "Platinum",
    price: 29.99,
    benefits: [
      "20% discount on all products",
      "Free shipping on all orders",
      "Priority early access to new launches",
      "Exclusive monthly attar sample",
      "Personalized fragrance consultation",
      "Exclusive access to limited edition attars"
    ]
  }
]

export default function Membership() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Mushk - E - Bahar Membership</h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Join our exclusive membership program and immerse yourself in the world of authentic attars. Enjoy premium benefits, exclusive access, and a journey through the rich heritage of Indian fragrances.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {membershipTiers.map((tier, index) => (
            <Card key={index} className={index === 1 ? "md:scale-105" : ""}>
              <CardHeader>
                <CardTitle className="text-2xl">{tier.name}</CardTitle>
                <CardDescription>
                  <span className="text-3xl font-bold">${tier.price}</span> / month
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {tier.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center">
                      <Check className="h-5 w-5 text-green-500 mr-2" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Join Now</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}

