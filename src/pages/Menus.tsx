import React, { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Menus() {
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    let mounted = true
    const load = async () => {
      try {
        const { data } = await supabase.from('menus').select('*').order('id', { ascending: true })
        if (mounted && data && data.length) {
          setItems(data)
          return
        }
      } catch (e) {
        // ignore
      }

      try {
        const { data } = await supabase.from('products').select('*').limit(50)
        if (mounted && data) setItems(data)
      } catch (e) {
        console.error('Failed to load menus/products', e)
      }
    }

    load()
    return () => { mounted = false }
  }, [])

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Menus</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it) => (
          <div key={it.id} className="border rounded-lg p-4 shadow-sm flex gap-4">
            <img src={(it.image_urls && it.image_urls[0]) || '/assets/cakes/default.jpg'} alt={it.name} className="w-28 h-28 object-cover rounded" />
            <div>
              <h3 className="font-semibold">{it.name}</h3>
              <p className="text-sm text-gray-600">${it.price}</p>
              <p className="text-sm mt-2 text-gray-700">{it.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
