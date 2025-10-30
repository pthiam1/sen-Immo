"use client";

import { useEffect, useState } from "react";
import { Navbar } from "../../../../components/Navbar";
import Link from "next/link";
import { useRequireAuth, useRequireRole } from "../../../../hooks/useAuth";
import { toast } from "sonner"; // ✅ Ajouté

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
      toast.error("Erreur lors du chargement des annonces");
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

  if (!isAuthenticated || !hasRole) return null;

  // ✅ Suppression avec toast
  const handleDeleteAnnonce = async (annonceId: string, annonceTitre: string) => {
    if (!confirm(`Voulez-vous supprimer "${annonceTitre}" ?`)) return;

    const toastId = toast.loading("Suppression en cours...");

    try {
      const res = await fetch(`/api/agent/annonces/${annonceId}`, {
        method: "DELETE",
      });

      toast.dismiss(toastId);

      if (res.ok) {
        setAnnonces((prev) => prev.filter((a) => a.id !== annonceId));
        toast.success("Annonce supprimée avec succès !", {
          duration: 4000,
          style: {
            backgroundColor: "#16a34a",
            color: "white",
            fontWeight: "600",
          },
        });
      } else {
        toast.error("Erreur lors de la suppression", {
          duration: 4000,
        });
      }
    } catch {
      toast.dismiss(toastId);
      toast.error("Erreur réseau lors de la suppression", {
        duration: 4000,
      });
    }
  };

  // Changement de statut avec toast
  const handleStatutChange = async (annonceId: string, newStatut: string) => {
    const toastId = toast.loading("Mise à jour du statut...");

    try {
      const res = await fetch(`/api/agent/annonces/${annonceId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ statutPubli: newStatut }),
      });
      const data = await res.json();

      toast.dismiss(toastId);

      if (!res.ok) {
        toast.error(data.error || "Erreur lors du changement de statut", {
          duration: 4000,
        });
        return;
      }

      setAnnonces((prev) =>
        prev.map((a) =>
          a.id === annonceId ? { ...a, statutPubli: newStatut } : a
        )
      );

      toast.success("Statut mis à jour avec succès !", {
        duration: 4000,
        style: {
          backgroundColor: "#16a34a",
          color: "white",
          fontWeight: "600",
        },
      });
    } catch (error) {
      toast.dismiss(toastId);
      toast.error("Erreur réseau lors du changement de statut", {
        duration: 4000,
      });
    }
  };

  const filteredAnnonces = annonces.filter((a) => {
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
    <div className="min-h-screen bg-white">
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

        {/* Filtres */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Rechercher</label>
              <input
                type="text"
                placeholder="Titre ou description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Type</label>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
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
                onChange={(e) => setStatutFilter(e.target.value)}
                className="w-full border rounded-lg px-4 py-2"
              >
                <option value="TOUS">Tous</option>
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
              <div className="py-12 text-center text-gray-500">
                <p>Aucune annonce trouvée</p>
              </div>
            ) : (
              <div className="space-y-6">
                {filteredAnnonces.map((a) => (
                  <div
                    key={a.id}
                    className="p-6 border rounded-2xl hover:shadow-lg transition-shadow"
                  >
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

                          <span
                            className={`px-3 py-1 rounded-full ${
                              a.statutPubli === "PUBLIE"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {a.statutPubli}
                          </span>

                          <span
                            className={`px-3 py-1 rounded-full ${
                              a.statutBien === "DISPONIBLE"
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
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
                            onChange={(e) =>
                              handleStatutChange(a.id, e.target.value)
                            }
                            className="border px-3 py-2 rounded-lg"
                          >
                            <option value="BROUILLON">Brouillon</option>
                            <option value="PUBLIE">Publié</option>
                          </select>
                          <Link
                            href={`/annonces/${a.id}`}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                          >
                            Voir
                          </Link>

                          <button
                            onClick={() =>
                              handleDeleteAnnonce(a.id, a.titre)
                            }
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
      </div>
    </div>
  );
}
