import { prisma } from "../../lib/prisma";
import { Navbar } from "../../../../components/Navbar";
import Link from "next/link";

export default async function AdminDashboard() {
  // Statistiques principales
  const totalUsers = await prisma.user.count();
  const totalAnnonces = await prisma.annonce.count();
  const totalQuestions = await prisma.question.count();

  // Dernières annonces
  const annoncesRecentes = await prisma.annonce.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: {
      agent: { select: { name: true } },
      photos: { take: 1 }
    }
  });

  // Derniers utilisateurs
  const usersRecents = await prisma.user.findMany({
    take: 5,
    orderBy: { id: "desc" },
    select: { name: true, email: true, role: true }
  });

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-8">Dashboard Administrateur</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-2xl font-bold">{totalUsers}</div>
            <div className="text-gray-500">Utilisateurs</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-2xl font-bold">{totalAnnonces}</div>
            <div className="text-gray-500">Annonces</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-2xl font-bold">{totalQuestions}</div>
            <div className="text-gray-500">Questions</div>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-4">Dernières annonces</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {annoncesRecentes.map((annonce) => (
              <div key={annonce.id} className="bg-white rounded shadow p-4 flex items-center">
                {annonce.photos[0] && (
                  <img src={annonce.photos[0].url} alt="photo" className="w-20 h-20 object-cover rounded mr-4" />
                )}
                <div>
                  <div className="font-bold">{annonce.titre}</div>
                  <div className="text-gray-500">{annonce.agent?.name}</div>
                  <div className="text-sm">{annonce.prix} FCFA</div>
                  <Link href={`/annonce/${annonce.id}`} className="text-blue-600 underline text-sm">Voir</Link>
                </div>
              </div>
            ))}
          </div>
        </div>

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
              {usersRecents.map((user, idx) => (
                <tr key={idx}>
                  <td className="py-2 px-4 border-b">{user.name}</td>
                  <td className="py-2 px-4 border-b">{user.email}</td>
                  <td className="py-2 px-4 border-b">{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
