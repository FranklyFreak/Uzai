"use client"

import type React from "react"

import { useEffect } from "react"
import { useAuth } from "@/lib/auth"

interface AuthGuardProps {
  children: React.ReactNode
  requireAuth?: boolean
  requireRole?: "client" | "master"
  redirectTo?: string
}

export function AuthGuard({ children, requireAuth = true, requireRole, redirectTo = "/auth/login" }: AuthGuardProps) {
  const { user, loading, isAuthenticated } = useAuth()

  useEffect(() => {
    if (loading) return

    if (requireAuth && !isAuthenticated) {
      window.location.href = redirectTo
      return
    }

    if (requireRole && user?.role !== requireRole) {
      // Redirect based on user role
      if (user?.role === "master") {
        window.location.href = "/dashboard/master"
      } else if (user?.role === "client") {
        window.location.href = "/dashboard/client"
      } else {
        window.location.href = redirectTo
      }
      return
    }
  }, [user, loading, isAuthenticated, requireAuth, requireRole, redirectTo])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-accent rounded-lg flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-accent-foreground font-bold text-2xl">🐝</span>
          </div>
          <p className="text-muted-foreground">Загрузка...</p>
        </div>
      </div>
    )
  }

  if (requireAuth && !isAuthenticated) {
    return null // Will redirect
  }

  if (requireRole && user?.role !== requireRole) {
    return null // Will redirect
  }

  return <>{children}</>
}
