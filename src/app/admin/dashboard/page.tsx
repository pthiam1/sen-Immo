"use client";

import { useEffect, useState } from "react";
import { Navbar } from "../../../../components/Navbar";
import Link from "next/link";
import { useRequireAuth, useRequireRole } from "../../../../hooks/useAuth";
import { toast } from "sonner"; 

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  image?: string | null;
};

type Annonce = {
  id: string;
  titre: string;
  prix: number;
  typeBien: string;
  statutPubli: string;
  photos: { url: string }[];
  agent?: { id: string; name: string; image?: string | null };
  createdAt: string;
};

export default function AdminDashboard() {
  const { isAuthenticated, isLoading: loadingAuth } = useRequireAuth();
  const { hasRole, isLoading: loadingRole } = useRequireRole("ADMIN");

  const [usersRecents, setUsersRecents] = useState<User[]>([]);
  const [annoncesRecentes, setAnnoncesRecentes] = useState<Annonce[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAnnonces: 0,
    totalQuestions: 0,
    annoncesPubliees: 0,
    annoncesBrouillon: 0,
  });
  const [loadingData, setLoadingData] = useState(true);

  const loading = loadingAuth || loadingRole;

  useEffect(() => {
    if (!isAuthenticated || !hasRole) return;

    const fetchData = async () => {
      try {
        const res = await fetch("/api/dashboard");
        const data = await res.json();

        setStats({
          totalUsers: data.totalUsers,
          totalAnnonces: data.totalAnnonces,
          totalQuestions: data.totalQuestions,
          annoncesPubliees: data.annoncesPubliees || 0,
          annoncesBrouillon: data.annoncesBrouillon || 0,
        });

        setAnnoncesRecentes(data.annoncesRecentes || []);
        setUsersRecents(data.usersRecents || []);
      } catch (error) {
        console.error("Erreur chargement dashboard:", error);
        toast.error("Erreur lors du chargement du tableau de bord");
      } finally {
        setLoadingData(false);
      }
    };

    fetchData();
  }, [isAuthenticated, hasRole]);

 const handleRoleChange = async (userId: string, newRole: string) => {
  try {
    // Toast de chargement
    // const loadingToast = toast.loading("Mise à jour du rôle en cours...");

    const res = await fetch(`/api/users/${userId}/role`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: newRole }),
    });

    // toast.dismiss(loadingToast); // ferme le toast de chargement

    if (res.ok) {
      setUsersRecents((prev) =>
        prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
      );

      // Toast de succès bien visible et plus long
      toast.success("Changement réussi !", {
        duration: 4000,
        style: {
          backgroundColor: "#16a34a", // vert Tailwind: green-600
          color: "white",
          fontWeight: "600",
          fontSize: "0.95rem",
        },
      });
    } else {
      const data = await res.json();
      toast.error(data.error || "Erreur lors de la mise à jour du rôle", {
        duration: 4000,
      });
    }
  } catch (error) {
    console.error("Erreur changement rôle:", error);
    toast.error("Une erreur est survenue lors du changement de rôle", {
      duration: 4000,
    });
  }
};


  if (loading || loadingData)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement du dashboard...</p>
        </div>
      </div>
    );

  if (!isAuthenticated || !hasRole)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-lg">
        Accès refusé
      </div>
    );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Dashboard Administrateur
            </h1>
            <p className="text-gray-600 mt-2">Vue d’ensemble de la plateforme</p>
          </div>
          <div className="flex gap-3 mt-4 sm:mt-0">
            <Link
              href="/admin/users"
              className="px-4 py-2 bg-white text-gray-700 font-medium rounded-lg border hover:bg-gray-50"
            >
              Gérer les utilisateurs
            </Link>
            <Link
              href="/admin/annonces"
              className="px-4 py-2 bg-white text-gray-700 font-medium rounded-lg border hover:bg-gray-50"
            >
              Voir les annonces
            </Link>
          </div>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Utilisateurs", value: stats.totalUsers, color: "blue" },
            { label: "Annonces", value: stats.totalAnnonces, color: "green" },
            { label: "Questions", value: stats.totalQuestions, color: "purple" },
            {
              label: "Publiées / Brouillons",
              value: `${stats.annoncesPubliees}/${stats.annoncesBrouillon}`,
              color: "orange",
            },
          ].map((s, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl shadow-lg p-6 border-l-4 border-${s.color}-500`}
            >
              <p className="text-sm font-medium text-gray-600">{s.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Sections principales */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Dernières annonces */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Dernières annonces</h2>
            </div>
            <div className="p-6 space-y-4">
              {annoncesRecentes.length === 0 ? (
                <p className="text-center text-gray-500">Aucune annonce récente</p>
              ) : (
                annoncesRecentes.map((a) => (
                  <div
                    key={a.id}
                    className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    {a.photos[0] && (
                      <img
                        src={a.photos[0].url}
                        alt="Annonce"
                        className="w-16 h-16 object-cover rounded-lg mr-4"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 truncate">{a.titre}</h3>
                      <div className="flex items-center text-sm text-gray-600 mt-1">
                        {a.agent?.image ? (
                          <img
                            src={a.agent.image}
                            alt={a.agent.name}
                            className="w-6 h-6 rounded-full object-cover border mr-2"
                          />
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-gray-300 text-xs text-white flex items-center justify-center mr-2">
                            {a.agent?.name?.[0]?.toUpperCase() || "A"}
                          </div>
                        )}
                        <span>{a.agent?.name || "Agent inconnu"}</span>
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {a.statutPubli === "PUBLIE" ? "Publié" : "Brouillon"} •{" "}
                        {new Date(a.createdAt).toLocaleDateString("fr-FR")}
                      </div>
                      <div className="text-lg font-bold text-green-600 mt-1">
                        {a.prix.toLocaleString("fr-FR")} FCFA
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Derniers utilisateurs */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Derniers utilisateurs</h2>
            </div>
            <div className="p-6 space-y-4">
              {usersRecents.length === 0 ? (
                <p className="text-center text-gray-500">Aucun utilisateur récent</p>
              ) : (
                usersRecents.map((u) => (
                  <div
                    key={u.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    <div className="flex items-center">
                      {u.image ? (
                        <img
                          src={u.image}
                          alt={u.name}
                          className="w-10 h-10 rounded-full object-cover border mr-3"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-indigo-500 text-white flex items-center justify-center font-semibold text-sm mr-3">
                          {u.name?.[0]?.toUpperCase() || "U"}
                        </div>
                      )}
                      <div>
                        <h4 className="font-semibold text-gray-900">{u.name}</h4>
                        <p className="text-sm text-gray-600">{u.email}</p>
                      </div>
                    </div>
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="USER">Utilisateur</option>
                      <option value="AGENT">Agent</option>
                      <option value="ADMIN">Admin</option>
                    </select>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
