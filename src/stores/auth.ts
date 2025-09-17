import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { authApi } from '@/services/auth'
import type { AuthResponse, User } from '@/types'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

interface AuthActions {
  login: (credentials: { username: string; password: string }) => Promise<void>
  register: (data: { username: string; nickname: string; password: string }) => Promise<void>
  logout: () => void
  clearError: () => void
  setLoading: (loading: boolean) => void
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      // 状态
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // 动作
      login: async (credentials) => {
        try {
          set({ isLoading: true, error: null })

          // 调用真实的API
          const response = await authApi.login(credentials)

          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : '登录失败',
            isLoading: false,
          })
          throw error
        }
      },

      register: async (data) => {
        try {
          set({ isLoading: true, error: null })

          // 调用注册API
          await authApi.register(data)

          // 注册成功后自动登录
          const loginResponse = await authApi.login({
            username: data.username,
            password: data.password,
          })

          set({
            user: loginResponse.user,
            token: loginResponse.token,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          })

          // 设置cookie用于中间件读取
          if (typeof document !== 'undefined') {
            document.cookie = `auth-storage=${JSON.stringify({ state: { isAuthenticated: true } })}; path=/; max-age=86400`
          }
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : '注册失败',
            isLoading: false,
          })
          throw error
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        })

        // 清除cookie
        if (typeof document !== 'undefined') {
          document.cookie = 'auth-storage=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT'
        }
      },

      clearError: () => {
        set({ error: null })
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading })
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
