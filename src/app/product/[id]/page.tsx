'use client'

import { useParams } from 'next/navigation'
import { products } from '@/data/dummyData'
import Link from 'next/link'

export default function ProductAnalysis() {
  const params = useParams()
  const product = products.find(p => p.id === params.id)

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Produkt ikke funnet</h1>
          <Link href="/search" className="text-eco-green hover:text-eco-blue">
            ← Tilbake til søk
          </Link>
        </div>
      </div>
    )
  }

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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link href="/search" className="inline-flex items-center text-eco-green hover:text-eco-blue mb-4">
          ← Tilbake til søk
        </Link>
        
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
            {product.brand && (
              <p className="text-gray-600">Merke: {product.brand}</p>
            )}
            <p className="text-gray-500">{product.category}</p>
          </div>
          <div className={`px-4 py-2 rounded-full text-white font-medium ${getRatingColor(product.rating)}`}>
            {getRatingText(product.rating)}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">RentValgAI Analyse</h2>
        <p className="text-gray-700 mb-6">{product.description}</p>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Mikroplast:</span>
              <span className="font-medium">{product.environmentalImpact.microplastics}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-red-500 h-3 rounded-full" 
                style={{ width: `${product.environmentalImpact.microplastics}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Kjemikalier:</span>
              <span className="font-medium">{product.environmentalImpact.chemicals}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-yellow-500 h-3 rounded-full" 
                style={{ width: `${product.environmentalImpact.chemicals}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Bærekraft:</span>
              <span className="font-medium">{product.environmentalImpact.sustainability}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-green-500 h-3 rounded-full" 
                style={{ width: `${product.environmentalImpact.sustainability}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {product.alternatives && product.alternatives.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Bedre alternativer</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.alternatives.map((alternative, index) => (
              <div key={index} className="bg-eco-light-green rounded-lg p-4">
                <h4 className="font-semibold text-gray-900">{alternative}</h4>
                <p className="text-sm text-gray-600">Et mer miljøvennlig alternativ</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}


