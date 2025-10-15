import { NextResponse } from "next/server";
import { prisma } from "../../../../../../src/app/lib/prisma";


export async function PATCH(req: Request, context: any) {
  const params = await Promise.resolve(context.params)
  const { id } = params
  const { role } = await req.json();

  if (!["USER", "AGENT", "ADMIN"].includes(role)) {
    return NextResponse.json({ error: "Rôle invalide" }, { status: 400 });
  }

  const updatedUser = await prisma.user.update({
    where: { id },
    data: { role },
  });

  return NextResponse.json(updatedUser);
}

