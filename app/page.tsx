'use client'

import { useState } from 'react'
import Map from './components/Map'

const CATEGORIES = ['All', 'Coffee', 'Matcha', 'Bar', 'Cards', 'Basketball']

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('All')

  return (
    <main className="flex flex-col h-screen bg-gray-950 text-white">
      <div className="flex items-center justify-between px-4 py-3 bg-gray-900 border-b border-gray-800">
        <h1 className="text-xl font-bold">SpotMap</h1>
      </div>

      <div className="flex gap-2 px-4 py-2 bg-gray-900 border-b border-gray-800 overflow-x-auto">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ${
              activeCategory === cat
                ? 'bg-white text-gray-900 font-semibold'
                : 'bg-gray-800 text-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex-1">
        <Map activeCategory={activeCategory} />
      </div>
    </main>
  )
}