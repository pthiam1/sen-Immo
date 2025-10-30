'use client'

import React, { useState, useMemo } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import DeleteButton from './DeleteButton'

type Photo = { url: string }
type Agent = { id?: string; name?: string | null }
type Annonce = {
  id: number
  titre: string
  description: string
  typeBien: string
  prix: number
  dateDispo: Date
  statutPubli?: string
  photos?: Photo[]
  agentId?: string
  agent?: Agent | null
}

export default function WŒAgentAnnoncesList({ annonces }: { annonces: Annonce[] }) {
  const { data: session } = useSession()
  const userId = session?.user?.id
  const userRole = session?.user?.role

  // === États du filtre ===
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'VENTE' | 'LOCATION'>('ALL')
  const [villeFilter, setVilleFilter] = useState<string>('ALL')

  // === Détection automatique des villes depuis les titres ===
  const villes = useMemo(() => {
    const set = new Set<string>()
    annonces.forEach(a => {
      // const match = a.titre.match(/\b(Dakar|Saly|Rufisque|Thiès|Yoff|Plateau|Kaolack|Ziguinchor|Saint-Louis|Louga)\b/i)
      const matches = a.titre.match(/\b(Dakar|Saly|Rufisque|Thiès|Yoff|Plateau|Kaolack|Ziguinchor|Saint-Louis|Louga)\b/gi)
      if (matches) {
        matches.forEach(m => {
          const city = m.charAt(0).toUpperCase() + m.slice(1).toLowerCase()
          set.add(city)
        })
      }
    })
    return Array.from(set)
  }, [annonces])

  // === Application des filtres ===
  const filtered = annonces.filter(a => {
    if (typeFilter !== 'ALL' && a.typeBien !== typeFilter) return false
    if (villeFilter !== 'ALL') {
      const m = a.titre.match(new RegExp(`\\b${villeFilter}\\b`, 'i'))
      if (!m) return false
    }
    if (query) {
      const q = query.toLowerCase()
      if (
        !a.titre.toLowerCase().includes(q) &&
        !a.description.toLowerCase().includes(q)
      )
        return false
    }
    return true
  })

  // === Si aucune annonce ===
  if (annonces.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-10 h-10 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Aucune annonce
        </h3>
        <p className="text-gray-500 mb-6">
          Aucune annonce n’est encore disponible.
        </p>
        {userRole === 'AGENT' && (
          <Link
            href="/agent/annonce/nouvelle"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Créer votre première annonce
          </Link>
        )}
      </div>
    )
  }

  // === Liste filtrée ===
  return (
    <div>
      {/* --- Barre de filtres --- */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-center space-x-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher (titre, description...)"
            className="border rounded px-3 py-2 w-64"
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="border rounded px-3 py-2"
          >
            <option value="ALL">Tous</option>
            <option value="VENTE">Vente</option>
            <option value="LOCATION">Location</option>
          </select>

          <select
            value={villeFilter}
            onChange={(e) => setVilleFilter(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option value="ALL">Toutes les villes</option>
            {villes.map(v => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>

        <div className="text-sm text-gray-500">{filtered.length} résultats</div>
      </div>

      {/* --- Grille des annonces --- */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((a) => {
          const isOwner = userId === a.agentId || userRole === 'ADMIN'
          const photo = a.photos?.[0]?.url || '/file.svg'

          return (
            <div
              key={a.id}
              className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-48">
                <Image
                  src={photo}
                  alt={a.titre}
                  fill
                  className="object-cover"
                />
                {a.statutPubli && (
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium ${
                      a.statutPubli === 'PUBLIE'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {a.statutPubli === 'PUBLIE' ? 'Publié' : 'Brouillon'}
                  </span>
                )}
              </div>

              {/* Infos */}
              <div className="p-5 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-2">
                    {a.titre}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {a.description}
                  </p>
                  <div className="flex justify-between text-sm text-gray-700">
                    <span>{a.typeBien}</span>
                    <span className="text-indigo-600 font-bold">
                      {a.prix.toLocaleString('fr-FR')} FCFA
                    </span>
                  </div>
                </div>

                {/* --- Actions --- */}
                <div className="flex gap-3 mt-4 border-t pt-3">
                  {/* 🔹 Accessible à tous */}
                  <Link
                    href={`/annonces/${a.id}`}
                    className="flex-1 text-center bg-green-50 text-green-600 font-medium rounded-lg py-2 text-sm hover:bg-green-100"
                  >
                    Voir
                  </Link>

                  {/* 🔹 Seulement si propriétaire ou admin */}
                  {isOwner && (
                    <>
                      <Link
                        href={`/agent/annonce/${a.id}/edit`}
                        className="flex-1 text-center bg-blue-50 text-blue-600 font-medium rounded-lg py-2 text-sm hover:bg-blue-100"
                      >
                        Modifier
                      </Link>
                      <DeleteButton id={a.id} />
                    </>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
