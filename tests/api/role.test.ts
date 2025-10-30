import { vi, test, expect } from 'vitest'
import { prismaMock } from '../utils/prismaMock'

vi.mock('../../src/app/lib/prisma', () => ({ prisma: prismaMock }))
vi.mock('next-auth', () => ({ getServerSession: vi.fn() }))
vi.mock('../../src/app/lib/auth', () => ({ authOptions: {} }))

import { DELETE } from '../../src/app/api/agent/annonces/[id]/route'
import { getServerSession } from 'next-auth'

test('DELETE: renvoie 403 si non propriétaire et non admin', async () => {
  (getServerSession as any).mockResolvedValue({ user: { id: 'agent-2', role: 'AGENT' } })
  prismaMock.annonce.findUnique.mockResolvedValue({ id: 1, agentId: 'agent-1' })
  const res = await DELETE(new Request('http://localhost'), { params: { id: '1' } })
  expect(res.status).toBe(403)
})