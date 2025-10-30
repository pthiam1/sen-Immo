import { test, expect } from 'vitest'
import { prismaMock } from '../utils/prismaMock'

test('annonce liée à un agent', async () => {
  prismaMock.annonce.findUnique.mockResolvedValue({
    id: 1,
    agent: { id: 'agent-1', name: 'Moussa' }
  })
  const annonce = await prismaMock.annonce.findUnique({ where: { id: 1 }, include: { agent: true } })
  expect(annonce.agent.name).toBe('Moussa')
})
