'use client'

import { UserIcon } from '@heroicons/react/24/outline'

export default function Profile() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <UserIcon className="h-8 w-8 text-eco-green mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">Profil</h1>
        </div>
        <p className="text-gray-600">Administrer din konto og innstillinger</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Kontooversikt</h2>
          <div className="space-y-2">
            <p className="text-gray-600">Bruker: Gratis bruker</p>
            <p className="text-gray-600">Registrert: Januar 2024</p>
            <p className="text-gray-600">Produkter analysert: 12</p>
            <p className="text-gray-600">Quiz fullført: 3</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Statistikk</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-eco-green">8</div>
              <p className="text-sm text-gray-600">Trygge produkter</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-traffic-yellow">3</div>
              <p className="text-sm text-gray-600">Moderasjon</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-traffic-red">1</div>
              <p className="text-sm text-gray-600">Unngå</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-eco-light-green rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Dine miljøvennlige valg</h3>
        <p className="text-gray-700 mb-4">
          Du har tatt flere miljøvennlige valg som bidrar til et tryggere hjem og miljø.
        </p>
        <div className="flex items-center text-eco-green">
          <span className="font-medium">Fortsett det gode arbeidet! 🌱</span>
        </div>
      </div>
    </div>
  )
}


