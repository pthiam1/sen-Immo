import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../lib/auth'
import { prisma } from '../../../lib/prisma'

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session || !session.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const userId = session.user.id as string

  const annonces = await prisma.annonce.findMany({
    where: { agentId: userId },
    orderBy: { createdAt: 'desc' },
    include: { photos: { take: 1 } }
  })

  return NextResponse.json({ annonces })
}
