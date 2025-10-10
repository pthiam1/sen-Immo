import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function useAuth() {
  const { data: session, status } = useSession()
  
  return {
    user: session?.user,
    isLoading: status === 'loading',
    isAuthenticated: !!session,
  }
}

export function useRequireAuth() {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, isLoading, router])

  return { isAuthenticated, isLoading }
}

export function useRequireRole(requiredRole: string | string[]) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && user) {
      const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole]
      if (!roles.includes(user.role)) {
        router.push('/unauthorized')
      }
    }
  }, [user, isLoading, requiredRole, router])

  const hasRole = user ? 
    (Array.isArray(requiredRole) ? requiredRole : [requiredRole]).includes(user.role) :
    false

  return { hasRole, isLoading }
}

export function usePermissions() {
  const { user } = useAuth()

  const permissions = {
    // Permissions de lecture
    canReadAnnonces: true, // Tous les utilisateurs peuvent lire les annonces publiques
    canViewPublicAnnonces: true,
    
    // Permissions de création/modification d'annonces
    canCreateAnnonces: user?.role === 'AGENT' || user?.role === 'ADMIN',
    canEditAnnonces: user?.role === 'AGENT' || user?.role === 'ADMIN',
    canDeleteAnnonces: user?.role === 'AGENT' || user?.role === 'ADMIN',
    canManageAnnonces: user?.role === 'AGENT' || user?.role === 'ADMIN',
    
    // Permissions sur les questions
    canCreateQuestions: !!user, // Utilisateurs authentifiés peuvent poser des questions
    canAnswerQuestions: user?.role === 'AGENT' || user?.role === 'ADMIN',
    canViewAllQuestions: user?.role === 'AGENT' || user?.role === 'ADMIN',
    
    // Permissions utilisateurs
    canManageUsers: user?.role === 'ADMIN',
    canViewAllUsers: user?.role === 'ADMIN',
    canPromoteUsers: user?.role === 'ADMIN',
    
    // Permissions d'accès aux sections
    canAccessAdmin: user?.role === 'ADMIN',
    canAccessAgent: user?.role === 'AGENT' || user?.role === 'ADMIN',
    canAccessProfile: !!user,
    
    // Permissions de modération
    canModerateContent: user?.role === 'ADMIN',
    canViewAnalytics: user?.role === 'AGENT' || user?.role === 'ADMIN',
    canManagePhotos: user?.role === 'AGENT' || user?.role === 'ADMIN',
  }

  return permissions
}

// Hook pour vérifier une permission spécifique
export function useHasPermission(permission: keyof ReturnType<typeof usePermissions>) {
  const permissions = usePermissions()
  return permissions[permission]
}

// Hook pour les actions conditionnelles selon le rôle  
export function useRoleActions() {
  const { user } = useAuth()
  
  return {
    isAdmin: user?.role === 'ADMIN',
    isAgent: user?.role === 'AGENT',
    isUser: user?.role === 'USER',
    isAgentOrAdmin: user?.role === 'AGENT' || user?.role === 'ADMIN',
    canManageAnnonces: user?.role === 'AGENT' || user?.role === 'ADMIN',
  }
}