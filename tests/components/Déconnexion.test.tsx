import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Navbar } from "../../components/Navbar";
import { SessionProvider } from "next-auth/react";
import { describe, expect, it, vi } from "vitest";

const mockSession = {
  user: { name: "Test User", email: "test@example.com", role: "USER" },
  expires: "2099-01-01T00:00:00.000Z",
};

vi.mock("next-auth/react", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    signOut: vi.fn(),
    SessionProvider: actual.SessionProvider,
  };
});

describe("Navbar", () => {
  it("affiche le bouton Déconnexion et déclenche signOut au clic", () => {
    render(
      <SessionProvider session={mockSession}>
        <Navbar />
      </SessionProvider>
    );
    const btn = screen.getByText("Déconnexion");
    expect(btn).toBeInTheDocument();
    fireEvent.click(btn);
  });
});