'use client'
import React from "react";
import { useSession, signOut } from 'next-auth/react'
import Link from 'next/link'
import Image from 'next/image'
import { useRoleActions } from '../hooks/useAuth'

export function Navbar() {
  const { data: session, status } = useSession()
  const { isAdmin, isAgent, canManageAnnonces } = useRoleActions()

  if (status === 'loading') {
    return (
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Image
                src="/SENIMMO.png"
                alt="SEnIMMO Logo"
                width={100}
                height={40}
                className="h-10 w-auto mr-2"
              />
              <span className="text-xl font-bold text-green-600">SEnIMMO</span>
            </div>
            <div className="flex items-center">
              <div className="animate-pulse bg-gray-200 h-8 w-20 rounded"></div>
            </div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2">
              <Image
                src="/SENIMMO.png"
                alt="SEnIMMO Logo"
                width={100}
                height={40}
                className="h-10 w-auto"
              />
              <span className="text-xl font-bold text-green-600">SEnIMMO</span>
            </Link>
            
            {session && (
              <div className="hidden md:flex space-x-4">
                <Link
                  href="/annonces"
                  className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Annonces
                </Link>
                
                {canManageAnnonces && (
                  <Link
                    href="/agent/dashboard"
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Mes Annonces
                  </Link>
                )}
                
                {isAgent && (
                  <Link
                    href="/agent/dashboard"
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Espace Agent
                  </Link>
                )}
                
                {isAdmin && (
                  <Link
                    href="/admin/dashboard"
                    className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                  >
                    Administration
                  </Link>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {session ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-700">
                    {session.user.name}
                  </span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    session.user.role === 'ADMIN' 
                      ? 'bg-red-100 text-red-800'
                      : session.user.role === 'AGENT'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {session.user.role}
                  </span>
                </div>
                
                <Link
                  href="/profile"
                  className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Profil
                </Link>
                
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Déconnexion
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
                >
                  Connexion
                </Link>
                <Link
                  href="/register"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium"
                >
                  S&apos;inscrire
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}