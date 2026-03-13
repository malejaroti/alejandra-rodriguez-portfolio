import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import ChatBot from '@/components/ChatBot'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Alejandra Rodriguez | Engineer • Builder • Changemaker',
  description: 'Full-stack web developer and social impact leader. Experienced in embedded systems, cloud architecture, and tech education for underprivileged communities.',
  keywords: ['Engineer', 'Developer', 'Web Development', 'Social Impact', 'Tech Education', 'Colombia'],
  authors: [{ name: 'Alejandra Rodriguez' }],
  openGraph: {
    title: 'Alejandra Rodriguez | Engineer • Builder • Changemaker',
    description: 'Full-stack web developer and social impact leader based in Germany.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='75' font-size='75' fill='%23a855f7'>AR</text></svg>" />
      </head>
      <body className={inter.className}>
        <Navbar />
        {children}
        <ChatBot />
      </body>
    </html>
  )
}
