import { Navbar } from "../../components/Navbar";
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