'use client'

import { LightBulbIcon } from '@heroicons/react/24/outline'

export default function Alternatives() {
  const alternatives = [
    {
      name: 'Stålstekepanne',
      description: 'En stålstekepanne er et trygt og miljøvennlig alternativ til teflon.',
      benefits: ['Ingen PFAS-kjemikalier', 'Lang levetid', 'Enkel å rengjøre'],
      category: 'Kjøkken'
    },
    {
      name: 'Glassflaske',
      description: 'Glassflasker er trygge og kan gjenbrukes mange ganger.',
      benefits: ['Ingen mikroplast', 'Gjenbrukbar', '100% resirkulerbar'],
      category: 'Drikke'
    },
    {
      name: 'Fast sjampo',
      description: 'Fast sjampo er et miljøvennlig alternativ til flytende sjampo.',
      benefits: ['Ingen plastemballasje', 'Ingen mikroplast', 'Naturlige ingredienser'],
      category: 'Hygiene'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <LightBulbIcon className="h-8 w-8 text-eco-green mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">Bedre alternativer</h1>
        </div>
        <p className="text-gray-600">
          Oppdag miljøvennlige alternativer som er tryggere for deg og miljøet
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {alternatives.map((alternative, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{alternative.name}</h3>
            <p className="text-gray-600 mb-4">{alternative.description}</p>
            
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Fordeler:</h4>
              <ul className="space-y-1">
                {alternative.benefits.map((benefit, idx) => (
                  <li key={idx} className="text-sm text-gray-600">• {benefit}</li>
                ))}
              </ul>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">{alternative.category}</span>
              <span className="text-eco-green font-medium">Anbefalt</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


