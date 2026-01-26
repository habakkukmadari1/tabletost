import React, { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

export default function FloatingAd() {
  const [visible, setVisible] = useState<boolean>(() => {
    try { return localStorage.getItem('floatingAdDismissed') !== '1' } catch { return true }
  })
  const [ad, setAd] = useState<{ id?: number; content?: string } | null>(null)

  useEffect(() => {
    let mounted = true
    const load = async () => {
      try {
        const { data } = await supabase.from('ads').select('*').order('id', { ascending: false }).limit(1).single()
        if (mounted && data) setAd(data)
      } catch (e) {
        // ignore - table may not exist
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  if (!visible || !ad) return null

  return (
    <div className="fixed right-4 bottom-4 z-50 w-80 bg-white p-3 rounded-lg shadow-lg">
      <div className="flex justify-end">
        <button onClick={() => { setVisible(false); localStorage.setItem('floatingAdDismissed', '1') }} className="text-gray-500">✕</button>
      </div>
      <div dangerouslySetInnerHTML={{ __html: ad.content || '<b>Promotion</b>' }} />
    </div>
  )
}
