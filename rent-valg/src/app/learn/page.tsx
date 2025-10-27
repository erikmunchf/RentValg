'use client'

import { useState } from 'react'
import { BookOpenIcon, ClockIcon, TagIcon, SparklesIcon } from '@heroicons/react/24/outline'
import { articles, funFacts } from '@/data/dummyData'

export default function Learn() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedArticle, setSelectedArticle] = useState<any>(null)

  const categories = ['all', ...Array.from(new Set(articles.map(a => a.category)))]

  const filteredArticles = articles.filter(article => 
    selectedCategory === 'all' || article.category === selectedCategory
  )

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Mikroplast': return 'bg-red-100 text-red-800'
      case 'Kjemikalier': return 'bg-yellow-100 text-yellow-800'
      case 'Tips': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  if (selectedArticle) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <button
            onClick={() => setSelectedArticle(null)}
            className="text-eco-green hover:text-eco-blue font-medium mb-4"
          >
            ← Tilbake til artikler
          </button>
        </div>
        
        <article className="bg-white rounded-lg shadow-md p-8">
          <div className="mb-6">
            <div className="flex items-center mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(selectedArticle.category)}`}>
                {selectedArticle.category}
              </span>
              <div className="flex items-center ml-4 text-gray-500">
                <ClockIcon className="h-4 w-4 mr-1" />
                <span className="text-sm">{selectedArticle.readTime}</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{selectedArticle.title}</h1>
          </div>
          
          <div className="prose max-w-none">
            <p className="text-lg text-gray-700 mb-6">{selectedArticle.content}</p>
            
            {/* Extended content based on article */}
            {selectedArticle.id === '1' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900">Hva er mikroplast?</h2>
                <p className="text-gray-700">
                  Mikroplast er små plastpartikler som er mindre enn 5 millimeter. De kan være primære 
                  (laget som små partikler) eller sekundære (fra nedbryting av større plastobjekter).
                </p>
                
                <h3 className="text-xl font-semibold text-gray-900">Hvor finnes mikroplast?</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>I drikkevannet vi drikker</li>
                  <li>I maten vi spiser</li>
                  <li>I luften vi puster</li>
                  <li>I kosmetikk og personlige produkter</li>
                  <li>I klær og tekstiler</li>
                </ul>
                
                <h3 className="text-xl font-semibold text-gray-900">Hvorfor er det farlig?</h3>
                <p className="text-gray-700">
                  Mikroplast kan påvirke hormonbalansen, forstyrre cellenes funksjon og potensielt 
                  føre til helseproblemer over tid. Det kan også akkumulere i kroppen og overføres 
                  til neste generasjon.
                </p>
              </div>
            )}
            
            {selectedArticle.id === '2' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900">Hva er PFAS?</h2>
                <p className="text-gray-700">
                  PFAS (Per- og polyfluorerte alkylstoffer) er en gruppe kjemikalier som brukes i 
                  mange produkter for å gjøre dem vann-, fett- og flekkavvisende.
                </p>
                
                <h3 className="text-xl font-semibold text-gray-900">Hvor finnes PFAS?</h3>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>I stekepanner med teflon</li>
                  <li>I regnjakker og utendørsutstyr</li>
                  <li>I matemballasje</li>
                  <li>I kosmetikk</li>
                  <li>I møbler og tekstiler</li>
                </ul>
                
                <h3 className="text-xl font-semibold text-gray-900">Hvorfor kalles de "evighetskjemikalier"?</h3>
                <p className="text-gray-700">
                  PFAS brytes ned svært sakte i naturen og kan akkumulere i kroppen over tid. 
                  De har blitt kalt "evighetskjemikalier" fordi de kan forbli i miljøet i hundrevis av år.
                </p>
              </div>
            )}
            
            {selectedArticle.id === '3' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-semibold text-gray-900">10 tips for et tryggere hjem</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-eco-light-green p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">1. Velg naturlige rengjøringsprodukter</h3>
                      <p className="text-sm text-gray-700">Bruk eddik, natron og sitron i stedet for kjemiske rengjøringsprodukter.</p>
                    </div>
                    
                    <div className="bg-eco-light-green p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">2. Unngå plast i matlaging</h3>
                      <p className="text-sm text-gray-700">Bruk glass, stål eller keramikk i stedet for plast.</p>
                    </div>
                    
                    <div className="bg-eco-light-green p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">3. Velg naturlige tekstiler</h3>
                      <p className="text-sm text-gray-700">Bomull, lin og ull i stedet for syntetiske stoffer.</p>
                    </div>
                    
                    <div className="bg-eco-light-green p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">4. Lufte ut regelmessig</h3>
                      <p className="text-sm text-gray-700">Åpne vinduer for å få ut kjemikalier og forbedre luftkvaliteten.</p>
                    </div>
                    
                    <div className="bg-eco-light-green p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">5. Velg økologiske produkter</h3>
                      <p className="text-sm text-gray-700">Økologisk mat og kosmetikk har færre kjemikalier.</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="bg-eco-light-blue p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">6. Unngå mikroplast i kosmetikk</h3>
                      <p className="text-sm text-gray-700">Sjekk ingredienslisten for polyetylen og polypropylen.</p>
                    </div>
                    
                    <div className="bg-eco-light-blue p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">7. Velg gjenbrukbare produkter</h3>
                      <p className="text-sm text-gray-700">Gjenbrukbare flasker, poser og matbokser.</p>
                    </div>
                    
                    <div className="bg-eco-light-blue p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">8. Les produktetikettene</h3>
                      <p className="text-sm text-gray-700">Lær å kjenne igjen skadelige kjemikalier.</p>
                    </div>
                    
                    <div className="bg-eco-light-blue p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">9. Velg lokale produkter</h3>
                      <p className="text-sm text-gray-700">Lokalt produserte produkter har ofte mindre kjemikalier.</p>
                    </div>
                    
                    <div className="bg-eco-light-blue p-4 rounded-lg">
                      <h3 className="font-semibold text-gray-900 mb-2">10. Støtt miljøvennlige merker</h3>
                      <p className="text-sm text-gray-700">Velg merker som prioriterer miljø og helse.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <BookOpenIcon className="h-8 w-8 text-eco-blue mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">Lær mer</h1>
        </div>
        <p className="text-gray-600">
          Utvid din kunnskap om miljøgifter, mikroplast og hvordan du kan ta tryggere valg
        </p>
      </div>

      {/* Fun Facts */}
      <div className="bg-eco-light-green rounded-lg p-6 mb-8">
        <div className="flex items-center mb-4">
          <SparklesIcon className="h-6 w-6 text-eco-green mr-2" />
          <h2 className="text-xl font-semibold text-gray-900">Dagens fakta</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {funFacts.map((fact) => (
            <div key={fact.id} className="bg-white rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{fact.title}</h3>
              <p className="text-sm text-gray-600">{fact.content}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Filtrer artikler</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-eco-blue text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-eco-light-blue hover:text-white'
              }`}
            >
              {category === 'all' ? 'Alle kategorier' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Articles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <div key={article.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
               onClick={() => setSelectedArticle(article)}>
            <div className="flex items-center justify-between mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(article.category)}`}>
                {article.category}
              </span>
              <div className="flex items-center text-gray-500">
                <ClockIcon className="h-4 w-4 mr-1" />
                <span className="text-sm">{article.readTime}</span>
              </div>
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{article.title}</h3>
            <p className="text-gray-600 mb-4">{article.content}</p>
            
            <div className="flex items-center text-eco-green hover:text-eco-blue font-medium">
              Les mer →
            </div>
          </div>
        ))}
      </div>

      {/* Additional Resources */}
      <div className="mt-12 bg-eco-light-blue rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Ytterligere ressurser</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Anbefalte nettsider:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Miljødirektoratet - miljøgifter.no</li>
              <li>• FHI - folkehelseinstituttet.no</li>
              <li>• Greenpeace Norge</li>
              <li>• Framtiden i våre hender</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Bøker og rapporter:</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• "Silent Spring" av Rachel Carson</li>
              <li>• "Toxic" av Bruce Blumberg</li>
              <li>• FHI-rapporter om miljøgifter</li>
              <li>• EU-rapporter om mikroplast</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}


