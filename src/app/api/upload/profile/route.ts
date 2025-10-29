import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import { writeFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";
import { prisma } from "@/app/lib/prisma";

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user)
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });

    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file)
      return NextResponse.json({ error: "Aucun fichier fourni" }, { status: 400 });

    if (!file.type.startsWith("image/"))
      return NextResponse.json({ error: "Le fichier doit être une image" }, { status: 400 });

    if (file.size > 2 * 1024 * 1024)
      return NextResponse.json({ error: "L'image ne doit pas dépasser 2 Mo" }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = join(process.cwd(), "public", "profiles");
    if (!existsSync(uploadDir)) await mkdir(uploadDir, { recursive: true });

    const timestamp = Date.now();
    const extension = file.name.split(".").pop();
    const filename = `profile-${session.user.id}-${timestamp}.${extension}`;
    const filepath = join(uploadDir, filename);
    await writeFile(filepath, buffer);

    const imageUrl = `/profiles/${filename}`;

    // 🧩 Mettre à jour automatiquement la photo dans la base
    await prisma.user.update({
      where: { id: session.user.id },
      data: { image: imageUrl },
    });

    return NextResponse.json({
      success: true,
      url: imageUrl,
      message: "Photo de profil mise à jour avec succès",
    });
  } catch (error) {
    console.error("Erreur upload profile:", error);
    return NextResponse.json({ error: "Erreur lors du téléchargement" }, { status: 500 });
  }
}
