import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/lib/auth'
import { prisma } from '@/app/lib/prisma'

export async function DELETE(req: Request) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { annonceId, url } = body
    if (!annonceId || !url) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

    // verify the annonce belongs to the user (agent) or user is admin
    const annonce = await prisma.annonce.findUnique({ where: { id: Number(annonceId) } })
    if (!annonce) return NextResponse.json({ error: 'Annonce not found' }, { status: 404 })
    if (annonce.agentId !== session.user.id && (session as any).user.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    // delete photo(s) matching the url for that annonce
    await prisma.photo.deleteMany({ where: { annonceId: Number(annonceId), url } })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Error deleting photo', err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
