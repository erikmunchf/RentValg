'use client'

import { useState } from 'react'
import { CameraIcon } from '@heroicons/react/24/outline'

export default function Scan() {
  const [isScanning, setIsScanning] = useState(false)

  const simulateScan = () => {
    setIsScanning(true)
    setTimeout(() => {
      setIsScanning(false)
      alert('Simulert skanning fullført! I en ekte app ville dette identifisert et produkt.')
    }, 2000)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Skann produkt</h1>
        <p className="text-gray-600">Bruk kameraet til å skanne strekkode, QR-kode eller ta bilde av produktet</p>
      </div>

      <div className="text-center">
        <div className="bg-white rounded-lg shadow-md p-8">
          <CameraIcon className="h-24 w-24 text-eco-green mx-auto mb-6" />
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Simulert skanning</h2>
          <p className="text-gray-600 mb-6">
            I en ekte app ville du kunne skanne strekkoder, QR-koder eller ta bilder av produkter for å få miljøanalyse.
          </p>
          
          {isScanning ? (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-eco-green mb-4"></div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Skanner produkt...</h3>
              <p className="text-gray-600">Hold kameraet støtt over produktet</p>
            </div>
          ) : (
            <button
              onClick={simulateScan}
              className="bg-eco-green text-white px-8 py-4 rounded-lg font-medium hover:bg-green-600 transition-colors"
            >
              Start simulert skanning
            </button>
          )}
        </div>
      </div>
    </div>
  )
}


