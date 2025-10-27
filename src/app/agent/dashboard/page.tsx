// /app/agent/dashboard/page.tsx
import { prisma } from "@/app/lib/prisma";
import { Navbar } from "../../../../components/Navbar";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import Link from "next/link";
import AgentAnnoncesList from "../../../../components/AgentAnnoncesList";
import { redirect } from "next/navigation"; 

export default async function AgentDashboard() {
  const session = await getServerSession(authOptions);
  const agentId = session?.user?.id;
   if (!agentId || (session.user.role !== 'AGENT' && session.user.role !== 'ADMIN')) {
    redirect('/unauthorized');
  }

  if (!agentId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Accès refusé</h2>
          <p className="text-gray-600 mb-6">Vous devez être connecté pour accéder au dashboard.</p>
          <Link
            href="/auth/signin"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Se connecter
          </Link>
        </div>
      </div>
    );
  }

  const annonces = await prisma.annonce.findMany({
    where: { agentId },
    orderBy: { createdAt: "desc" },
    include: { photos: { take: 1 } },
  });

  const totalAnnonces = annonces.length;
  const totalValeur = annonces.reduce((sum, a) => sum + a.prix, 0);
  const annoncesLocation = annonces.filter((a) => a.typeBien === "LOCATION").length;
  const annoncesVente = annonces.filter((a) => a.typeBien === "VENTE").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
            <p className="text-gray-600 mt-2">Gérez vos annonces immobilières</p>
          </div>
          <Link
            href="/agent/annonce/nouvelle"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl mt-4 sm:mt-0"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Nouvelle Annonce
          </Link>
        </div>
{/* Statistiques */}
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-500">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">Total Annonces</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{totalAnnonces}</p>
      </div>
      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      </div>
    </div>
  </div>

  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-500">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">En Location</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{annoncesLocation}</p>
      </div>
      <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </div>
    </div>
  </div>

  <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-orange-500">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-600">En Vente</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{annoncesVente}</p>
      </div>
      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
        <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      </div>
    </div>
  </div>
</div>
        {/* Liste des annonces */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Mes Annonces</h2>
          </div>
          <div className="p-6">
            <AgentAnnoncesList annonces={annonces} />
          </div>
        </div>
      </div>
    </div>
  );
}