import React, { useEffect, useRef, useState } from 'react'
import { supabase } from '../supabaseClient'

type Product = {
  id: number
  name: string
  price: number
  image_urls?: string[]
}

export default function MerchandiseCarousel() {
  const [items, setItems] = useState<Product[]>([])
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    let mounted = true
    // Try to load `menus` table first, otherwise fallback to products
    const load = async () => {
      try {
        const { data: menus } = await supabase.from('menus').select('*')
        if (mounted && Array.isArray(menus) && menus.length > 0) {
          setItems(menus as Product[])
          return
        }
      } catch (e) {
        // table may not exist; ignore
      }

      // fallback to products
      try {
        const { data: products } = await supabase.from('products').select('*').limit(12)
        if (mounted && products) setItems(products as Product[])
      } catch (e) {
        console.error('Failed to load products for carousel', e)
      }
    }

    load()
    return () => { mounted = false }
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(i => (i + 1) % Math.max(1, items.length))
    }, 3500)
    return () => clearInterval(timer)
  }, [items.length])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const width = el.clientWidth
    el.style.transform = `translateX(${-index * width}px)`
    el.style.transition = 'transform 600ms ease'
  }, [index])

  if (!items.length) return null

  return (
    <div className="relative overflow-hidden">
      <div className="flex" style={{ width: '100%', gap: 0 }}>
        <div className="w-full">
          <div className="flex" style={{ width: '100%', overflow: 'hidden' }}>
            <div ref={containerRef} className="flex items-stretch" style={{ willChange: 'transform' }}>
              {items.map((it) => (
                <div key={it.id} className="w-full flex-shrink-0 p-4">
                  <div className="bg-white rounded-lg shadow-md overflow-hidden flex">
                    <img
                      src={(it.image_urls && it.image_urls[0]) || '/assets/cakes/default.jpg'}
                      alt={it.name}
                      className="w-40 h-40 object-cover"
                    />
                    <div className="p-4 flex flex-col justify-center">
                      <h3 className="text-lg font-semibold">{it.name}</h3>
                      <p className="text-sm text-gray-600">${it.price?.toFixed?.(2) ?? it.price}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-y-0 right-4 flex items-center">
        <button
          className="bg-white/80 rounded-full p-2 shadow"
          onClick={() => setIndex(i => (i - 1 + items.length) % items.length)}
        >
          ‹
        </button>
        <button
          className="ml-2 bg-white/80 rounded-full p-2 shadow"
          onClick={() => setIndex(i => (i + 1) % items.length)}
        >
          ›
        </button>
      </div>

      <div className="absolute bottom-3 left-4 flex items-center gap-2">
        <a href="/menus" className="text-sm bg-white/90 px-3 py-1 rounded shadow">See all menus →</a>
      </div>
    </div>
  )
}
