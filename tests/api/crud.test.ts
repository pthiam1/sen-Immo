import { vi, describe, test, expect, beforeEach } from 'vitest'
import { prismaMock } from '../utils/prismaMock'

vi.mock('../../src/app/lib/prisma', () => ({ prisma: prismaMock }))
vi.mock('next-auth', () => ({ getServerSession: vi.fn() }))
vi.mock('../../src/app/lib/auth', () => ({ authOptions: {} }))

import { DELETE, PUT, GET } from '../../src/app/api/agent/annonces/[id]/route'
import { getServerSession } from 'next-auth'

describe('CRUD annonce', () => {
  beforeEach(() => vi.clearAllMocks())

  test('GET: renvoie 401 si non authentifié', async () => {
    (getServerSession as any).mockResolvedValue(null)
    const res = await GET(new Request('http://localhost'), { params: { id: '1' } })
    expect(res.status).toBe(401)
  })

  test('PUT: met à jour une annonce', async () => {
    (getServerSession as any).mockResolvedValue({ user: { id: 'agent-1', role: 'AGENT' } })
    prismaMock.annonce.findUnique.mockResolvedValue({ id: 1, agentId: 'agent-1' })
    prismaMock.annonce.update.mockResolvedValue({ id: 1, titre: 'Nouveau titre' })
    const req = new Request('http://localhost', {
      method: 'PUT',
      body: JSON.stringify({ titre: 'Nouveau titre' }),
    })
    const res = await PUT(req, { params: { id: '1' } })
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.data.titre).toBe('Nouveau titre')
  })

  test('DELETE: supprime une annonce si propriétaire', async () => {
    (getServerSession as any).mockResolvedValue({ user: { id: 'agent-1', role: 'AGENT' } })
    prismaMock.annonce.findUnique.mockResolvedValue({ id: 1, agentId: 'agent-1' })
    prismaMock.annonce.delete.mockResolvedValue({ id: 1 })
    const res = await DELETE(new Request('http://localhost'), { params: { id: '1' } })
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
  })
})