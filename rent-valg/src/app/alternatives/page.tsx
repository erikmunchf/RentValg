'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { LightBulbIcon, CheckCircleIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import { products } from '@/data/dummyData'
import Link from 'next/link'

interface Alternative {
  name: string
  description: string
  benefits: string[]
  category: string
  rating: 'green' | 'yellow' | 'red'
  environmentalImpact: {
    microplastics: number
    chemicals: number
    sustainability: number
  }
}

const alternatives: Alternative[] = [
  {
    name: 'Stålstekepanne',
    description: 'En stålstekepanne er et trygt og miljøvennlig alternativ til teflon.',
    benefits: ['Ingen PFAS-kjemikalier', 'Lang levetid', 'Enkel å rengjøre', 'Ingen mikroplast'],
    category: 'Kjøkken',
    rating: 'green',
    environmentalImpact: {
      microplastics: 0,
      chemicals: 5,
      sustainability: 95
    }
  },
  {
    name: 'Glassflaske',
    description: 'Glassflasker er trygge og kan gjenbrukes mange ganger.',
    benefits: ['Ingen mikroplast', 'Gjenbrukbar', 'Ingen kjemikalier', '100% resirkulerbar'],
    category: 'Drikke',
    rating: 'green',
    environmentalImpact: {
      microplastics: 0,
      chemicals: 0,
      sustainability: 100
    }
  },
  {
    name: 'Fast sjampo',
    description: 'Fast sjampo er et miljøvennlig alternativ til flytende sjampo.',
    benefits: ['Ingen plastemballasje', 'Ingen mikroplast', 'Naturlige ingredienser', 'Lang levetid'],
    category: 'Hygiene',
    rating: 'green',
    environmentalImpact: {
      microplastics: 0,
      chemicals: 10,
      sustainability: 90
    }
  },
  {
    name: 'Bomullsklut',
    description: 'Bomullskluter er et naturlig alternativ til mikrofiberkluter.',
    benefits: ['Ingen mikroplast', 'Naturlig materiale', 'Gjenbrukbar', 'Biologisk nedbrytbar'],
    category: 'Rengjøring',
    rating: 'green',
    environmentalImpact: {
      microplastics: 0,
      chemicals: 5,
      sustainability: 85
    }
  },
  {
    name: 'Løs te',
    description: 'Løs te er et miljøvennlig alternativ til teposer.',
    benefits: ['Ingen plast i teposer', 'Bedre smak', 'Mindre avfall', 'Økologisk alternativer'],
    category: 'Drikke',
    rating: 'green',
    environmentalImpact: {
      microplastics: 0,
      chemicals: 5,
      sustainability: 95
    }
  }
]

export default function Alternatives() {
  const searchParams = useSearchParams()
  const productId = searchParams.get('product')
  const [selectedCategory, setSelectedCategory] = useState('all')
  
  const product = productId ? products.find(p => p.id === productId) : null
  const categories = ['all', ...Array.from(new Set(alternatives.map(a => a.category)))]

  const filteredAlternatives = alternatives.filter(alt => 
    selectedCategory === 'all' || alt.category === selectedCategory
  )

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
      case 'green': return 'Anbefalt'
      case 'yellow': return 'Moderat'
      case 'red': return 'Ikke anbefalt'
      default: return 'Ukjent'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        {productId && (
          <Link href={`/product/${productId}`} className="inline-flex items-center text-eco-green hover:text-eco-blue mb-4">
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Tilbake til produktanalyse
          </Link>
        )}
        
        <div className="flex items-center mb-4">
          <LightBulbIcon className="h-8 w-8 text-eco-green mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">Bedre alternativer</h1>
        </div>
        
        {product && (
          <div className="bg-eco-light-green rounded-lg p-4 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">
              Alternativer for: {product.name}
            </h2>
            <p className="text-gray-700">
              Her finner du miljøvennlige alternativer til {product.name.toLowerCase()}.
            </p>
          </div>
        )}
        
        <p className="text-gray-600">
          Oppdag miljøvennlige alternativer som er tryggere for deg og miljøet
        </p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filtrer alternativer</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-eco-green text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-eco-light-green hover:text-white'
              }`}
            >
              {category === 'all' ? 'Alle kategorier' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Alternatives Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlternatives.map((alternative, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{alternative.name}</h3>
              <div className={`px-3 py-1 rounded-full text-white text-sm font-medium ${getRatingColor(alternative.rating)}`}>
                {getRatingText(alternative.rating)}
              </div>
            </div>
            
            <p className="text-gray-600 mb-4">{alternative.description}</p>
            
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Fordeler:</h4>
              <ul className="space-y-1">
                {alternative.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <CheckCircleIcon className="h-4 w-4 text-eco-green mr-2 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Mikroplast:</span>
                <span className="font-medium">{alternative.environmentalImpact.microplastics}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${100 - alternative.environmentalImpact.microplastics}%` }}
                ></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Kjemikalier:</span>
                <span className="font-medium">{alternative.environmentalImpact.chemicals}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${100 - alternative.environmentalImpact.chemicals}%` }}
                ></div>
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Bærekraft:</span>
                <span className="font-medium">{alternative.environmentalImpact.sustainability}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${alternative.environmentalImpact.sustainability}%` }}
                ></div>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{alternative.category}</span>
              <button className="text-eco-green hover:text-eco-blue font-medium">
                Lær mer →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Tips Section */}
      <div className="mt-12 bg-eco-light-blue rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Tips for å velge alternativer</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Hva skal du se etter:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Naturlige materialer</li>
              <li>• Økologisk sertifisering</li>
              <li>• Gjenbrukbare produkter</li>
              <li>• Lokalt produsert</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Hva skal du unngå:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Plast og mikroplast</li>
              <li>• PFAS-kjemikalier</li>
              <li>• Engangsprodukter</li>
              <li>• Skadelige kjemikalier</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}


