import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

// GET → récupérer une seule annonce
export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user;
    const annonceId = parseInt(params.id);

    if (!user) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const annonce = await prisma.annonce.findUnique({
      where: { id: annonceId },
      include: { photos: true },
    });

    if (!annonce || annonce.agentId !== user.id) {
      return NextResponse.json({ error: "Annonce introuvable" }, { status: 404 });
    }

    return NextResponse.json(annonce);
  } catch (error) {
    console.error("Erreur GET annonce:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// PUT → modifier une annonce
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user;
    const annonceId = parseInt(params.id);

    if (!user) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const data = await req.json();
    const { titre, description, prix, typeBien, dateDispo, statutBien, statutPubli, photos } = data;

    // Vérifie que l'annonce appartient à l'agent
    const annonce = await prisma.annonce.findUnique({ where: { id: annonceId } });
    if (!annonce || annonce.agentId !== user.id) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
    }

    const updated = await prisma.annonce.update({
      where: { id: annonceId },
      data: {
        titre,
        description,
        prix: parseFloat(prix),
        typeBien,
        dateDispo: new Date(dateDispo),
        statutBien,
        statutPubli,
        photos: photos?.length
          ? { create: photos.map((url: string) => ({ url })) }
          : undefined,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Erreur PUT annonce:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

// DELETE → supprimer une annonce
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user;
    const annonceId = parseInt(params.id);

    if (!user) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    const annonce = await prisma.annonce.findUnique({ where: { id: annonceId } });

    if (!annonce || annonce.agentId !== user.id) {
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });
    }

    await prisma.annonce.delete({ where: { id: annonceId } });

    return NextResponse.json({ message: "Annonce supprimée avec succès" });
  } catch (error) {
    console.error("Erreur DELETE annonce:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
