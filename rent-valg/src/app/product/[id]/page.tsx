'use client'

import { useParams } from 'next/navigation'
import { products } from '@/data/dummyData'
import Link from 'next/link'
import { 
  ArrowLeftIcon, 
  LightBulbIcon, 
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'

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

  const getRatingIcon = (rating: string) => {
    switch (rating) {
      case 'green': return <CheckCircleIcon className="h-6 w-6 text-traffic-green" />
      case 'yellow': return <ExclamationTriangleIcon className="h-6 w-6 text-traffic-yellow" />
      case 'red': return <XCircleIcon className="h-6 w-6 text-traffic-red" />
      default: return null
    }
  }

  const getRecommendation = (rating: string) => {
    switch (rating) {
      case 'green':
        return {
          title: 'Trygt valg!',
          description: 'Dette produktet har lav miljøpåvirkning og er trygt å bruke.',
          color: 'text-traffic-green'
        }
      case 'yellow':
        return {
          title: 'Bruk med moderasjon',
          description: 'Dette produktet har moderat miljøpåvirkning. Vurder alternativer.',
          color: 'text-traffic-yellow'
        }
      case 'red':
        return {
          title: 'Anbefales ikke',
          description: 'Dette produktet har høy miljøpåvirkning. Se etter alternativer.',
          color: 'text-traffic-red'
        }
      default:
        return {
          title: 'Ukjent',
          description: 'Ikke nok data til å vurdere produktet.',
          color: 'text-gray-500'
        }
    }
  }

  const recommendation = getRecommendation(product.rating)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <Link href="/search" className="inline-flex items-center text-eco-green hover:text-eco-blue mb-4">
          <ArrowLeftIcon className="h-4 w-4 mr-2" />
          Tilbake til søk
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

      {/* RentValgAI Analysis */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center mb-6">
          <div className="bg-eco-green text-white p-2 rounded-lg mr-4">
            <span className="text-lg font-bold">AI</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900">RentValgAI Analyse</h2>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <div className="flex items-center mb-4">
            {getRatingIcon(product.rating)}
            <h3 className={`text-xl font-semibold ml-3 ${recommendation.color}`}>
              {recommendation.title}
            </h3>
          </div>
          <p className="text-gray-700 mb-4">{recommendation.description}</p>
          <p className="text-gray-600">{product.description}</p>
        </div>

        {/* Environmental Impact Details */}
        <div className="space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Detaljert miljøpåvirkning</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-red-50 rounded-lg p-4">
              <h4 className="font-semibold text-red-800 mb-2">Mikroplast</h4>
              <div className="text-2xl font-bold text-red-600 mb-2">
                {product.environmentalImpact.microplastics}%
              </div>
              <div className="w-full bg-red-200 rounded-full h-2">
                <div 
                  className="bg-red-500 h-2 rounded-full" 
                  style={{ width: `${product.environmentalImpact.microplastics}%` }}
                ></div>
              </div>
              <p className="text-sm text-red-700 mt-2">
                {product.environmentalImpact.microplastics > 70 ? 'Høy risiko for mikroplast' : 
                 product.environmentalImpact.microplastics > 30 ? 'Moderat risiko' : 'Lav risiko'}
              </p>
            </div>

            <div className="bg-yellow-50 rounded-lg p-4">
              <h4 className="font-semibold text-yellow-800 mb-2">Kjemikalier</h4>
              <div className="text-2xl font-bold text-yellow-600 mb-2">
                {product.environmentalImpact.chemicals}%
              </div>
              <div className="w-full bg-yellow-200 rounded-full h-2">
                <div 
                  className="bg-yellow-500 h-2 rounded-full" 
                  style={{ width: `${product.environmentalImpact.chemicals}%` }}
                ></div>
              </div>
              <p className="text-sm text-yellow-700 mt-2">
                {product.environmentalImpact.chemicals > 70 ? 'Høy kjemikaliebelastning' : 
                 product.environmentalImpact.chemicals > 30 ? 'Moderat belastning' : 'Lav belastning'}
              </p>
            </div>

            <div className="bg-green-50 rounded-lg p-4">
              <h4 className="font-semibold text-green-800 mb-2">Bærekraft</h4>
              <div className="text-2xl font-bold text-green-600 mb-2">
                {product.environmentalImpact.sustainability}%
              </div>
              <div className="w-full bg-green-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${product.environmentalImpact.sustainability}%` }}
                ></div>
              </div>
              <p className="text-sm text-green-700 mt-2">
                {product.environmentalImpact.sustainability > 70 ? 'Høy bærekraft' : 
                 product.environmentalImpact.sustainability > 30 ? 'Moderat bærekraft' : 'Lav bærekraft'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Alternatives */}
      {product.alternatives && product.alternatives.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center mb-6">
            <LightBulbIcon className="h-6 w-6 text-eco-green mr-3" />
            <h2 className="text-2xl font-bold text-gray-900">Bedre alternativer</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.alternatives.map((alternative, index) => (
              <div key={index} className="bg-eco-light-green rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{alternative}</h3>
                <p className="text-sm text-gray-600">
                  Et mer miljøvennlig alternativ med lavere miljøpåvirkning
                </p>
              </div>
            ))}
          </div>
          
          <div className="mt-6">
            <Link
              href={`/alternatives?product=${product.id}`}
              className="inline-flex items-center bg-eco-green text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors"
            >
              <LightBulbIcon className="h-5 w-5 mr-2" />
              Se alle alternativer
            </Link>
          </div>
        </div>
      )}

      {/* Tips */}
      <div className="bg-eco-light-blue rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tips for trygg bruk</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• Les alltid produktetiketten før bruk</li>
          <li>• Følg bruksanvisningen nøye</li>
          <li>• Vurder miljøvennlige alternativer</li>
          <li>• Kjøp produkter med miljøsertifisering når mulig</li>
        </ul>
      </div>
    </div>
  )
}


