'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  HomeIcon, 
  MagnifyingGlassIcon, 
  CameraIcon, 
  LightBulbIcon, 
  QuestionMarkCircleIcon, 
  BookOpenIcon, 
  UserIcon 
} from '@heroicons/react/24/outline'

const navigation = [
  { name: 'Hjem', href: '/', icon: HomeIcon },
  { name: 'Søk', href: '/search', icon: MagnifyingGlassIcon },
  { name: 'Skann', href: '/scan', icon: CameraIcon },
  { name: 'Alternativer', href: '/alternatives', icon: LightBulbIcon },
  { name: 'Quiz', href: '/quiz', icon: QuestionMarkCircleIcon },
  { name: 'Lær mer', href: '/learn', icon: BookOpenIcon },
  { name: 'Profil', href: '/profile', icon: UserIcon },
]

export default function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-eco-green">🌱 Rent Valg</h1>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`inline-flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-eco-green text-white'
                      : 'text-gray-700 hover:bg-eco-light-green hover:text-white'
                  }`}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.name}
                </Link>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-eco-green text-white'
                    : 'text-gray-700 hover:bg-eco-light-green hover:text-white'
                }`}
              >
                <item.icon className="h-5 w-5 mr-3" />
                {item.name}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
