// tests/components/AgentAnnoncesList.test.tsx
import { render, screen } from '@testing-library/react'
import AgentAnnoncesList from '../../components/AgentAnnoncesList'
import { SessionProvider } from 'next-auth/react'
import { expect, test } from 'vitest'



const annonces = [
  {
    id: 1,
    titre: 'Appartement à Dakar',
    description: 'Bel appart au Plateau',
    typeBien: 'LOCATION',
    prix: 300000,
    dateDispo: new Date(),
    statutPubli: 'PUBLIE',
    agentId: 'agent-1',
    photos: [{ url: '/test.jpg' }],
    agent: { id: 'agent-1', name: 'Moussa' },
  },
]

test('affiche la liste des annonces', () => {
  render(
    <SessionProvider session={{ user: { id: 'agent-1', role: 'AGENT' } } as any}>
      <AgentAnnoncesList annonces={annonces} />
    </SessionProvider>
  )

  expect(screen.getByText('Appartement à Dakar')).toBeInTheDocument()
  expect(screen.getByText(/300 000/)).toBeInTheDocument()
  expect(screen.getByText('Modifier')).toBeInTheDocument() // car agent propriétaire
})
