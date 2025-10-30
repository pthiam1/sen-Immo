import { beforeEach, describe, expect, test, vi } from 'vitest'
import { prismaMock } from '../utils/prismaMock'

vi.mock('../../src/app/lib/prisma', () => ({ prisma: prismaMock }))
vi.mock('next-auth', () => ({ getServerSession: vi.fn() }))
vi.mock('../../src/app/lib/auth', () => ({ authOptions: {} }))

import { DELETE } from '../../src/app/api/agent/annonces/[id]/route'
import { getServerSession } from 'next-auth'

describe('DELETE /api/agent/annonces/[id]', () => {
  beforeEach(() => vi.clearAllMocks())

  test('renvoie 401 si non authentifié', async () => {
    ;(getServerSession as any).mockResolvedValue(null)
    const res = await DELETE(new Request('http://localhost'), { params: { id: '1' } })
    expect(res.status).toBe(401)
    const json = await res.json()
    expect(json.error).toBe('Non authentifié')
  })

  test('renvoie 400 si ID invalide', async () => {
    ;(getServerSession as any).mockResolvedValue({ user: { id: 'a1' } })
    const res = await DELETE(new Request('http://localhost'), { params: { id: 'abc' } })
    expect(res.status).toBe(400)
    const json = await res.json()
    expect(json.error).toBe('ID invalide')
  })

  test("renvoie 404 si l'annonce n'existe pas", async () => {
    ;(getServerSession as any).mockResolvedValue({ user: { id: 'agent-1', role: 'AGENT' } })
    prismaMock.annonce.findUnique.mockResolvedValue(null)
    const res = await DELETE(new Request('http://localhost'), { params: { id: '1' } })
    expect(res.status).toBe(404)
    const json = await res.json()
    expect(json.error).toBe('Annonce introuvable')
  })

  test("renvoie 403 si l'agent n'est pas propriétaire", async () => {
    ;(getServerSession as any).mockResolvedValue({ user: { id: 'agent-2', role: 'AGENT' } })
    prismaMock.annonce.findUnique.mockResolvedValue({ id: 1, agentId: 'agent-1' })
    const res = await DELETE(new Request('http://localhost'), { params: { id: '1' } })
    expect(res.status).toBe(403)
    const json = await res.json()
    expect(json.error).toBe('Non autorisé')
  })

  test('supprime une annonce si agent propriétaire', async () => {
    ;(getServerSession as any).mockResolvedValue({ user: { id: 'agent-1', role: 'AGENT' } })
    prismaMock.annonce.findUnique.mockResolvedValue({ id: 1, agentId: 'agent-1' })
    prismaMock.annonce.delete.mockResolvedValue({ id: 1 })

    const res = await DELETE(new Request('http://localhost'), { params: { id: '1' } })
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
    expect(json.message).toMatch(/supprimée avec succès/)
  })

  test('permet à un ADMIN de supprimer une annonce', async () => {
    ;(getServerSession as any).mockResolvedValue({ user: { id: 'admin-1', role: 'ADMIN' } })
    prismaMock.annonce.findUnique.mockResolvedValue({ id: 1, agentId: 'agent-1' })
    prismaMock.annonce.delete.mockResolvedValue({ id: 1 })

    const res = await DELETE(new Request('http://localhost'), { params: { id: '1' } })
    expect(res.status).toBe(200)
    const json = await res.json()
    expect(json.success).toBe(true)
  })
})
