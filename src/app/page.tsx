import { Navbar } from "../../components/Navbar";
import { DiapoImages } from "../../components/DiapoImages";
import { prisma } from "./lib/prisma";
import Link from "next/link";
import Image from "next/image";

export default async function Home() {
  const annoncesRecentes = await prisma.annonce.findMany({
    where: { statutPubli: "PUBLIE" },
    take: 6,
    orderBy: { createdAt: "desc" },
    include: { photos: { take: 1 }, agent: { select: { name: true } } },
  });

  const statsAnnonces = await prisma.annonce.groupBy({
    by: ["typeBien"],
    where: { statutPubli: "PUBLIE", statutBien: "DISPONIBLE" },
    _count: true,
  });

  const totalAnnonces = await prisma.annonce.count({
    where: { statutPubli: "PUBLIE", statutBien: "DISPONIBLE" },
  });

  return (
    <>
      <Navbar />

      {/* 🌅 HERO SECTION */}
      <section className="relative bg-gradient-to-br from-green-600 via-yellow-400 to-red-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="flex justify-center mb-8">
            <Image
              src="/SENIMMO.png"
              alt="Logo SEnIMMO"
              width={200}
              height={80}
              className="h-20 w-auto drop-shadow-lg"
            />
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            🏡 Bienvenue sur <span className="text-yellow-300">SEnIMMO</span>
          </h1>

          <p className="text-lg max-w-2xl mx-auto mb-10 text-gray-100 leading-relaxed">
            La plateforme qui révolutionne l’immobilier au Sénégal. Trouvez, vendez ou louez
            facilement vos biens avec nos agents certifiés.
          </p>

          <Link
            href="/annonces"
            className="inline-block bg-white text-gray-900 font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 hover:bg-yellow-100 transition-transform"
          >
            Voir les annonces disponibles
          </Link>
        </div>
      </section>

      {/* 🌍 SECTION QUI SOMMES-NOUS */}
      <section className="bg-white py-20 relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
              À propos de <span className="text-green-600">SEnIMMO</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              SEnIMMO est la première plateforme immobilière moderne dédiée au Sénégal 🇸🇳. 
              Nous connectons acheteurs, locataires et agents locaux à travers une expérience fluide et intuitive.
            </p>

            <div className="flex space-x-6 mt-6">
              <div className="bg-green-100 text-green-700 rounded-xl p-5 text-center shadow">
                <div className="text-2xl font-extrabold">{totalAnnonces}</div>
                <div className="text-sm">Annonces actives</div>
              </div>

              <div className="bg-yellow-100 text-yellow-700 rounded-xl p-5 text-center shadow">
                <div className="text-2xl font-extrabold">{statsAnnonces.length}</div>
                <div className="text-sm">Types de biens</div>
              </div>
            </div>

            <Link
              href="/agent/annonce/nouvelle"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-3 rounded-lg mt-8 shadow-md hover:shadow-xl transition"
            >
              Publier une annonce
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <DiapoImages
              images={["/images/home1.jpg", "/images/home2.jpg", "/images/home3.jpg"]}
              alt="Biens immobiliers au Sénégal"
              interval={5000}
            />
          </div>
        </div>
      </section>

      {/* 🏠 ANNONCES RÉCENTES */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900">🏡 Annonces récentes</h3>
            <Link
              href="/annonces"
              className="text-blue-600 font-medium hover:underline hover:text-blue-700"
            >
              Voir toutes
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {annoncesRecentes.map((annonce) => {
              const photo = annonce.photos?.[0]?.url || "/file.svg";
              return (
                <Link
                  key={annonce.id}
                  href={`/annonces/${annonce.id}`}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-1"
                >
                  <div className="w-full h-56 relative overflow-hidden">
                    <Image
                      src={photo}
                      alt={annonce.titre || "Annonce"}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5">
                    <h4 className="text-lg font-semibold text-gray-900 group-hover:text-green-600">
                      {annonce.titre}
                    </h4>
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                      {annonce.description}
                    </p>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-sm text-gray-500">{annonce.typeBien}</span>
                      <span className="text-green-600 font-bold">
                        {annonce.prix.toLocaleString("fr-FR")} CFA
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 🌈 FOOTER COLORÉ */}
      <footer className="bg-gradient-to-r from-green-600 via-yellow-500 to-red-600 text-white py-10">
        <div className="max-w-7xl mx-auto px-6 text-center space-y-4">
          <h4 className="text-2xl font-bold">SEnIMMO</h4>
          <p className="text-gray-100 text-sm max-w-xl mx-auto">
            Simplifiez votre expérience immobilière au Sénégal. Trouvez votre futur logement ou
            publiez votre bien dès aujourd’hui.
          </p>
          <div className="text-sm text-gray-200 border-t border-white/20 pt-4">
            © 2025 SEnIMMO — Conçu par <span className="font-semibold">Papa THIAM</span> &{" "}
            <span className="font-semibold">Mamadou Lamine KEBE</span>
          </div>
        </div>
      </footer>
    </>
  );
}
