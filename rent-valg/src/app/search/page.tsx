'use client'

import { useState, useMemo } from 'react'
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { products, Product } from '@/data/dummyData'
import Link from 'next/link'

export default function Search() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))]

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
      
      return matchesSearch && matchesCategory
    })
  }, [searchTerm, selectedCategory])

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
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Søk produkter</h1>
        <p className="text-gray-600">Finn ut om produktet ditt er trygt for miljøet og helsen</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Søk etter produktnavn, merke eller beskrivelse..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="md:w-48">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent"
            >
              <option value="all">Alle kategorier</option>
              {categories.slice(1).map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Search Results */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          {filteredProducts.length} produkt{filteredProducts.length !== 1 ? 'er' : ''} funnet
        </h2>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <MagnifyingGlassIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Ingen produkter funnet</h3>
          <p className="text-gray-600">Prøv å endre søkeordene eller kategorien</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                <div className={`px-3 py-1 rounded-full text-white text-sm font-medium ${getRatingColor(product.rating)}`}>
                  {getRatingText(product.rating)}
                </div>
              </div>
              
              {product.brand && (
                <p className="text-sm text-gray-500 mb-2">Merke: {product.brand}</p>
              )}
              
              <p className="text-gray-600 mb-4">{product.description}</p>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Mikroplast:</span>
                  <span className="font-medium">{product.environmentalImpact.microplastics}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-red-500 h-2 rounded-full" 
                    style={{ width: `${product.environmentalImpact.microplastics}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Kjemikalier:</span>
                  <span className="font-medium">{product.environmentalImpact.chemicals}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-yellow-500 h-2 rounded-full" 
                    style={{ width: `${product.environmentalImpact.chemicals}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{product.category}</span>
                <Link 
                  href={`/product/${product.id}`}
                  className="text-eco-green hover:text-eco-blue font-medium"
                >
                  Se full analyse →
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Popular Searches */}
      <div className="mt-12 bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Populære søk</h3>
        <div className="flex flex-wrap gap-2">
          {['stekepanne', 'sjampo', 'plastflaske', 'matboks', 'klut', 'te'].map((term) => (
            <button
              key={term}
              onClick={() => setSearchTerm(term)}
              className="px-3 py-1 bg-eco-light-green text-eco-green rounded-full text-sm hover:bg-eco-green hover:text-white transition-colors"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}


