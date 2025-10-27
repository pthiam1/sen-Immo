"use client";

import { useEffect, useState } from "react";
import { Navbar } from "../../../../components/Navbar";
import Link from "next/link";
import { useRequireRole } from "../../../../hooks/useAuth"; 

type Annonce = {
  id: string;
  titre: string;
  description: string;
  prix: number;
  typeBien: string;
  statutPubli: string;
  statutBien: string;
  dateDispo: string;
  createdAt: string;
  photos: { url: string }[];
  agent: {
    id: string;
    name: string;
    email: string;
  };
};

export default function AnnoncesManagement() {
      useRequireRole('ADMIN');
  const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("TOUS");
  const [statutFilter, setStatutFilter] = useState("TOUS");

  useEffect(() => {
    fetchAnnonces();
  }, []);

  const fetchAnnonces = async () => {
    try {
      const res = await fetch("/api/admin/annonces");
      const data = await res.json();
      setAnnonces(data.annonces || []);
    } catch (error) {
      console.error("Erreur chargement annonces:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAnnonce = async (annonceId: string, annonceTitre: string) => {
    if (!confirm(`Êtes-vous sûr de vouloir supprimer l'annonce "${annonceTitre}" ?`)) return;
    
    try {
      await fetch(`/api/admin/annonces/${annonceId}`, {
        method: "DELETE",
      });
      
      setAnnonces(prev => prev.filter(annonce => annonce.id !== annonceId));
    } catch (error) {
      alert("Erreur lors de la suppression");
    }
  };

  const handleStatutChange = async (annonceId: string, newStatut: string) => {
    try {
      await fetch(`/api/admin/annonces/${annonceId}/statut`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ statutPubli: newStatut }),
      });
      
      setAnnonces(prev => prev.map(annonce => 
        annonce.id === annonceId ? { ...annonce, statutPubli: newStatut } : annonce
      ));
    } catch (error) {
      alert("Erreur lors du changement de statut");
    }
  };

  const filteredAnnonces = annonces.filter(annonce => {
    const matchesSearch = annonce.titre?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         annonce.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "TOUS" || annonce.typeBien === typeFilter;
    const matchesStatut = statutFilter === "TOUS" || annonce.statutPubli === statutFilter;
    return matchesSearch && matchesType && matchesStatut;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des annonces...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Gestion des Annonces</h1>
            <p className="text-gray-600 mt-2">{annonces.length} annonce(s) sur la plateforme</p>
          </div>
          <Link
            href="/admin/dashboard"
            className="inline-flex items-center px-4 py-2 bg-white text-gray-700 font-medium rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors mt-4 sm:mt-0"
          >
            ← Retour au dashboard
          </Link>
        </div>

        {/* Filtres et recherche */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Rechercher</label>
              <input
                type="text"
                placeholder="Titre ou description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type de bien</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="TOUS">Tous les types</option>
                <option value="VENTE">Vente</option>
                <option value="LOCATION">Location</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Statut</label>
              <select
                value={statutFilter}
                onChange={(e) => setStatutFilter(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="TOUS">Tous les statuts</option>
                <option value="PUBLIE">Publié</option>
                <option value="BROUILLON">Brouillon</option>
              </select>
            </div>
          </div>
        </div>

        {/* Liste des annonces */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Liste des annonces ({filteredAnnonces.length})
            </h2>
          </div>
          
          <div className="p-6">
            {filteredAnnonces.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <p>Aucune annonce trouvée</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredAnnonces.map((annonce) => (
                  <div key={annonce.id} className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex flex-col lg:flex-row gap-6">
                      {/* Photo */}
                      {annonce.photos[0] && (
                        <div className="flex-shrink-0">
                          <img
                            src={annonce.photos[0].url}
                            alt={annonce.titre}
                            className="w-32 h-32 object-cover rounded-xl"
                          />
                        </div>
                      )}
                      
                      {/* Contenu */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                              {annonce.titre}
                            </h3>
                            <div className="flex flex-wrap gap-2 mb-3">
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
                              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                annonce.statutBien === 'DISPONIBLE' 
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-200' 
                                  : 'bg-red-100 text-red-800 border border-red-200'
                              }`}>
                                {annonce.statutBien === 'DISPONIBLE' ? 'Disponible' : 'Vendu/Loué'}
                              </span>
                            </div>
                          </div>
                          
                          <div className="text-2xl font-bold text-blue-600 mb-4 lg:mb-0">
                            {annonce.prix.toLocaleString()} FCFA
                          </div>
                        </div>

                        <p className="text-gray-600 mb-4 line-clamp-2">
                          {annonce.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 mb-4">
                          <div className="flex items-center">
                            <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span>Agent: <strong>{annonce.agent.name}</strong></span>
                          </div>
                          <div className="flex items-center">
                            <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>Disponible le: {new Date(annonce.dateDispo).toLocaleDateString('fr-FR')}</span>
                          </div>
                          <div className="flex items-center">
                            <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>Créée le: {new Date(annonce.createdAt).toLocaleDateString('fr-FR')}</span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
                          <select
                            value={annonce.statutPubli}
                            onChange={(e) => handleStatutChange(annonce.id, e.target.value)}
                            className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="BROUILLON">Brouillon</option>
                            <option value="PUBLIE">Publié</option>
                          </select>
                          
                          {/* <Link
                            href={`/annonce/${annonce.id}`}
                            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            Voir l'annonce
                          </Link>
                          
                          <Link
                            href={`/agent/annonce/${annonce.id}/edit`}
                            className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
                          >
                            Modifier
                          </Link> */}
                          
                          <button
                            onClick={() => handleDeleteAnnonce(annonce.id, annonce.titre)}
                            className="inline-flex items-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors"
                          >
                            Supprimer
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Statistiques rapides */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {annonces.filter(a => a.typeBien === 'VENTE').length}
            </div>
            <div className="text-gray-600">En vente</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {annonces.filter(a => a.typeBien === 'LOCATION').length}
            </div>
            <div className="text-gray-600">En location</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-2xl font-bold text-green-600">
              {annonces.filter(a => a.statutPubli === 'PUBLIE').length}
            </div>
            <div className="text-gray-600">Publiées</div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {annonces.filter(a => a.statutPubli === 'BROUILLON').length}
            </div>
            <div className="text-gray-600">Brouillons</div>
          </div>
        </div>
      </div>
    </div>
  );
}