import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../services/supabase'

const AuthContext = createContext({})

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    verificarSessao()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      verificarSessao()
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [])

  async function verificarSessao() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    setUser(user)

    if (user) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      setProfile(data)
    }

    setLoading(false)
  }

  async function login(email, password) {
    return await supabase.auth.signInWithPassword({
      email,
      password,
    })
  }

  async function register(nome, email, password, role) {
    const { data, error } =
      await supabase.auth.signUp({
        email,
        password,
      })

    if (error) {
      return { error }
    }

    await supabase
      .from('profiles')
      .insert({
        id: data.user.id,
        nome,
        role,
      })

    return { success: true }
  }

  async function logout() {
    await supabase.auth.signOut()

    setUser(null)
    setProfile(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}