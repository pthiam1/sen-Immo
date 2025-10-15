import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '../../../lib/auth'
import { prisma } from '../../../lib/prisma'

export async function PATCH(req: Request, context: any) {
  const params = await Promise.resolve(context.params)
  const session = await getServerSession(authOptions)
  if (!session || !session.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const questionId = Number(params.id)
  const body = await req.json()
  const { reponse } = body
  if (!reponse) return NextResponse.json({ error: 'Missing response' }, { status: 400 })

  // vérifier que l'utilisateur est l'agent qui a créé l'annonce associée
  const question = await prisma.question.findUnique({ where: { id: questionId }, include: { annonce: true } })
  if (!question) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const annonce = question.annonce
  if (!annonce) return NextResponse.json({ error: 'Annonce not found' }, { status: 404 })

  // autoriser uniquement l'agent propriétaire de l'annonce
  if (String(annonce.agentId) !== String(session.user.id)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const updated = await prisma.question.update({ where: { id: questionId }, data: { reponse } })
  return NextResponse.json({ question: updated })
}
