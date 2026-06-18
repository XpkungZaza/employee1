import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { jwtDecode } from 'jwt-decode'
import api from '@/utils/axios'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(localStorage.getItem('pes_token') || null)
  const user = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!token.value)

  function setToken(newToken) {
    token.value = newToken
    if (newToken) {
      localStorage.setItem('pes_token', newToken)
      try {
        const decoded = jwtDecode(newToken)
        user.value = decoded
      } catch {
        user.value = null
      }
    } else {
      localStorage.removeItem('pes_token')
      user.value = null
    }
  }

  // Restore user from existing token on init
  if (token.value) {
    try {
      const decoded = jwtDecode(token.value)
      const now = Date.now() / 1000
      if (decoded.exp && decoded.exp < now) {
        setToken(null)
      } else {
        user.value = decoded
      }
    } catch {
      setToken(null)
    }
  }

  async function login(credentials) {
    loading.value = true
    error.value = null
    try {
      // Mock login for demo - replace with real API call
      // const { data } = await api.post('/auth/login', credentials)
      // Simulate API delay
      await new Promise(r => setTimeout(r, 800))

      // Mock JWT payload
      const payload = {
        sub: 'usr_' + Math.random().toString(36).slice(2),
        username: credentials.username,
        role: credentials.username.toLowerCase().includes('admin')
          ? 'ADMIN'
          : credentials.username.toLowerCase().includes('hr')
            ? 'HR'
            : credentials.username.toLowerCase().includes('eval')
              ? 'EVALUATOR'
              : 'RATEE',
        name: credentials.username,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + 3600
      }
      // Create a fake JWT (header.payload.signature)
      const fakeJwt =
        btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' })) +
        '.' +
        btoa(JSON.stringify(payload)) +
        '.fakesignature'

      setToken(fakeJwt)
      return { success: true }
    } catch (err) {
      error.value = err?.response?.data?.message || 'เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'
      return { success: false, message: error.value }
    } finally {
      loading.value = false
    }
  }

  function logout() {
    setToken(null)
  }

  return {
    token,
    user,
    loading,
    error,
    isAuthenticated,
    login,
    logout,
    setToken
  }
})
