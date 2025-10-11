import { Navbar } from "../../../../components/Navbar"
import { prisma } from "../../lib/prisma"
import Image from "next/image"
import { DiapoImages } from "../../../../components/DiapoImages"
import Link from "next/link"

type Props = { params: { id: string } }

export default async function AnnonceDetail({ params }: Props) {
  const id = Number(params.id)
  const annonce = await prisma.annonce.findUnique({
    where: { id },
    include: { photos: true, agent: { select: { name: true, email: true } } }
  })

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

  const images: string[] = annonce.photos.map((p: { url: string }) => p.url)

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
      </main>
    </>
  )
}
