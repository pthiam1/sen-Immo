import { beforeEach, describe, expect, test, vi } from 'vitest'
import { GET } from '../../src/app/api/agent/annonces/[id]/route'

const mocks = vi.hoisted(() => ({
  prismaMock: { annonce: { findUnique: vi.fn() } },
  getServerSession: vi.fn(),
}))
vi.mock('../../src/app/lib/prisma', () => ({ prisma: mocks.prismaMock }))
vi.mock('next-auth', () => ({ getServerSession: mocks.getServerSession }))
vi.mock('../../src/app/lib/auth', () => ({ authOptions: {} }))

describe('Restrictions d’accès selon le rôle', () => {
  beforeEach(() => vi.clearAllMocks())

  test('un utilisateur non connecté reçoit 401', async () => {
    mocks.getServerSession.mockResolvedValue(null)
    const res = await GET(new Request('http://localhost'), { params: { id: '1' } })
    expect(res.status).toBe(401)
  })

  test('un agent ne peut pas accéder à une annonce appartenant à un autre', async () => {
    mocks.getServerSession.mockResolvedValue({ user: { id: 'agent-2', role: 'AGENT' } })
    mocks.prismaMock.annonce.findUnique.mockResolvedValue({ id: 1, agentId: 'agent-1' })
    const res = await GET(new Request('http://localhost'), { params: { id: '1' } })
    expect(res.status).toBe(404)
  })
})
