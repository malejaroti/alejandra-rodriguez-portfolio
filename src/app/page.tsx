'use client'

import Hero from '@/components/Hero'
import Technology from '@/components/Technology'
import Management from '@/components/Management'
import Impact from '@/components/Impact'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Technology />
      <Management />
      <Impact />
      <Footer />
    </main>
  )
}
