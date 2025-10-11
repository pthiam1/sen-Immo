import { Navbar } from "../../../components/Navbar"
import { prisma } from "../lib/prisma"
import Image from "next/image"
import Link from "next/link"
import AnnonceFilters from "../../../components/AnnonceFilters"

export default async function AnnoncesPage() {
  const annonces = await prisma.annonce.findMany({
    where: { statutPubli: 'PUBLIE' },
    orderBy: { createdAt: 'desc' },
    include: { photos: { take: 1 }, agent: { select: { name: true } } },
    take: 200,
  })

  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Toutes les annonces</h1>
          <p className="text-sm text-gray-500">{annonces.length} annonces publiées</p>
        </div>

        <AnnonceFilters initialAnnonces={annonces} />
      </main>
    </>
  )
}
