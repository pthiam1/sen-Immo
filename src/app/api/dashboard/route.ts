import { NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";

export async function GET() {
  try {
    // Vérification d’accès admin
    const session = await getServerSession(authOptions);
    if (!session?.user || session.user.role !== "ADMIN") {
      return NextResponse.json({ error: "Accès refusé" }, { status: 403 });
    }

    // Statistiques globales
    const totalUsers = await prisma.user.count();
    const totalAnnonces = await prisma.annonce.count();
    const totalQuestions = await prisma.question.count();

    const annoncesPubliees = await prisma.annonce.count({
      where: { statutPubli: "PUBLIE" },
    });

    const annoncesBrouillon = await prisma.annonce.count({
      where: { statutPubli: "BROUILLON" },
    });

    const annoncesRecentes = await prisma.annonce.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        photos: { take: 1 },
        agent: {
          select: {
            id: true,
            name: true,
            image: true, // ✅ ajout de la photo de profil de l’agent
          },
        },
      },
    });

    // 👤 Derniers utilisateurs (avec leur image)
    const usersRecents = await prisma.user.findMany({
      take: 5,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true, // ✅ ajout de la photo de profil utilisateur
      },
    });

    // Réponse finale
    return NextResponse.json({
      totalUsers,
      totalAnnonces,
      totalQuestions,
      annoncesPubliees,
      annoncesBrouillon,
      annoncesRecentes,
      usersRecents,
    });
  } catch (error) {
    console.error("Erreur API dashboard:", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
