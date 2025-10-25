import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Rent Valg - Miljøvennlige valg i hverdagen',
  description: 'Hjelp til å ta tryggere og mer miljøvennlige valg i hverdagen',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="no">
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-eco-light-green to-eco-light-blue">
          <Navigation />
          <main className="pb-20">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
