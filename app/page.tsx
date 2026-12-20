import Image from 'next/image'
import Link from 'next/link'
import { Header } from './components/header'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Banner Section */}
      <section className="relative h-[500px]">
        <Image
          src="https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80"
          alt="Traditional Indian attars being crafted"
          layout="fill"
          objectFit="cover"
          priority
        />
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl text-white font-bold text-center">
            Discover the Soul of India
          </h1>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Discover the soul of India through Mushk - E - Bahar's authentic attars. Handcrafted using centuries-old techniques in the perfume capital of Kannauj, our fragrances bring tradition and heritage to life.
          </p>
        </div>
      </section>

      {/* Membership Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Become a Member</CardTitle>
              <CardDescription>Enjoy exclusive benefits and immerse yourself in the world of attars</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 space-y-2">
                <li>Exclusive discounts on all products</li>
                <li>Early access to new fragrances</li>
                <li>Free shipping on all orders</li>
                <li>Personalized fragrance consultations</li>
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild>
                <Link href="/membership">Learn More</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Educational Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">The Art of Attar</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Image
                src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80"
                alt="Traditional distillation process"
                width={200}
                height={200}
                className="mx-auto rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Traditional Craftsmanship</h3>
              <p className="text-gray-600">Handcrafted using centuries-old techniques and copper stills</p>
            </div>
            <div className="text-center">
              <Image
                src="https://images.unsplash.com/photo-1616011462047-5eaaa7ec8d56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80"
                alt="Sandalwood oil"
                width={200}
                height={200}
                className="mx-auto rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Pure Ingredients</h3>
              <p className="text-gray-600">Made with the finest sandalwood oil and natural essences</p>
            </div>
            <div className="text-center">
              <Image
                src="https://images.unsplash.com/photo-1618333258404-f509733839c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80"
                alt="Mughal-era artwork"
                width={200}
                height={200}
                className="mx-auto rounded-full mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">Rich Heritage</h3>
              <p className="text-gray-600">Rooted in Mughal culture and Indian tradition</p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Attars Section */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">Our Bestsellers</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <Card key={item}>
                <CardHeader>
                  <Image
                    src="https://images.unsplash.com/photo-1616011462023-a3446ca98c04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&h=200&q=80"
                    alt={`Attar ${item}`}
                    width={200}
                    height={200}
                    className="mx-auto rounded-lg"
                  />
                  <CardTitle className="mt-4">Attar {item}</CardTitle>
                  <CardDescription>A captivating blend of floral and woody notes</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-center">$49.99</p>
                </CardContent>
                <CardFooter className="justify-center">
                  <Button>Buy Now</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-between">
            <div className="w-full md:w-1/3 mb-6 md:mb-0">
              <h3 className="text-xl font-bold mb-2">Mushk - E - Bahar</h3>
              <p className="text-gray-400">Bringing the essence of India to your doorstep</p>
            </div>
            <div className="w-full md:w-1/3 mb-6 md:mb-0">
              <h3 className="text-xl font-bold mb-2">Quick Links</h3>
              <nav className="flex flex-col space-y-2">
                <Link href="/" className="text-gray-400 hover:text-white">Home</Link>
                <Link href="/shop" className="text-gray-400 hover:text-white">Shop</Link>
                <Link href="/about" className="text-gray-400 hover:text-white">About</Link>
                <Link href="/contact" className="text-gray-400 hover:text-white">Contact</Link>
              </nav>
            </div>
            <div className="w-full md:w-1/3">
              <h3 className="text-xl font-bold mb-2">Connect With Us</h3>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.772-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Mushk - E - Bahar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

