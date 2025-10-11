"use client"

import React, { useEffect, useState } from 'react'
import { useAuth, useRequireAuth } from '../../../hooks/useAuth'
import { useSession, signOut } from 'next-auth/react'
import Image from 'next/image'
import Link from 'next/link'

export default function ProfilePage() {
  useRequireAuth()
  const { user, isLoading } = useAuth()
  const { data: session } = useSession()

  const [annonces, setAnnonces] = useState<any[]>([])
  const [loadingAnnonces, setLoadingAnnonces] = useState(false)

  useEffect(() => {
    async function fetchAnnonces() {
      setLoadingAnnonces(true)
      const res = await fetch('/api/profile/annonces')
      if (res.ok) {
        const data = await res.json()
        setAnnonces(data.annonces || [])
      }
      setLoadingAnnonces(false)
    }

    fetchAnnonces()
  }, [])

  if (isLoading) return <div>Chargement...</div>

  return (
    <div>
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center">
              {/** session.user.image n'est pas typé dans notre session, on caste pour sécuriser l'accès */}
              <Image src={((session as any)?.user?.image as string) || '/SENIMMO.png'} alt="avatar" width={48} height={48} className="rounded-full" />
            </div>
            <div>
              <div className="text-lg font-semibold">{user?.name}</div>
              <div className="text-sm text-gray-500">{user?.email}</div>
              <div className="text-xs mt-1 inline-block px-2 py-1 bg-gray-100 rounded">{user?.role}</div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/annonces/creer" className="bg-indigo-600 text-white px-4 py-2 rounded">Créer annonce</Link>
            <button onClick={() => signOut({ callbackUrl: '/' })} className="border px-3 py-2 rounded">Déconnexion</button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Mes annonces</h2>
        {loadingAnnonces ? (
          <div>Chargement des annonces...</div>
        ) : annonces.length === 0 ? (
          <div className="text-gray-600">Vous n'avez pas encore d'annonces.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {annonces.map((a: any) => (
              <Link key={a.id} href={`/annonces/${a.id}`} className="block bg-white rounded-lg overflow-hidden shadow hover:shadow-md transition">
                <div className="w-full h-48 relative">
                  <Image src={a.photos?.[0]?.url || '/images_annonces/home1.jpg'} alt={a.titre} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <h4 className="text-lg font-semibold">{a.titre}</h4>
                  <div className="text-sm text-gray-600">{a.typeBien} • {a.prix.toLocaleString('fr-FR')} CFA</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
