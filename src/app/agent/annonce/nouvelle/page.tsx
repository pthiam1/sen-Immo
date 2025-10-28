// /app/agent/annonce/nouvelle/page.tsx
import { Navbar } from "../../../../../components/Navbar";
import AnnonceForm from "../../../../../components/AnnonceForm";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation"; 


export default async function Page() {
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Connexion requise</h2>
          <p className="text-gray-600 mb-6">Vous devez être connecté pour créer une annonce.</p>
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8">
            <Link
              href="/agent/dashboard"
              className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Retour au dashboard
            </Link>
            <h1 className="text-3xl font-bold text-white">Créer une nouvelle annonce</h1>
            <p className="text-blue-100 mt-2">Remplissez les informations de votre propriété</p>
          </div>
          
          <div className="p-6">
            <AnnonceForm action="create" />
          </div>
        </div>
      </div>
    </div>
  );
}