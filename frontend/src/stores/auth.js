import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import apiClient from '@/plugins/axios'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('auth_token') || null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const hasRole = computed(() => (role) => {
    return user.value?.roles?.some(r => r.name === role) || false
  })
  const hasPermission = computed(() => (permission) => {
    return user.value?.permissions?.some(p => p.name === permission) || false
  })

  async function login(credentials) {
    try {
      loading.value = true
      error.value = null

      const response = await apiClient.post('/login', credentials)

      token.value = response.data.access_token
      user.value = response.data.user

      localStorage.setItem('auth_token', token.value)
      localStorage.setItem('user', JSON.stringify(user.value))

      return response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function register(userData) {
    try {
      loading.value = true
      error.value = null

      const response = await apiClient.post('/register', userData)

      token.value = response.data.access_token
      user.value = response.data.user

      localStorage.setItem('auth_token', token.value)
      localStorage.setItem('user', JSON.stringify(user.value))

      return response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Registration failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    try {
      await apiClient.post('/logout')
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      token.value = null
      user.value = null
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user')
    }
  }

  async function fetchUser() {
    try {
      const response = await apiClient.get('/me')
      user.value = response.data.user
      localStorage.setItem('user', JSON.stringify(user.value))
    } catch (err) {
      console.error('Fetch user error:', err)
      await logout()
    }
  }

  async function initAuth() {
    const storedUser = localStorage.getItem('user')
    if (token.value && storedUser) {
      try {
        user.value = JSON.parse(storedUser)
        await fetchUser()
      } catch (err) {
        await logout()
      }
    }
  }

  return {
    user,
    token,
    loading,
    error,
    isAuthenticated,
    hasRole,
    hasPermission,
    login,
    register,
    logout,
    fetchUser,
    initAuth,
  }
})
