"use client";

import { useEffect, useState } from "react";
import { Navbar } from "../../../../components/Navbar";
import Link from "next/link";

type User = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type Annonce = {
  id: string;
  titre: string;
  prix: number;
  photos: { url: string }[];
  agent?: { name: string };
};

export default function AdminDashboard() {
  const [usersRecents, setUsersRecents] = useState<User[]>([]);
  const [annoncesRecentes, setAnnoncesRecentes] = useState<Annonce[]>([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAnnonces: 0,
    totalQuestions: 0,
  });

  // Charger les données du dashboard
  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((data) => {
        setStats({
          totalUsers: data.totalUsers,
          totalAnnonces: data.totalAnnonces,
          totalQuestions: data.totalQuestions,
        });
        setAnnoncesRecentes(data.annoncesRecentes);
        setUsersRecents(data.usersRecents);
      });
  }, []);

  // Changer le rôle d’un utilisateur
  const handleRoleChange = async (userId: string, newRole: string) => {
    await fetch(`/api/users/${userId}/role`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: newRole }),
    });

    // Met à jour localement l’état
    setUsersRecents((prev) =>
      prev.map((u: any) =>
        u.id === userId ? { ...u, role: newRole } : u
      )
    );
  };

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8">Dashboard Administrateur</h1>

        {/* Statistiques principales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <div className="text-gray-500">Utilisateurs</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-2xl font-bold">{stats.totalAnnonces}</div>
            <div className="text-gray-500">Annonces</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-2xl font-bold">{stats.totalQuestions}</div>
            <div className="text-gray-500">Questions</div>
          </div>
        </div>

        {/* Dernières annonces */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Dernières annonces</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {annoncesRecentes.map((annonce: any) => (
              <div
                key={annonce.id}
                className="bg-white rounded shadow p-4 flex items-center"
              >
                {annonce.photos[0] && (
                  <img
                    src={annonce.photos[0].url}
                    alt="photo"
                    className="w-20 h-20 object-cover rounded mr-4"
                  />
                )}
                <div>
                  <div className="font-bold">{annonce.titre}</div>
                  <div className="text-gray-500">{annonce.agent?.name}</div>
                  <div className="text-sm">{annonce.prix} FCFA</div>
                  <Link
                    href={`/annonce/${annonce.id}`}
                    className="text-blue-600 underline text-sm"
                  >
                    Voir
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Derniers utilisateurs */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Derniers utilisateurs inscrits</h2>
          <table className="min-w-full bg-white rounded shadow">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b">Nom</th>
                <th className="py-2 px-4 border-b">Email</th>
                <th className="py-2 px-4 border-b">Rôle</th>
              </tr>
            </thead>
            <tbody>
              {usersRecents.map((user: any, idx: number) => (
                <tr key={idx}>
                  <td className="py-2 px-4 border-b">{user.name}</td>
                  <td className="py-2 px-4 border-b">{user.email}</td>
                  <td className="py-2 px-4 border-b">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      className="border rounded p-1 bg-gray-50"
                    >
                      <option value="USER">USER</option>
                      <option value="AGENT">AGENT</option>
                      <option value="ADMIN">ADMIN</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
