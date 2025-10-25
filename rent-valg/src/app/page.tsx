'use client'

import { useState } from 'react'
import Link from 'next/link'
import { 
  MagnifyingGlassIcon, 
  CameraIcon, 
  LightBulbIcon, 
  QuestionMarkCircleIcon,
  BookOpenIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import { products, funFacts } from '@/data/dummyData'

export default function Home() {
  const [currentFactIndex, setCurrentFactIndex] = useState(0)

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'green': return 'bg-traffic-green'
      case 'yellow': return 'bg-traffic-yellow'
      case 'red': return 'bg-traffic-red'
      default: return 'bg-gray-400'
    }
  }

  const getRatingText = (rating: string) => {
    switch (rating) {
      case 'green': return 'Trygt'
      case 'yellow': return 'Moderasjon'
      case 'red': return 'Unngå'
      default: return 'Ukjent'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Velkommen til Rent Valg 🌱
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Ta tryggere og mer miljøvennlige valg i hverdagen
        </p>
        
        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Link 
            href="/search"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-eco-light-green hover:border-eco-green"
          >
            <MagnifyingGlassIcon className="h-12 w-12 text-eco-green mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Søk produkter</h3>
            <p className="text-gray-600">Finn ut om produktet ditt er trygt</p>
          </Link>
          
          <Link 
            href="/scan"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-eco-light-blue hover:border-eco-blue"
          >
            <CameraIcon className="h-12 w-12 text-eco-blue mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Skann produkt</h3>
            <p className="text-gray-600">Skanne strekkode eller QR-kode</p>
          </Link>
          
          <Link 
            href="/alternatives"
            className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-eco-light-green hover:border-eco-green"
          >
            <LightBulbIcon className="h-12 w-12 text-eco-green mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Bedre alternativer</h3>
            <p className="text-gray-600">Finn miljøvennlige alternativer</p>
          </Link>
        </div>
      </div>

      {/* Fun Fact of the Day */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center mb-4">
          <SparklesIcon className="h-6 w-6 text-eco-green mr-2" />
          <h2 className="text-2xl font-bold text-gray-900">Dagens fakta</h2>
        </div>
        <div className="bg-eco-light-green p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {funFacts[currentFactIndex].title}
          </h3>
          <p className="text-gray-700">
            {funFacts[currentFactIndex].content}
          </p>
        </div>
        <button 
          onClick={() => setCurrentFactIndex((prev) => (prev + 1) % funFacts.length)}
          className="mt-4 text-eco-green hover:text-eco-blue font-medium"
        >
          Se neste fakta →
        </button>
      </div>

      {/* Recent Products */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Populære produkter</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 6).map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                <div className={`px-3 py-1 rounded-full text-white text-sm font-medium ${getRatingColor(product.rating)}`}>
                  {getRatingText(product.rating)}
                </div>
              </div>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{product.category}</span>
                <Link 
                  href={`/product/${product.id}`}
                  className="text-eco-green hover:text-eco-blue font-medium"
                >
                  Se analyse →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link 
          href="/quiz"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-eco-green"
        >
          <div className="flex items-center mb-4">
            <QuestionMarkCircleIcon className="h-8 w-8 text-eco-green mr-3" />
            <h3 className="text-xl font-semibold">Test din kunnskap</h3>
          </div>
          <p className="text-gray-600">Ta quiz om miljøgifter og mikroplast</p>
        </Link>
        
        <Link 
          href="/learn"
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-eco-blue"
        >
          <div className="flex items-center mb-4">
            <BookOpenIcon className="h-8 w-8 text-eco-blue mr-3" />
            <h3 className="text-xl font-semibold">Lær mer</h3>
          </div>
          <p className="text-gray-600">Les artikler og få tips for et tryggere hjem</p>
        </Link>
      </div>
    </div>
  )
}


