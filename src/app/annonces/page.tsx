import { Navbar } from "../../../components/Navbar"
import { prisma } from "../lib/prisma"
import AgentAnnoncesList from "../../../components/AgentAnnoncesList"

export default async function AnnoncesPage() {
  const annonces = await prisma.annonce.findMany({
    where: { statutPubli: "PUBLIE" },
    orderBy: { createdAt: "desc" },
    include: {
      photos: { take: 1 },
      agent: { select: { id: true, name: true } },
    },
  })

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-6">Toutes les annonces</h1>
        <AgentAnnoncesList annonces={annonces} />
      </main>
    </>
  )
}
