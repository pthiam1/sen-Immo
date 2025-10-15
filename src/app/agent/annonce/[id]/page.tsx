import { prisma } from "../../../lib/prisma";
import { Navbar } from "../../../../../components/Navbar";

export default async function AnnoncePage({ params }: { params: { id: string } }) {
  const annonce = await prisma.annonce.findUnique({
    where: { id: Number(params.id) },
    include: { photos: true, agent: true },
  });

  if (!annonce)
    return <div className="p-10 text-center text-red-600">Annonce introuvable.</div>;

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold mb-4">{annonce.titre}</h1>
        <div className="text-gray-600 mb-4">Publié par {annonce.agent?.name}</div>
        {annonce.photos.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mb-6">
            {annonce.photos.map((photo) => (
              <img
                key={photo.id}
                src={photo.url}
                alt="photo"
                className="w-full h-64 object-cover rounded"
              />
            ))}
          </div>
        )}
        <div className="text-lg mb-2">{annonce.description}</div>
        <div className="text-xl font-semibold mb-2">{annonce.prix} FCFA</div>
        <div className="text-gray-500">
          Disponible le : {new Date(annonce.dateDispo).toLocaleDateString()}
        </div>
      </div>
    </>
  );
}
