import '@testing-library/jest-dom'
import 'whatwg-fetch'
import React from 'react'
import { vi } from 'vitest'

// 🧩 Mock du composant Next.js Image
vi.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    const { src, alt, ...rest } = props
    // Rend un simple <img> pour les tests
    return React.createElement('img', {
      src: typeof src === 'string' ? src : src?.src,
      alt: alt || 'image',
      ...rest,
    })
  },
}))

// 🧭 Mock du routeur Next.js (useRouter)
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    refresh: vi.fn(),
  }),
}))
