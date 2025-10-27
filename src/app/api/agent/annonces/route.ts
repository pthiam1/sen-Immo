// /app/api/agent/annonces/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user;
    if (!user) return NextResponse.json({ error: "Non authentifié" }, { status: 401 });

    const annonces = await prisma.annonce.findMany({
      where: { agentId: user.id },
      include: { photos: true },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, data: annonces });
  } catch (error) {
    console.error("Erreur GET annonces:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const user = session?.user;
    if (!user) return NextResponse.json({ error: "Non authentifié" }, { status: 401 });

    const data = await req.json();
    const { 
      titre, 
      description, 
      prix, 
      typeBien, 
      dateDispo, 
      statutPubli,  // Ajout de ce champ
      photos 
    } = data;

    if (!titre || !description || !prix || !typeBien || !dateDispo) {
      return NextResponse.json({ error: "Champs manquants" }, { status: 400 });
    }

    const annonce = await prisma.annonce.create({
      data: {
        titre,
        description,
        prix: parseFloat(prix),
        typeBien,
        dateDispo: new Date(dateDispo),
        statutPubli: statutPubli || "BROUILLON", // Valeur par défaut
        agentId: user.id,
        photos: photos?.length ? { 
          create: photos.map((url: string) => ({ url })) 
        } : undefined,
      },
      include: { photos: true },
    });

    return NextResponse.json({ success: true, data: annonce }, { status: 201 });
  } catch (error) {
    console.error("Erreur POST annonce:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}