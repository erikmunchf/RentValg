'use client'

import { useState } from 'react'
import { CameraIcon, QrCodeIcon, PhotoIcon } from '@heroicons/react/24/outline'
import { products } from '@/data/dummyData'
import Link from 'next/link'

export default function Scan() {
  const [scanResult, setScanResult] = useState<any>(null)
  const [isScanning, setIsScanning] = useState(false)

  const simulateScan = (type: 'barcode' | 'qr' | 'image') => {
    setIsScanning(true)
    
    // Simuler skanning med delay
    setTimeout(() => {
      // Simuler at vi fant et produkt
      const randomProduct = products[Math.floor(Math.random() * products.length)]
      setScanResult({
        type,
        product: randomProduct,
        confidence: Math.floor(Math.random() * 30) + 70 // 70-100% confidence
      })
      setIsScanning(false)
    }, 2000)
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
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Skann produkt</h1>
        <p className="text-gray-600">Bruk kameraet til å skanne strekkode, QR-kode eller ta bilde av produktet</p>
      </div>

      {!scanResult ? (
        <div className="space-y-8">
          {/* Scan Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <button
              onClick={() => simulateScan('barcode')}
              disabled={isScanning}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-eco-light-green hover:border-eco-green disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <CameraIcon className="h-16 w-16 text-eco-green mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Skann strekkode</h3>
              <p className="text-gray-600">Hold kameraet over strekkoden</p>
            </button>
            
            <button
              onClick={() => simulateScan('qr')}
              disabled={isScanning}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-eco-light-blue hover:border-eco-blue disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <QrCodeIcon className="h-16 w-16 text-eco-blue mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Skann QR-kode</h3>
              <p className="text-gray-600">Hold kameraet over QR-koden</p>
            </button>
            
            <button
              onClick={() => simulateScan('image')}
              disabled={isScanning}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-eco-light-green hover:border-eco-green disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <PhotoIcon className="h-16 w-16 text-eco-green mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Ta bilde</h3>
              <p className="text-gray-600">Ta et bilde av produktet</p>
            </button>
          </div>

          {/* Scanning Animation */}
          {isScanning && (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-eco-green mb-4"></div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Skanner produkt...</h3>
              <p className="text-gray-600">Hold kameraet støtt over produktet</p>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-eco-light-green rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Slik skanner du:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>• Hold kameraet støtt over produktet</li>
              <li>• Sørg for god belysning</li>
              <li>• Hold en avstand på 10-20 cm</li>
              <li>• Vent til skanningen er fullført</li>
            </ul>
          </div>
        </div>
      ) : (
        /* Scan Results */
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Skanning fullført!</h2>
              <button
                onClick={() => setScanResult(null)}
                className="text-eco-green hover:text-eco-blue font-medium"
              >
                Skann på nytt
              </button>
            </div>
            
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                Skanntype: {scanResult.type === 'barcode' ? 'Strekkode' : scanResult.type === 'qr' ? 'QR-kode' : 'Bilde'}
              </p>
              <p className="text-sm text-gray-600">
                Sikkerhet: {scanResult.confidence}%
              </p>
            </div>
          </div>

          {/* Product Analysis */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-900">{scanResult.product.name}</h3>
                {scanResult.product.brand && (
                  <p className="text-gray-600">Merke: {scanResult.product.brand}</p>
                )}
              </div>
              <div className={`px-4 py-2 rounded-full text-white font-medium ${getRatingColor(scanResult.product.rating)}`}>
                {getRatingText(scanResult.product.rating)}
              </div>
            </div>

            <p className="text-gray-700 mb-6">{scanResult.product.description}</p>

            {/* Environmental Impact */}
            <div className="space-y-4 mb-6">
              <h4 className="text-lg font-semibold text-gray-900">Miljøpåvirkning</h4>
              
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Mikroplast:</span>
                  <span className="font-medium">{scanResult.product.environmentalImpact.microplastics}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-red-500 h-3 rounded-full" 
                    style={{ width: `${scanResult.product.environmentalImpact.microplastics}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Kjemikalier:</span>
                  <span className="font-medium">{scanResult.product.environmentalImpact.chemicals}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-yellow-500 h-3 rounded-full" 
                    style={{ width: `${scanResult.product.environmentalImpact.chemicals}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Bærekraft:</span>
                  <span className="font-medium">{scanResult.product.environmentalImpact.sustainability}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-green-500 h-3 rounded-full" 
                    style={{ width: `${scanResult.product.environmentalImpact.sustainability}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={`/product/${scanResult.product.id}`}
                className="flex-1 bg-eco-green text-white px-6 py-3 rounded-lg text-center font-medium hover:bg-green-600 transition-colors"
              >
                Se full analyse
              </Link>
              {scanResult.product.alternatives && scanResult.product.alternatives.length > 0 && (
                <Link
                  href={`/alternatives?product=${scanResult.product.id}`}
                  className="flex-1 bg-eco-blue text-white px-6 py-3 rounded-lg text-center font-medium hover:bg-blue-600 transition-colors"
                >
                  Se alternativer
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


