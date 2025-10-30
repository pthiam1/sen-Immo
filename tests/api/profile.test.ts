// tests/api/profile.test.ts
import { vi } from 'vitest'
import { getServerSession } from 'next-auth'
import { prismaMock } from '../utils/prismaMock'
import { beforeEach, describe, expect, test } from 'vitest'

// 🧩 Les mocks doivent être DÉCLARÉS AVANT les imports de route.ts
vi.mock('../../src/app/lib/prisma', () => ({ prisma: prismaMock }))
vi.mock('next-auth', () => ({
  getServerSession: vi.fn(),
}))
vi.mock('../../src/app/lib/auth', () => ({ authOptions: {} }))

// 🚨 Une fois les mocks définis, on importe la route
import { GET, PUT } from '../../src/app/api/profile/route'

describe('API /api/profile', () => {
  beforeEach(() => vi.clearAllMocks())

  test('GET renvoie 401 si utilisateur non connecté', async () => {
    ;(getServerSession as any).mockResolvedValue(null)
    const res = await GET()
    const body = await res.json()
    expect(res.status).toBe(401)
    expect(body.error).toBe('Non authentifié')
  })

  test('GET renvoie le profil utilisateur', async () => {
    ;(getServerSession as any).mockResolvedValue({ user: { id: '1' } })

    prismaMock.user.findUnique.mockResolvedValue({
      id: '1',
      name: 'Moussa',
      email: 'moussa@test.com',
      role: 'AGENT',
      image: '/moussa.png',
    })

    const res = await GET()
    const json = await res.json()
    expect(res.status).toBe(200)
    expect(json.user).toBeDefined()
    expect(json.user.name).toBe('Moussa')
  })
})
