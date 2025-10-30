import React from "react";
import { render, screen } from '@testing-library/react'
import { Navbar } from '../../components/Navbar'
import { SessionProvider } from 'next-auth/react'
import { describe, expect, it } from 'vitest'

const mockSession = {
  user: {
    name: "Test User",
    email: "test@example.com",
    role: "USER",
  },
  expires: "2099-01-01T00:00:00.000Z",
};

describe('Navbar', () => {
  it('affiche le logo SEnIMMO', () => {
    render(
      <SessionProvider session={mockSession}>
        <Navbar />
      </SessionProvider>
    )
    expect(screen.getByAltText('SEnIMMO Logo')).toBeInTheDocument()
  })
})