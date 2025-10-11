"use client"

import React, { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

type Photo = { url: string }
type Agent = { name?: string | null }
type Annonce = {
  id: number
  titre: string
  description: string
  typeBien: string
  prix: number
  photos?: Photo[]
  agent?: Agent | null
}

export default function AnnonceFilters({ initialAnnonces }: { initialAnnonces: Annonce[] }) {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'VENTE' | 'LOCATION'>('ALL')

  const villes = useMemo(() => {
    const set = new Set<string>()
    initialAnnonces.forEach(a => {
      const m = a.titre.match(/\b(Dakar|Saly|Rufisque|Thiès|Yoff|Plateau)\b/i)
      if (m) set.add(m[0])
    })
    return Array.from(set)
  }, [initialAnnonces])

  const [villeFilter, setVilleFilter] = useState<string>('ALL')

  const filtered = initialAnnonces.filter(a => {
    if (typeFilter !== 'ALL' && a.typeBien !== typeFilter) return false
    if (villeFilter !== 'ALL') {
      const m = a.titre.match(new RegExp(`\\b${villeFilter}\\b`, 'i'))
      if (!m) return false
    }
    if (!query) return true
    const q = query.toLowerCase()
    return a.titre.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
  })

  return (
    <div>
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center space-x-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher (titre, description...)"
            className="border rounded px-3 py-2 w-64"
            aria-label="Recherche d'annonces"
          />

          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as any)} className="border rounded px-3 py-2">
            <option value="ALL">Tous</option>
            <option value="VENTE">Vente</option>
            <option value="LOCATION">Location</option>
          </select>

          <select value={villeFilter} onChange={(e) => setVilleFilter(e.target.value)} className="border rounded px-3 py-2">
            <option value="ALL">Toutes les villes</option>
            {villes.map(v => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        <div className="text-sm text-gray-500">{filtered.length} résultats</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(a => {
          const photo = a.photos?.[0]?.url || '/images_annonces/home1.jpg'
          return (
            <Link key={a.id} href={`/annonces/${a.id}`} className="block bg-white rounded-lg overflow-hidden shadow hover:shadow-md transition">
              <div className="w-full h-48 relative">
                <Image src={photo} alt={a.titre} fill className="object-cover" />
              </div>

              <div className="p-4">
                <h4 className="text-lg font-semibold text-gray-900">{a.titre}</h4>
                <p className="text-sm text-gray-600 mt-1 truncate">{a.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm text-gray-700 font-medium">{a.typeBien}</div>
                  <div className="text-indigo-600 font-bold">{a.prix.toLocaleString('fr-FR')} CFA</div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
