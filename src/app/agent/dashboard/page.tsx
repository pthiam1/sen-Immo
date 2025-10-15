import { prisma } from "../../lib/prisma";
import { Navbar } from "../../../../components/Navbar";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth";

export default async function AgentDashboard() {
  const session = await getServerSession(authOptions);
  const agentId = session?.user?.id;

  // Statistiques de l'agent
  const totalAnnonces = await prisma.annonce.count({
    where: { agentId }
  });
  const annonces = await prisma.annonce.findMany({
    where: { agentId },
    orderBy: { createdAt: "desc" },
    include: { photos: { take: 1 } }
  });

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8">Dashboard Agent</h1>
        <div className="bg-white rounded-lg shadow p-6 text-center mb-8">
          <div className="text-2xl font-bold">{totalAnnonces}</div>
          <div className="text-gray-500">Mes annonces</div>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4">Mes dernières annonces</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {annonces.map((annonce) => (
              <div key={annonce.id} className="bg-white rounded shadow p-4 flex items-center">
                {annonce.photos[0] && (
                  <img src={annonce.photos[0].url} alt="photo" className="w-20 h-20 object-cover rounded mr-4" />
                )}
                <div>
                  <div className="font-bold">{annonce.titre}</div>
                  <div className="text-sm">{annonce.prix} FCFA</div>
                  <Link href={`/annonce/${annonce.id}`} className="text-blue-600 underline text-sm">Voir</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
