// /app/agent/annonce/[id]/page.tsx
import { prisma } from "../../../lib/prisma";
import { Navbar } from "../../../../../components/Navbar";
import Link from "next/link";
import { authOptions } from "@/app/lib/auth";
import { redirect } from "next/navigation"; 
import { getServerSession } from "next-auth";


export default async function AnnoncePage({ params }: { params: { id: string } }) {
   const session = await getServerSession(authOptions);
      const agentId = session?.user?.id;
       if (!agentId || (session.user.role !== 'AGENT' && session.user.role !== 'ADMIN')) {
        redirect('/unauthorized');
      }
      
  const annonce = await prisma.annonce.findUnique({
    where: { id: Number(params.id) },
    include: { photos: true, agent: true },
  });

  if (!annonce) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Annonce introuvable</h2>
          <p className="text-gray-600 mb-6">L'annonce que vous recherchez n'existe pas.</p>
          <Link
            href="/agent/dashboard"
            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retour au dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Galerie photos */}
          {annonce.photos.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 p-6">
              <div className="lg:col-span-2">
                <img
                  src={annonce.photos[0].url}
                  alt="Photo principale"
                  className="w-full h-96 object-cover rounded-xl shadow-lg"
                />
              </div>
              {annonce.photos.slice(1).map((photo, index) => (
                <img
                  key={photo.id}
                  src={photo.url}
                  alt={`Photo ${index + 2}`}
                  className="w-full h-48 object-cover rounded-xl shadow-md"
                />
              ))}
            </div>
          )}

          {annonce.photos.length === 0 && (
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

            {/* Actions */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200">
              <Link
                href={`/agent/annonce/${annonce.id}/edit`}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Modifier l'annonce
              </Link>
              <Link
                href="/agent/dashboard"
                className="inline-flex items-center px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Retour au dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}