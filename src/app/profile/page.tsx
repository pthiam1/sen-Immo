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

  // récupérer proprement l'image user depuis la session (fallback si absent)
  const userImage = (session as any)?.user?.image as string | undefined

  console.log("User image:", userImage)
  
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
              {userImage ? (
                <Image src={userImage} alt="avatar" width={48} height={48} className="rounded-full" />
              ) : (
                // initials fallback
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
                  {user?.name ? user.name.split(' ').map(s => s[0]).slice(0,2).join('') : 'U'}
                </div>
              )}
            </div>
            <div>
              <div className="text-lg font-semibold">{user?.name}</div>
              <div className="text-sm text-gray-500">{user?.email}</div>
              <div className="text-xs mt-1 inline-block px-2 py-1 bg-gray-100 rounded">{user?.role}</div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/agent/annonce/nouvelle" className="bg-indigo-600 text-white px-4 py-2 rounded">Créer annonce</Link>
            <button onClick={() => signOut({ callbackUrl: '/' })} className="border px-3 py-2 rounded">Déconnexion</button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Carte profil */}
          <aside className="bg-white p-6 rounded-lg shadow">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-4 flex items-center justify-center bg-gray-100">
                {userImage ? (
                  <Image
                    src={userImage}
                    alt="Photo utilisateur"
                    width={128}
                    height={128}
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl font-semibold">
                    {user?.name ? user.name.split(' ').map(s => s[0]).slice(0,2).join('') : 'U'}
                  </div>
                )}
              </div>
              <h3 className="text-xl font-semibold">{user?.name}</h3>
              <p className="text-sm text-gray-500">{user?.email}</p>
              <div className="mt-3 inline-block px-3 py-1 bg-gray-100 rounded text-sm">{user?.role}</div>

              <div className="mt-6 w-full">
                <h4 className="text-sm font-medium text-gray-700">Informations</h4>
                <ul className="mt-2 text-sm text-gray-600 space-y-1">
                  <li><strong>Nom :</strong> {user?.name || '—'}</li>
                  <li><strong>Email :</strong> {user?.email || '—'}</li>
                  <li><strong>Rôle :</strong> {user?.role || '—'}</li>
                </ul>
              </div>

              <div className="mt-6 w-full flex space-x-2">
                <Link href="/profile/edit" className="flex-1 text-center bg-white border px-3 py-2 rounded">Éditer le profil</Link>
                <Link href="/account/settings" className="flex-1 text-center bg-white border px-3 py-2 rounded">Paramètres</Link>
              </div>
            </div>
          </aside>

          {/* Annonces */}
          <section className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Mes annonces</h2>
            {loadingAnnonces ? (
              <div>Chargement des annonces...</div>
            ) : annonces.length === 0 ? (
              <div className="text-gray-600">Vous n'avez pas encore d'annonces.</div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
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
          </section>
        </div>
      </main>
    </div>
  )
}
