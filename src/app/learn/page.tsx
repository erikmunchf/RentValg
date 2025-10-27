'use client'

import { BookOpenIcon } from '@heroicons/react/24/outline'
import { articles, funFacts } from '@/data/dummyData'

export default function Learn() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <BookOpenIcon className="h-8 w-8 text-eco-blue mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">Lær mer</h1>
        </div>
        <p className="text-gray-600">
          Utvid din kunnskap om miljøgifter, mikroplast og hvordan du kan ta tryggere valg
        </p>
      </div>

      <div className="bg-eco-light-green rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Dagens fakta</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {funFacts.map((fact) => (
            <div key={fact.id} className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{fact.title}</h3>
              <p className="text-sm text-gray-600">{fact.content}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div key={article.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                {article.category}
              </span>
              <span className="text-sm text-gray-500">{article.readTime}</span>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{article.title}</h3>
            <p className="text-gray-600 mb-4">{article.content}</p>
            
            <div className="flex items-center text-eco-green hover:text-eco-blue font-medium">
              Les mer →
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


