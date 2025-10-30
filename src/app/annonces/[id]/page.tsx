import { Navbar } from "../../../../components/Navbar"
import { prisma } from "../../lib/prisma"
import { getServerSession } from 'next-auth'
import { authOptions } from '../../lib/auth'
import Image from "next/image"
import { DiapoImages } from "../../../../components/DiapoImages"
import Link from "next/link"
import AnnonceQuestions from "../../../../components/AnnonceQuestions"
import { getCoordsForAnnonce } from '../../../lib/geo'
import MapView from '../../../../components/MapView'

type Props = { params: { id: string } }

export default async function AnnonceDetail({ params }: Props) {
  // Next.js doit passer `params` comme un thenable dans certains cas ; assurez-vous de l'attendre en toute sécurité
  const resolvedParams = await Promise.resolve(params as any)
  const id = Number(resolvedParams.id)
  const annonce = await prisma.annonce.findUnique({
    where: { id },
    include: {
      photos: true,
      agent: { select: { name: true, email: true } },
      questions: {
        include: {
          user: {
            select: { name: true }
          }
        },
        orderBy: { createdAt: 'desc' }
      }
    }
  })

  // récupérer la session côté serveur pour autoriser l'affichage des questions
  const session = await getServerSession(authOptions)
  const canViewQuestions = !!session // user, agent et admin (utilisateurs connectés)
  const role = (session as any)?.user?.role as string | undefined
  const userId = (session as any)?.user?.id as string | undefined

  if (!annonce) {
    return (
      <>
        <Navbar />
        <main className="max-w-4xl mx-auto p-6">
          <h2 className="text-xl font-bold">Annonce introuvable</h2>
          <p>Cette annonce n'existe pas ou a été supprimée.</p>
          <Link href="/annonces" className="text-indigo-600">Retour aux annonces</Link>
        </main>
      </>
    )
  }

  // déterminer quelles questions afficher :
  // - ADMIN : toutes
    // - AGENT : peut voir toutes les questions sur ses annonces (ici, on suppose que l'agent est celui qui a créé l'annonce)
  // - USER : uniquement ses propres questions
  let displayedQuestions: any[] = []
  if (canViewQuestions) {
    if (role === 'ADMIN') {
      // admin ne voit que SES propres questions (discussion entre l'admin et l'agent de l'annonce)
      displayedQuestions = (annonce.questions || []).filter((q: any) => q.userId === userId)
    } else if (role === 'AGENT') {
      // un agent peut voir :
      // - toutes les questions si c'est l'agent propriétaire de l'annonce
      // - sinon seulement LES QUESTIONS QU'IL A POSÉES (permet l'échange agent→agent)
      if (String(annonce.agentId) === String(userId)) {
        displayedQuestions = annonce.questions || []
      } else {
        displayedQuestions = (annonce.questions || []).filter((q: any) => q.userId === userId)
      }
    } else {
      // user normal -> ne voit que ses propres questions
      displayedQuestions = (annonce.questions || []).filter((q: any) => q.userId === userId)
    }
  }

  const images: string[] = annonce.photos.map((p: { url: string }) => p.url)
  const serializedQuestions = (displayedQuestions || []).map((q: any) => ({
    ...q,
    createdAt: q.createdAt ? new Date(q.createdAt).toISOString() : ''
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Galerie photos */}
          {images.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-6">
              <div className="lg:col-span-2">
                <div className="w-full h-96 overflow-hidden rounded-xl shadow-lg">
                  <DiapoImages images={images} alt={annonce.titre} interval={4000} />
                </div>
              </div>
            </div>
          ) : (
            <div className="h-64 bg-gray-100 flex items-center justify-center rounded-t-2xl">
              <div className="text-center">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-500">Aucune photo disponible</p>
              </div>
            </div>
          )}

          <div className="p-6">
            {/* En-tête */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{annonce.titre}</h1>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    annonce.typeBien === 'VENTE'
                      ? 'bg-blue-100 text-blue-800 border border-blue-200'
                      : 'bg-purple-100 text-purple-800 border border-purple-200'
                  }`}>
                    {annonce.typeBien === 'VENTE' ? 'À Vendre' : 'À Louer'}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    annonce.statutPubli === 'PUBLIE'
                      ? 'bg-green-100 text-green-800 border border-green-200'
                      : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                  }`}>
                    {annonce.statutPubli === 'PUBLIE' ? 'Publié' : 'Brouillon'}
                  </span>
                </div>
              </div>
              <div className="text-3xl font-bold text-blue-600 mb-4 lg:mb-0 bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                {annonce.prix.toLocaleString()} FCFA
              </div>
            </div>

            {/* Informations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-lg">
                <svg className="w-5 h-5 mr-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="font-medium text-sm text-gray-600">Date de disponibilité</p>
                  <p className="text-gray-900">{new Date(annonce.dateDispo).toLocaleDateString('fr-FR')}</p>
                </div>
              </div>

              <div className="flex items-center text-gray-700 bg-gray-50 p-3 rounded-lg">
                <svg className="w-5 h-5 mr-3 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <div>
                  <p className="font-medium text-sm text-gray-600">Agent immobilier</p>
                  <p className="text-gray-900">{annonce.agent?.name || 'Anonyme'}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
              <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <p className="text-gray-700 leading-relaxed">{annonce.description}</p>
              </div>
            </div>

            {/* Questions */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Questions & Réponses</h3>
              {!canViewQuestions ? (
                <div className="text-sm text-gray-600">Connectez-vous pour voir et poser des questions.</div>
              ) : (
                <AnnonceQuestions
                  questions={serializedQuestions}
                  annonceId={id}
                  agentId={annonce.agentId}
                  userId={userId}
                  role={role}
                />
              )}
            </div>
            {/* Carte */}
            {(() => {
              const coords = getCoordsForAnnonce(annonce)
              return coords ? (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold mb-3">Localisation</h3>
                  <MapView center={coords} title={annonce.titre} />
                </div>
              ) : null
            })()}
          </div>
        </div>
      </div>
    </div>
  )
}
