import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext()

export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser')
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Error parsing stored user:', error)
        localStorage.removeItem('currentUser')
      }
    }
    setLoading(false)
  }, [])

  function signup(email, password) {
    return new Promise((resolve, reject) => {
      const existingUsers = JSON.parse(localStorage.getItem('users') || '{}')

      if (existingUsers[email]) {
        reject(new Error('User already exists'))
        return
      }

      const user = {
        uid: Date.now().toString(),
        email,
        createdAt: new Date().toISOString()
      }

      existingUsers[email] = {
        ...user,
        password: btoa(password)
      }

      localStorage.setItem('users', JSON.stringify(existingUsers))
      localStorage.setItem('currentUser', JSON.stringify(user))
      setCurrentUser(user)
      resolve({ user })
    })
  }

  function login(email, password) {
    return new Promise((resolve, reject) => {
      const existingUsers = JSON.parse(localStorage.getItem('users') || '{}')
      const user = existingUsers[email]

      if (!user || user.password !== btoa(password)) {
        reject(new Error('Invalid email or password'))
        return
      }

      const userData = {
        uid: user.uid,
        email: user.email,
        createdAt: user.createdAt
      }

      localStorage.setItem('currentUser', JSON.stringify(userData))
      setCurrentUser(userData)
      resolve({ user: userData })
    })
  }

  function loginWithGoogle() {
    return new Promise((resolve, reject) => {
      reject(new Error('Google login is not available. Please use email/password login.'))
    })
  }

  function logout() {
    return new Promise((resolve) => {
      localStorage.removeItem('currentUser')
      setCurrentUser(null)
      resolve()
    })
  }

  const value = {
    currentUser,
    signup,
    login,
    loginWithGoogle,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}
