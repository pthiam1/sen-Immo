import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma"; // Chemin corrigé

export async function GET() {
  try {
    const totalUsers = await prisma.user.count();
    const totalAnnonces = await prisma.annonce.count();
    const totalQuestions = await prisma.question.count();

    // Ajoutez ces statistiques pour le design amélioré
    const annoncesPubliees = await prisma.annonce.count({
      where: { statutPubli: "PUBLIE" }
    });
    
    const annoncesBrouillon = await prisma.annonce.count({
      where: { statutPubli: "BROUILLON" }
    });

    const annoncesRecentes = await prisma.annonce.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        agent: { select: { name: true } },
        photos: { take: 1 },
      },
    });

    const usersRecents = await prisma.user.findMany({
      take: 5,
      select: { 
        id: true, 
        name: true, 
        email: true, 
        role: true,
      },
    });

    return NextResponse.json({
      totalUsers,
      totalAnnonces,
      totalQuestions,
      annoncesPubliees, // Nouveau champ
      annoncesBrouillon, // Nouveau champ
      annoncesRecentes,
      usersRecents,
    });

  } catch (error) {
    console.error("Erreur API dashboard:", error);
    return NextResponse.json(
      { error: "Erreur serveur" },
      { status: 500 }
    );
  }
}