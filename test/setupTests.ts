import '@testing-library/jest-dom'
import 'whatwg-fetch'
import React from 'react'
import { vi } from 'vitest'

// Mock next/image to a simple img for tests
vi.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    const { src, alt, ...rest } = props
    // return a simple img element
    return React.createElement('img', { src: typeof src === 'string' ? src : src?.src, alt, ...rest })
  },
}))
