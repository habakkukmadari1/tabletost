import React, { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

export default function AdminAds() {
  const [content, setContent] = useState('')
  const [ads, setAds] = useState<any[]>([])

  useEffect(() => { load() }, [])

  async function load() {
    const { data } = await supabase.from('ads').select('*').order('id', { ascending: false }).limit(10)
    setAds(data || [])
  }

  async function add() {
    const { error } = await supabase.from('ads').insert([{ content }])
    if (error) return alert(error.message)
    setContent('')
    load()
  }

  async function remove(id?: number) {
    if (!id) return
    const { error } = await supabase.from('ads').delete().eq('id', id)
    if (error) return alert(error.message)
    load()
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3">Manage Ads</h2>
      <textarea value={content} onChange={e => setContent(e.target.value)} className="w-full border p-2 mb-2" placeholder="HTML content" />
      <div className="flex gap-2 mb-4">
        <button onClick={add} className="bg-blue-600 text-white px-3 py-2 rounded">Add Ad</button>
      </div>
      <div className="space-y-2">
        {ads.map(a => (
          <div key={a.id} className="p-2 border rounded flex justify-between">
            <div dangerouslySetInnerHTML={{ __html: a.content }} />
            <button onClick={() => remove(a.id)} className="text-red-600">Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}
