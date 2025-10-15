import { prisma } from "../../lib/prisma";
import { Navbar } from "../../../../components/Navbar";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth";
import Link from "next/link";

export default async function AgentDashboard() {
  const session = await getServerSession(authOptions);
  const agentId = session?.user?.id;

  if (!agentId) {
    return (
      <div className="p-10 text-center text-red-600">
        Vous devez être connecté pour accéder au dashboard.
      </div>
    );
  }

  // Récupération des données de l'agent
  const annonces = await prisma.annonce.findMany({
    where: { agentId },
    orderBy: { createdAt: "desc" },
    include: { photos: { take: 1 } },
  });

  const totalAnnonces = annonces.length;
  const totalValeur = annonces.reduce((sum, a) => sum + a.prix, 0);

  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8">Dashboard Agent</h1>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-2xl font-bold">{totalAnnonces}</div>
            <div className="text-gray-500">Annonces publiées</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-2xl font-bold">{totalValeur.toLocaleString()} FCFA</div>
            <div className="text-gray-500">Valeur totale</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-2xl font-bold">
              {annonces.filter((a) => a.typeBien === "LOCATION").length}
            </div>
            <div className="text-gray-500">En location</div>
          </div>
        </div>

        {/* Bouton d’ajout */}
        <div className="flex justify-end mb-6">
          <Link
            href="/agent/annonce/nouvelle"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            + Ajouter une annonce
          </Link>
        </div>

        {/* Liste des annonces */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Mes annonces</h2>
          {annonces.length === 0 ? (
            <div className="text-gray-500 text-center py-10">
              Vous n’avez encore créé aucune annonce.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {annonces.map((annonce) => (
                <div key={annonce.id} className="bg-white rounded shadow p-4 flex items-center">
                  {annonce.photos[0] && (
                    <img
                      src={annonce.photos[0].url}
                      alt="photo"
                      className="w-20 h-20 object-cover rounded mr-4"
                    />
                  )}
                  <div className="flex-1">
                    <div className="font-bold">{annonce.titre}</div>
                    <div className="text-gray-500 text-sm">{annonce.description}</div>
                    <div className="text-sm mt-1">{annonce.prix} FCFA</div>
                    <div className="flex gap-2 mt-2">
                      <Link
                        href={`/agent/annonce/${annonce.id}/edit`}
                        className="text-blue-600 underline text-sm"
                      >
                        Modifier
                      </Link>
                      <Link
                        href={`/agent/annonce/${annonce.id}`}
                        className="text-green-600 underline text-sm"
                      >
                        Voir
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
