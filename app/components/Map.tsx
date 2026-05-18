'use client'

import { APIProvider, Map as GoogleMap, AdvancedMarker } from '@vis.gl/react-google-maps'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

interface Spot {
  id: string
  name: string
  category: string
  description: string
  lat: number
  lng: number
  rating: number
}

export default function Map({ activeCategory }: { activeCategory: string }) {
  const [spots, setSpots] = useState<Spot[]>([])

  useEffect(() => {
    async function fetchSpots() {
      const { data } = await supabase.from('spots').select('*')
      if (data) setSpots(data)
    }
    fetchSpots()
  }, [])

  const filtered = activeCategory === 'All'
    ? spots
    : spots.filter(s => s.category === activeCategory)

  return (
    <APIProvider apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY!}>
      <GoogleMap
        mapId="spotmap"
        defaultCenter={{ lat: 29.4241, lng: -98.4936 }}
        defaultZoom={12}
        style={{ width: '100%', height: '100%' }}
      >
        {filtered.map(spot => (
          <AdvancedMarker
            key={spot.id}
            position={{ lat: spot.lat, lng: spot.lng }}
          />
        ))}
      </GoogleMap>
    </APIProvider>
  )
}