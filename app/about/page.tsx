import { Header } from '../components/header'
import Image from 'next/image'

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">About Mushk - E - Bahar</h1>
        
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Our Story</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-gray-600 mb-4">
                Mushk - E - Bahar was born out of a passion for preserving the rich heritage of attar-making in India. Our journey began in the perfume capital of Kannauj, where centuries-old techniques of crafting exquisite fragrances continue to thrive.
              </p>
              <p className="text-gray-600">
                Inspired by the artistry and dedication of local perfumers, we set out to bring these authentic attars to a global audience. Our mission is to share the soul of India through carefully curated fragrances that tell stories of tradition, culture, and nature.
              </p>
            </div>
            <Image
              src="https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80"
              alt="Attar making process"
              width={400}
              height={300}
              className="rounded-lg shadow-md"
            />
          </div>
        </section>
        
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">What Makes Attars Special</h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <Image
              src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80"
              alt="Traditional attar distillation"
              width={400}
              height={300}
              className="rounded-lg shadow-md"
            />
            <div>
              <p className="text-gray-600 mb-4">
                Attars are not just perfumes; they are liquid poetry. These natural fragrances are crafted using traditional methods that have remained unchanged for centuries. The process involves steam distillation of aromatic botanicals in sandalwood oil, resulting in pure, long-lasting scents.
              </p>
              <p className="text-gray-600">
                According to National Geographic, Kannauj's perfume-making tradition dates back to the Mughal era. The city's unique geological and climatic conditions make it ideal for cultivating aromatic plants used in attar production.
              </p>
            </div>
          </div>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold mb-4">Our Values and Mission</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>Preserve and promote the ancient art of attar-making</li>
            <li>Offer authentic, high-quality fragrances crafted using traditional methods</li>
            <li>Support local artisans and communities in Kannauj</li>
            <li>Educate our customers about the rich history and cultural significance of attars</li>
            <li>Provide a sustainable alternative to synthetic perfumes</li>
          </ul>
        </section>
      </main>
    </div>
  )
}

