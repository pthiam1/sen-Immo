"use client";

import { useEffect, useState } from "react";
import { Navbar } from "../../../../components/Navbar";
import Link from "next/link";
import { useRequireAuth, useRequireRole } from "../../../../hooks/useAuth";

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
  const { isAuthenticated, isLoading: loadingAuth } = useRequireAuth();
  const { hasRole, isLoading: loadingRole } = useRequireRole("ADMIN");
  const loadingAccess = loadingAuth || loadingRole;
    const [annonces, setAnnonces] = useState<Annonce[]>([]);
  const [loadingData, setLoadingData] = useState(true);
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
      setLoadingData(false);
    }
  };

  if (loadingAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Chargement...</p>
      </div>
    );
  }

  if (!isAuthenticated || !hasRole) {
    return null;
  }


  const handleDeleteAnnonce = async (annonceId: string, annonceTitre: string) => {
    if (!confirm(`Voulez-vous supprimer "${annonceTitre}" ?`)) return;

    try {
      await fetch(`/api/agent/annonces/${annonceId}`, {
        method: "DELETE",
      });

      setAnnonces(prev => prev.filter(a => a.id !== annonceId));
    } catch {
      alert("Erreur lors de la suppression");
    }
  };
const handleStatutChange = async (annonceId: string, newStatut: string) => {
  try {
    const res = await fetch(`/api/agent/annonces/${annonceId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ statutPubli: newStatut }),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.error || "Erreur lors du changement de statut");
      return;
    }
    setAnnonces(prev =>
      prev.map(a =>
        a.id === annonceId ? { ...a, statutPubli: newStatut } : a
      )
    );

    alert(`Annonce mise à jour : ${data.message}`);
  } catch (error) {
    alert("Erreur réseau lors du changement de statut");
  }
};

  const filteredAnnonces = annonces.filter(a => {
    const searchMatch =
      a.titre?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const typeMatch = typeFilter === "TOUS" || a.typeBien === typeFilter;
    const statutMatch = statutFilter === "TOUS" || a.statutPubli === statutFilter;
    return searchMatch && typeMatch && statutMatch;
  });

  if (loadingData) {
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

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Rechercher</label>
              <input
                type="text"
                placeholder="Titre ou description..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Type</label>
              <select
                value={typeFilter}
                onChange={e => setTypeFilter(e.target.value)}
                className="w-full border rounded-lg px-4 py-2"
              >
                <option value="TOUS">Tous</option>
                <option value="VENTE">Vente</option>
                <option value="LOCATION">Location</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Statut</label>
              <select
                value={statutFilter}
                onChange={e => setStatutFilter(e.target.value)}
                className="w-full border rounded-lg px-4 py-2"
              >
                <option value="TOUS">Tous</option>
                <option value="PUBLIE">Publié</option>
                <option value="BROUILLON">Brouillon</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">
              Liste des annonces ({filteredAnnonces.length})
            </h2>
          </div>

          <div className="p-6">
            {filteredAnnonces.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <p>Aucune annonce trouvée</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredAnnonces.map(a => (
                  <div key={a.id} className="p-6 border rounded-2xl hover:shadow-lg transition-shadow">

                    <div className="flex flex-col lg:flex-row gap-6">

                      {a.photos[0] && (
                        <img
                          src={a.photos[0].url}
                          className="w-32 h-32 object-cover rounded-xl"
                          alt="Annonce"
                        />
                      )}

                      <div className="flex-1">
                        <div className="flex flex-col lg:flex-row justify-between mb-3">
                          <h3 className="text-xl font-semibold">{a.titre}</h3>

                          <span className="text-lg font-bold text-blue-600">
                            {a.prix.toLocaleString()} FCFA
                          </span>
                        </div>

                        <p className="text-gray-600 mb-2">{a.description}</p>

                        <div className="flex gap-2 mb-4">
                          <span className="badge bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                            {a.typeBien}
                          </span>

                          <span className={`px-3 py-1 rounded-full ${
                            a.statutPubli === "PUBLIE"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}>
                            {a.statutPubli}
                          </span>

                          <span className={`px-3 py-1 rounded-full ${
                            a.statutBien === "DISPONIBLE"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }`}>
                            {a.statutBien}
                          </span>
                        </div>

                        <div className="text-sm text-gray-500 mb-4">
                          Agent: {a.agent.name} • Créée le{" "}
                          {new Date(a.createdAt).toLocaleDateString("fr-FR")}
                        </div>

                        <div className="flex gap-3 pt-3 border-t">
                          <select
                            value={a.statutPubli}
                            onChange={e => handleStatutChange(a.id, e.target.value)}
                            className="border px-3 py-2 rounded-lg"
                          >
                            <option value="BROUILLON">Brouillon</option>
                            <option value="PUBLIE">Publié</option>
                          </select>

                          <button
                            onClick={() => handleDeleteAnnonce(a.id, a.titre)}
                            className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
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

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">

          <div className="bg-white p-6 text-center rounded-2xl shadow-lg">
            <div className="text-2xl font-bold text-blue-600">
              {annonces.filter(a => a.typeBien === "VENTE").length}
            </div>
            <div className="text-gray-600">En vente</div>
          </div>

          <div className="bg-white p-6 text-center rounded-2xl shadow-lg">
            <div className="text-2xl font-bold text-purple-600">
              {annonces.filter(a => a.typeBien === "LOCATION").length}
            </div>
            <div className="text-gray-600">En location</div>
          </div>

          <div className="bg-white p-6 text-center rounded-2xl shadow-lg">
            <div className="text-2xl font-bold text-green-600">
              {annonces.filter(a => a.statutPubli === "PUBLIE").length}
            </div>
            <div className="text-gray-600">Publiées</div>
          </div>

          <div className="bg-white p-6 text-center rounded-2xl shadow-lg">
            <div className="text-2xl font-bold text-yellow-600">
              {annonces.filter(a => a.statutPubli === "BROUILLON").length}
            </div>
            <div className="text-gray-600">Brouillons</div>
          </div>

        </div>

      </div>
    </div>
  );
}
