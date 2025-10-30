// tests/utils/prismaMock.ts
import { vi } from 'vitest'

export const prismaMock = {
  annonce: {
    findMany: vi.fn(),
    findUnique: vi.fn(), // ← 💡 il manquait celui-ci
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
  user: {
    findUnique: vi.fn(),
    update: vi.fn(),
  },
}
