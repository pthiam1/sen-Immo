import { NextResponse } from "next/server";
import { prisma } from "../../../../src/app/lib/prisma";

export async function GET() {
  const totalUsers = await prisma.user.count();
  const totalAnnonces = await prisma.annonce.count();
  const totalQuestions = await prisma.question.count();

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
    orderBy: { id: "desc" },
    select: { id: true, name: true, email: true, role: true },
  });

  return NextResponse.json({
    totalUsers,
    totalAnnonces,
    totalQuestions,
    annoncesRecentes,
    usersRecents,
  });
}
