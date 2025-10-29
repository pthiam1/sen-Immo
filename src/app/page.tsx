import { Navbar } from "../../components/Navbar";
import { DiapoImages } from "../../components/DiapoImages";
import { prisma } from "./lib/prisma";
import Link from "next/link";
import Image from "next/image";
import { getServerSession } from "next-auth";
import { authOptions } from "./lib/auth";

export default async function Home() {
  const session = await getServerSession(authOptions);
  const user = session?.user;

  const peutPublier = user && (user.role === "AGENT" || user.role === "ADMIN");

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

      {/* 🌅 HERO IMMERSIF */}
      <section className="relative h-[90vh] bg-gradient-to-br from-green-700 via-yellow-500 to-red-600 overflow-hidden text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/home3.jpg"
            alt="Immobilier Sénégal"
            fill
            className="object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-6">
          <Image
            src="/SENIMMO.png"
            alt="Logo SEnIMMO"
            width={220}
            height={80}
            className="drop-shadow-xl mb-8 animate-fadeIn"
          />
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-slideUp">
            🏠 Bienvenue sur <span className="text-yellow-300">SEnIMMO</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed mb-10 animate-fadeInDelay">
            Explorez, achetez ou louez les plus beaux biens immobiliers du Sénégal.  
            Avec nos agents certifiés, la maison de vos rêves n’est qu’à un clic.
          </p>
          <Link
            href="/annonces"
            className="bg-white text-gray-900 px-8 py-3 font-semibold rounded-full shadow-lg hover:bg-yellow-100 hover:scale-105 transform transition-all"
          >
            Découvrir les annonces
          </Link>
        </div>
      </section>

      {/* 🌍 QUI SOMMES-NOUS */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-gray-900 leading-tight">
              L'immobilier, repensé par <span className="text-green-600">SEnIMMO</span>
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed">
              SEnIMMO transforme le marché immobilier sénégalais 🇸🇳 grâce à la technologie.  
              Nous facilitons la mise en relation entre propriétaires, acheteurs et agents certifiés.
              Une expérience simple, fluide et 100% locale.
            </p>

            <div className="flex space-x-6 mt-6">
              <div className="bg-green-100 text-green-700 rounded-xl p-5 text-center shadow-md w-32">
                <div className="text-3xl font-extrabold">{totalAnnonces}</div>
                <div className="text-sm">Annonces actives</div>
              </div>
              <div className="bg-yellow-100 text-yellow-700 rounded-xl p-5 text-center shadow-md w-32">
                <div className="text-3xl font-extrabold">{statsAnnonces.length}</div>
                <div className="text-sm">Types de biens</div>
              </div>
            </div>

            {peutPublier && (
              <Link
                href="/agent/annonce/nouvelle"
                className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full shadow-md hover:shadow-lg transition-all mt-8"
              >
                Publier une annonce
              </Link>
            )}
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
            <DiapoImages
              images={["/images/home1.jpg", "/images/home2.jpg", "/images/home3.jpg"]}
              alt="Biens immobiliers au Sénégal"
              interval={4000}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all" />
          </div>
        </div>
      </section>

      {/* 🏘️ ANNONCES RÉCENTES */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-gray-200 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-40 h-40 bg-yellow-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-green-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-3xl font-bold text-gray-900">🏡 Nos annonces récentes</h3>
            <Link
              href="/annonces"
              className="text-green-700 font-medium hover:underline hover:text-green-800"
            >
              Voir toutes les annonces →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {annoncesRecentes.map((annonce) => {
              const photo = annonce.photos?.[0]?.url || "/file.svg";
              return (
                <Link
                  key={annonce.id}
                  href={`/annonces/${annonce.id}`}
                  className="group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all"
                >
                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={photo}
                      alt={annonce.titre || "Annonce"}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-green-600 text-white text-xs px-3 py-1 rounded-full shadow">
                      {annonce.typeBien}
                    </div>
                  </div>
                  <div className="p-5">
                    <h4 className="text-xl font-semibold text-gray-900 group-hover:text-green-600 transition">
                      {annonce.titre}
                    </h4>
                    <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                      {annonce.description}
                    </p>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-sm text-gray-500">
                        {annonce.agent?.name || "Agent"}
                      </span>
                      <span className="text-green-600 font-bold text-lg">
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

      {/* 🌈 FOOTER LUXE */}
      <footer className="bg-gradient-to-r from-green-700 via-yellow-500 to-red-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h4 className="text-3xl font-extrabold mb-3 drop-shadow">
            SEnIMMO — L’immobilier du futur 🇸🇳
          </h4>
          <p className="text-gray-100 max-w-2xl mx-auto leading-relaxed mb-6">
            Simplifiez vos projets immobiliers grâce à une plateforme intuitive, sécurisée et locale.  
            Avec <span className="text-yellow-200 font-semibold">SEnIMMO</span>, votre avenir commence ici.
          </p>

          <div className="border-t border-white/30 pt-4 text-sm text-gray-200">
            © 2025 <span className="font-semibold">SEnIMMO</span> — Créé avec ❤️ par{" "}
            <span className="font-bold">Papa THIAM</span> &{" "}
            <span className="font-bold">Mamadou Lamine KEBE</span>
          </div>
        </div>
      </footer>
    </>
  );
}
