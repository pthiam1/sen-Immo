import { Navbar } from "../../components/Navbar";
import { DiapoImages } from "../../components/DiapoImages";
import { prisma } from "./lib/prisma";
import Link from "next/link";
import Image from "next/image";

export default async function Home() {
  // Récupérer quelques annonces publiées pour l'aperçu
  const annoncesRecentes = await prisma.annonce.findMany({
    where: {
      statutPubli: 'PUBLIE'
    },
    take: 6,
    orderBy: {
      createdAt: 'desc'
    },
    include: {
      photos: {
        take: 1
      },
      agent: {
        select: {
          name: true
        }
      }
    }
  })

  const statsAnnonces = await prisma.annonce.groupBy({
    by: ['typeBien'],
    where: {
      statutPubli: 'PUBLIE',
      statutBien: 'DISPONIBLE'
    },
    _count: true
  })

  const totalAnnonces = await prisma.annonce.count({
    where: {
      statutPubli: 'PUBLIE',
      statutBien: 'DISPONIBLE'
    }
  })

  return (
    <>
      <Navbar />
      
     

      {/* Présentation */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Qui sommes-nous ?</h2>
              <p className="text-gray-700 mb-4">
                SEnIMMO est la plateforme dédiée à l'immobilier au Sénégal. Nous mettons en relation
                acheteurs, locataires et agents locaux pour simplifier la recherche et la publication
                d'annonces. Trouvez votre prochain logement ou publiez une annonce en quelques clics.
              </p>

              <div className="flex items-center space-x-4 mt-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <span className="text-green-600 font-bold">{totalAnnonces}</span>
                  <div className="text-sm text-gray-500">Annonces actives</div>
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="text-gray-700 font-medium">{statsAnnonces.length}</div>
                  <div className="text-sm text-gray-500">Types de biens</div>
                </div>
              </div>
            </div>

            {/* Diaporama d'images */}
            <div className="rounded-lg overflow-hidden shadow-md relative w-full h-64">
            <DiapoImages
              images={[
                "/images/home1.jpg",
                "/images/home2.jpg",
                "/images/home3.jpg"
              ]}
              alt="Images immobilières"
              interval={5000}
            />
            </div>
          </div>
        </div>
      </section>

      {/* Annonces récentes */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-semibold text-gray-900">Annonces récentes</h3>
            <Link href="/annonces" className="text-indigo-600 hover:underline">Voir toutes les annonces</Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {annoncesRecentes.map((annonce) => {
              const photo = annonce.photos?.[0]?.url || '/file.svg'
              return (
                <Link
                  key={annonce.id}
                  href={`/annonces/${annonce.id}`}
                  className="block bg-white rounded-lg overflow-hidden shadow hover:shadow-md transition"
                >
                  <div className="w-full h-48 relative">
                    <Image
                      src={photo}
                      alt={annonce.titre || 'Annonce'}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4">
                    <h4 className="text-lg font-semibold text-gray-900">{annonce.titre}</h4>
                    <p className="text-sm text-gray-600 mt-1 truncate">{annonce.description}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="text-sm text-gray-700 font-medium">{annonce.typeBien}</div>
                      <div className="text-indigo-600 font-bold">{annonce.prix.toLocaleString('fr-FR')} CFA</div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

       {/* Hero Section avec couleurs du Sénégal */}
      <div className="relative bg-gradient-to-br from-green-600 via-yellow-500 to-red-600 overflow-hidden">
        {/* Overlay pour améliorer la lisibilité */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center text-white">
            {/* Logo SEnIMMO */}
            <div className="flex justify-center mb-8">
              <Image
                src="/SENIMMO.png"
                alt="SEnIMMO Logo"
                width={200}
                height={80}
                className="h-20 w-auto"
                priority
              />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-shadow-lg">
              🏠 Bienvenue sur SEnIMMO
            </h1>
         
            {/* Copyright */}
            <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
              <div className="text-gray-400 text-sm mb-4 md:mb-0">
                © 2024 SEnIMMO - L'immobilier sénégalais en ligne. Tous droits réservés.
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <span>Développé Par Papa THIAM & Mamadou Lamine KEBE</span>
                <span>•</span>
                <span>Next.js & Prisma</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}