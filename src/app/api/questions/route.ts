import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../lib/auth'
import { prisma } from '../../lib/prisma'

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session || !session.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  const { contenu, annonceId } = body
  if (!contenu || !annonceId) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }

  const question = await prisma.question.create({
    data: {
      contenu,
      userId: session.user.id as string,
      annonceId: Number(annonceId),
    }
  })

  return NextResponse.json({ question }, { status: 201 })
}
