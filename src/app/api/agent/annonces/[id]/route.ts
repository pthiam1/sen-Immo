// /app/api/agent/annonces/[id]/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../../../lib/auth";
import { prisma } from "../../../../lib/prisma";

export async function GET(req: Request, context: any) {
  try {
    const params = await Promise.resolve(context.params)
    const session = await getServerSession(authOptions);
    const user = session?.user;
    const annonceId = Number(params.id);
    if (!user) return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    if (isNaN(annonceId)) return NextResponse.json({ error: "ID invalide" }, { status: 400 });

    const annonce = await prisma.annonce.findUnique({
      where: { id: annonceId },
      include: { photos: true, agent: { select: { id: true, name: true, email: true } } },
    });

    if (!annonce || annonce.agentId !== user.id) {
      return NextResponse.json({ error: "Annonce introuvable" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: annonce });
  } catch (error) {
    console.error("Erreur GET annonce:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function PUT(req: Request, context: any) {
  try {
    const params = await Promise.resolve(context.params)
    const session = await getServerSession(authOptions);
    const user = session?.user;
    const annonceId = Number(params.id);

    if (!user) return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    if (isNaN(annonceId)) return NextResponse.json({ error: "ID invalide" }, { status: 400 });

    const data = await req.json();
    const { titre, description, prix, typeBien, dateDispo, statutBien, statutPubli, photos } = data;

    const annonce = await prisma.annonce.findUnique({ where: { id: annonceId } });
    if (!annonce || annonce.agentId !== user.id)
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });

    const updated = await prisma.annonce.update({
      where: { id: annonceId },
      data: {
        titre,
        description,
        prix: prix !== undefined ? parseFloat(prix) : undefined,
        typeBien,
        dateDispo: dateDispo ? new Date(dateDispo) : undefined,
        statutBien,
        statutPubli,
        photos: photos?.length
          ? { deleteMany: {}, create: photos.map((url: string) => ({ url })) }
          : undefined,
      },
      include: { photos: true },
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Erreur PUT annonce:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}


export async function DELETE(req: Request, context: any) {
  try {
    const params = await Promise.resolve(context.params)
    const session = await getServerSession(authOptions);
    const user = session?.user;
    const annonceId = Number(params.id);

    if (!user) {
      return NextResponse.json(
        { error: "Non authentifié" },
        { status: 401 }
      );
    }

    if (isNaN(annonceId)) {
      return NextResponse.json(
        { error: "ID invalide" },
        { status: 400 }
      );
    }
    const annonce = await prisma.annonce.findUnique({
      where: { id: annonceId },
    });

    if (!annonce) {
      return NextResponse.json(
        { error: "Annonce introuvable" },
        { status: 404 }
      );
    }
    if (annonce.agentId !== user.id && user.role !== "ADMIN") {
      return NextResponse.json(
        { error: "Non autorisé" },
        { status: 403 }
      );
    }
    await prisma.annonce.delete({
      where: { id: annonceId },
    });
    return NextResponse.json({
      success: true,
      message: "Annonce supprimée avec succès",
    });
  } catch (error) {
    console.error("Erreur DELETE annonce:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request, context: any) {
  try {
    const params = await Promise.resolve(context.params)
    const session = await getServerSession(authOptions);
    const user = session?.user;
    const annonceId = Number(params.id);

    if (!user)
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    if (isNaN(annonceId))
      return NextResponse.json({ error: "ID invalide" }, { status: 400 });

    const { statutPubli } = await req.json();
    if (!["PUBLIE", "BROUILLON"].includes(statutPubli))
      return NextResponse.json({ error: "Statut invalide" }, { status: 400 });

    const annonce = await prisma.annonce.findUnique({
      where: { id: annonceId },
    });

    if (!annonce)
      return NextResponse.json({ error: "Annonce introuvable" }, { status: 404 });

    if (annonce.agentId !== user.id && user.role !== "ADMIN")
      return NextResponse.json({ error: "Non autorisé" }, { status: 403 });

    const updated = await prisma.annonce.update({
      where: { id: annonceId },
      data: { statutPubli },
    });

    return NextResponse.json({
      success: true,
      message: `Annonce passée en statut ${statutPubli}`,
      data: updated,
    });
  } catch (error) {
    console.error("Erreur PATCH annonce statut:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}
