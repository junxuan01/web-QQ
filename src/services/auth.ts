import type {
  ApiResponse,
  AuthResponse,
  LoginRequest,
  OnlineUsersResponse,
  RegisterRequest,
  User,
} from '@/types'
import api from './api'

export const authApi = {
  // 用户登录
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>('/login', credentials)
    if (response.data.data) {
      return response.data.data
    }
    throw new Error(response.data.message || '登录失败')
  },

  // 用户注册
  register: async (data: RegisterRequest): Promise<User> => {
    const response = await api.post<ApiResponse<User>>('/register', data)
    if (response.data.data) {
      return response.data.data
    }
    throw new Error(response.data.message || '注册失败')
  },

  // 获取当前用户信息
  getCurrentUser: async (): Promise<User> => {
    const response = await api.get<ApiResponse<User>>('/profile')
    if (response.data.data) {
      return response.data.data
    }
    throw new Error(response.data.message || '获取用户信息失败')
  },

  // 获取在线用户列表
  getOnlineUsers: async (): Promise<OnlineUsersResponse> => {
    const response = await api.get<ApiResponse<OnlineUsersResponse>>('/users/online')
    if (response.data.data) {
      return response.data.data
    }
    throw new Error(response.data.message || '获取在线用户失败')
  },
}
