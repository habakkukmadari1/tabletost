import React, { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

type Menu = { id?: number; name: string; price: number; description?: string; image_urls?: string[] }

export default function AdminMenus() {
  const [items, setItems] = useState<Menu[]>([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState<number>(0)

  useEffect(() => { load() }, [])

  async function load() {
    const { data } = await supabase.from('menus').select('*').order('id', { ascending: true })
    setItems((data as Menu[]) || [])
  }

  async function add() {
    const { error } = await supabase.from('menus').insert([{ name, price }])
    if (error) return alert(error.message)
    setName('')
    setPrice(0)
    load()
  }

  async function remove(id?: number) {
    if (!id) return
    const { error } = await supabase.from('menus').delete().eq('id', id)
    if (error) return alert(error.message)
    load()
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-3">Manage Menus</h2>
      <div className="mb-4 flex gap-2">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" className="border p-2" />
        <input value={price} onChange={e => setPrice(Number(e.target.value))} placeholder="Price" type="number" className="border p-2 w-24" />
        <button onClick={add} className="bg-blue-600 text-white px-3 py-2 rounded">Add</button>
      </div>

      <div className="space-y-2">
        {items.map(it => (
          <div key={it.id} className="flex justify-between items-center border p-2 rounded">
            <div>
              <div className="font-semibold">{it.name}</div>
              <div className="text-sm text-gray-600">${it.price}</div>
            </div>
            <div>
              <button onClick={() => remove(it.id)} className="text-red-600">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
