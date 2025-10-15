import { Navbar } from "../../../../components/Navbar"
import { prisma } from "../../lib/prisma"
import { getServerSession } from 'next-auth'
import { authOptions } from '../../lib/auth'
import Image from "next/image"
import { DiapoImages } from "../../../../components/DiapoImages"
import Link from "next/link"
import AnnonceQuestions from "../../../../components/AnnonceQuestions"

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
      // admin voit toutes les questions
      displayedQuestions = annonce.questions || []
    } else if (role === 'AGENT') {
      // un agent ne peut voir que les discussions de SES annonces
      if (String(annonce.agentId) === String(userId)) {
        displayedQuestions = annonce.questions || []
      } else {
        // agent non propriétaire ne voit rien
        displayedQuestions = []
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
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">{annonce.titre}</h1>

        {images.length > 0 ? (
          <DiapoImages images={images} alt={annonce.titre} interval={4000} />
        ) : (
          <div className="w-full h-64 bg-gray-100 flex items-center justify-center">Pas d'image</div>
        )}

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h3 className="text-lg font-semibold">Description</h3>
            <p className="mt-2 text-gray-700">{annonce.description}</p>
          </div>

          <aside className="bg-white p-4 rounded shadow">
            <div className="text-sm text-gray-500">Type</div>
            <div className="font-medium mb-3">{annonce.typeBien}</div>

            <div className="text-sm text-gray-500">Prix</div>
            <div className="text-xl font-bold text-indigo-600 mb-3">{annonce.prix.toLocaleString('fr-FR')} CFA</div>

            <div className="text-sm text-gray-500">Agent</div>
            <div className="font-medium">{annonce.agent?.name}</div>
          </aside>
        </div>

        {/* Questions - visibles uniquement si connecté */}
        <div className="mt-10">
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
      </main>
    </>
  )
}
