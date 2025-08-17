"use client"

import { useState, useEffect } from "react"

export interface User {
  id: number
  email: string
  role: "client" | "master"
  first_name: string
  last_name: string
  phone?: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem("token")
      const userData = localStorage.getItem("user")

      if (!token || !userData) {
        setLoading(false)
        return
      }

      // Verify token with server
      const response = await fetch("/api/auth/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ token }),
      })

      if (response.ok) {
        const data = await response.json()
        if (data.valid) {
          setUser(JSON.parse(userData))
        } else {
          // Token invalid, clear storage
          localStorage.removeItem("token")
          localStorage.removeItem("user")
        }
      } else {
        // Token invalid, clear storage
        localStorage.removeItem("token")
        localStorage.removeItem("user")
      }
    } catch (error) {
      console.error("Auth check error:", error)
      localStorage.removeItem("token")
      localStorage.removeItem("user")
    } finally {
      setLoading(false)
    }
  }

  const login = (userData: User, token: string) => {
    localStorage.setItem("user", JSON.stringify(userData))
    localStorage.setItem("token", token)
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    setUser(null)
    window.location.href = "/"
  }

  const isAuthenticated = !!user
  const isClient = user?.role === "client"
  const isMaster = user?.role === "master"

  return {
    user,
    loading,
    isAuthenticated,
    isClient,
    isMaster,
    login,
    logout,
    checkAuth,
  }
}
