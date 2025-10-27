// components/AgentAnnoncesList.tsx
'use client'

import Link from 'next/link'
import DeleteButton from './DeleteButton'

export default function AgentAnnoncesList({ annonces }: { annonces: any[] }) {
  if (annonces.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">Aucune annonce</h3>
        <p className="text-gray-500 mb-6">Vous n'avez pas encore créé d'annonce.</p>
        <Link
          href="/agent/annonce/nouvelle"
          className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          Créer votre première annonce
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {annonces.map((annonce) => (
        <div key={annonce.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
          {annonce.photos[0] && (
            <div className="relative h-48 overflow-hidden">
              <img
                src={annonce.photos[0].url}
                alt="photo"
                className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
              />
              <div className="absolute top-3 left-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  annonce.statutPubli === 'PUBLIE' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {annonce.statutPubli === 'PUBLIE' ? 'Publié' : 'Brouillon'}
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  annonce.typeBien === 'VENTE' 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-purple-100 text-purple-800'
                }`}>
                  {annonce.typeBien === 'VENTE' ? 'À Vendre' : 'À Louer'}
                </span>
              </div>
            </div>
          )}
          
          <div className="p-6">
            <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">{annonce.titre}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{annonce.description}</p>
            
            <div className="flex items-center justify-between mb-4">
              <div className="text-2xl font-bold text-blue-600">{annonce.prix.toLocaleString()} FCFA</div>
              <div className="flex items-center text-sm text-gray-500">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {new Date(annonce.dateDispo).toLocaleDateString()}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex gap-3">
                <Link
                  href={`/agent/annonce/${annonce.id}/edit`}
                  className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-600 font-medium rounded-lg hover:bg-blue-100 transition-colors text-sm"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  Modifier
                </Link>
                <Link
                  href={`/agent/annonce/${annonce.id}`}
                  className="inline-flex items-center px-4 py-2 bg-green-50 text-green-600 font-medium rounded-lg hover:bg-green-100 transition-colors text-sm"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  Voir
                </Link>
              </div>
              <DeleteButton id={annonce.id} />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}