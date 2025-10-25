'use client'

import { useState } from 'react'
import { UserIcon, CogIcon, BellIcon, ShieldCheckIcon, HeartIcon, StarIcon } from '@heroicons/react/24/outline'

export default function Profile() {
  const [activeTab, setActiveTab] = useState('overview')
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    weekly: true
  })

  const tabs = [
    { id: 'overview', name: 'Oversikt', icon: UserIcon },
    { id: 'settings', name: 'Innstillinger', icon: CogIcon },
    { id: 'notifications', name: 'Varsler', icon: BellIcon },
    { id: 'subscription', name: 'Abonnement', icon: StarIcon }
  ]

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Profil</h1>
        <p className="text-gray-600">Administrer din konto og innstillinger</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-4 py-3 rounded-lg text-left transition-colors ${
                    activeTab === tab.id
                      ? 'bg-eco-green text-white'
                      : 'text-gray-700 hover:bg-eco-light-green hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {tab.name}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Kontooversikt</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Brukerinformasjon</h3>
                    <p className="text-gray-600">Gratis bruker</p>
                    <p className="text-gray-600">Registrert: Januar 2024</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Aktivitet</h3>
                    <p className="text-gray-600">Produkter analysert: 12</p>
                    <p className="text-gray-600">Quiz fullført: 3</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Statistikk</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-eco-green mb-2">8</div>
                    <p className="text-gray-600">Trygge produkter funnet</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-traffic-yellow mb-2">3</div>
                    <p className="text-gray-600">Produkter med moderasjon</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-traffic-red mb-2">1</div>
                    <p className="text-gray-600">Produkter å unngå</p>
                  </div>
                </div>
              </div>

              <div className="bg-eco-light-green rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Dine miljøvennlige valg</h3>
                <p className="text-gray-700 mb-4">
                  Du har tatt flere miljøvennlige valg som bidrar til et tryggere hjem og miljø.
                </p>
                <div className="flex items-center text-eco-green">
                  <HeartIcon className="h-5 w-5 mr-2" />
                  <span className="font-medium">Fortsett det gode arbeidet!</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Generelle innstillinger</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Språk
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent">
                      <option value="no">Norsk</option>
                      <option value="en">English</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tema
                    </label>
                    <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-eco-green focus:border-transparent">
                      <option value="light">Lyst</option>
                      <option value="dark">Mørkt</option>
                      <option value="auto">Automatisk</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Personvern</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900">Anonym bruk</h3>
                      <p className="text-sm text-gray-600">Ingen personlige data lagres</p>
                    </div>
                    <div className="flex items-center text-eco-green">
                      <ShieldCheckIcon className="h-5 w-5 mr-2" />
                      <span className="text-sm font-medium">Aktivert</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium text-gray-900">Dataanalyse</h3>
                      <p className="text-sm text-gray-600">Hjelp oss forbedre appen</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-eco-green rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-eco-green"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Varslingsinnstillinger</h2>
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">E-postvarsler</h3>
                    <p className="text-sm text-gray-600">Få oppdateringer om nye funksjoner</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={notifications.email}
                      onChange={(e) => handleNotificationChange('email', e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-eco-green rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-eco-green"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">Push-varsler</h3>
                    <p className="text-sm text-gray-600">Få varsler i nettleseren</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={notifications.push}
                      onChange={(e) => handleNotificationChange('push', e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-eco-green rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-eco-green"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">Ukentlige oppdateringer</h3>
                    <p className="text-sm text-gray-600">Få ukentlige tips og fakta</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={notifications.weekly}
                      onChange={(e) => handleNotificationChange('weekly', e.target.checked)}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-eco-green rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-eco-green"></div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'subscription' && (
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Abonnement</h2>
                <div className="text-center py-8">
                  <StarIcon className="h-16 w-16 text-eco-green mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Gratis versjon</h3>
                  <p className="text-gray-600 mb-6">
                    Du bruker for øyeblikket den gratis versjonen av Rent Valg
                  </p>
                </div>
              </div>

              <div className="bg-eco-light-green rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Kommende funksjoner</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-eco-green rounded-full mr-3"></div>
                    <span className="text-gray-700">Avanserte produktanalyser</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-eco-green rounded-full mr-3"></div>
                    <span className="text-gray-700">Personlige anbefalinger</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-eco-green rounded-full mr-3"></div>
                    <span className="text-gray-700">Familieprofiler</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-eco-green rounded-full mr-3"></div>
                    <span className="text-gray-700">Eksklusive artikler og tips</span>
                  </div>
                </div>
                <div className="mt-6">
                  <button className="bg-eco-green text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors">
                    Varsle meg når det blir tilgjengelig
                  </button>
                </div>
              </div>

              <div className="bg-eco-light-blue rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Støtt Rent Valg</h3>
                <p className="text-gray-700 mb-4">
                  Hjelp oss å utvikle flere funksjoner og holde appen gratis for alle.
                </p>
                <button className="bg-eco-blue text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors">
                  Støtt prosjektet
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


