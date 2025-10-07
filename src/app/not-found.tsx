import Link from 'next/link'
import Image from 'next/image'

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-green-800 via-yellow-600 to-red-800 flex items-center justify-center px-4 text-gray-100">
      <div className="text-center">
        {/* Logo SEnIMMO */}
        <div className="flex justify-center mb-8">
          <Image
            src="/SENIMMO.png"
            alt="SEnIMMO Logo"
            width={200}
            height={80}
            className="h-20 w-auto drop-shadow-lg"
          />
        </div>

        <div className="bg-black/40 backdrop-blur-md rounded-3xl p-12 max-w-lg mx-auto shadow-2xl border border-white/20">
          <div className="text-8xl mb-6">🏠</div>
          <h1 className="text-6xl font-extrabold mb-2 text-white drop-shadow-lg">404</h1>
          <h2 className="text-2xl font-semibold mb-6 text-yellow-300 drop-shadow-sm">
            Page introuvable
          </h2>
          <p className="text-lg mb-8 text-gray-100 leading-relaxed">
            Désolé, cette page n'existe pas sur <span className="font-semibold text-white">SEnIMMO</span>.<br />
            Peut-être s'agit-il d'un bien qui a déjà été vendu ?
          </p>

          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block bg-green-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              🏡 Retour à l'accueil
            </Link>
            <br />
            <Link
              href="/annonces"
              className="inline-block bg-yellow-400 text-gray-900 px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              🔍 Voir les annonces
            </Link>
          </div>
        </div>

        {/* Décorations animées */}
        <div className="absolute top-10 left-10 text-white opacity-30 text-6xl animate-pulse">🌟</div>
        <div className="absolute bottom-10 right-10 text-white opacity-30 text-6xl animate-pulse">🏛️</div>
        <div className="absolute top-20 right-20 text-white opacity-20 text-4xl animate-bounce">🌴</div>
        <div className="absolute bottom-20 left-20 text-white opacity-20 text-4xl animate-bounce">🌆</div>
      </div>
    </div>
  )
}
