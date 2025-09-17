import type { ApiResponse, Message, SendMessageRequest } from '@/types'
import api from './api'

export const chatApi = {
  // 获取消息历史 - 根据Go后端API
  getMessageHistory: async (otherUserId: string, limit = 20, offset = 0): Promise<Message[]> => {
    const response = await api.get<ApiResponse<Message[]>>('/messages/history', {
      params: {
        other_user_id: otherUserId,
        limit,
        offset,
      },
    })
    if (response.data.data) {
      return response.data.data
    }
    throw new Error(response.data.message || '获取消息历史失败')
  },

  // 发送消息 - 根据Go后端API
  sendMessage: async (messageData: SendMessageRequest): Promise<Message> => {
    const response = await api.post<ApiResponse<Message>>('/messages', messageData)
    if (response.data.data) {
      return response.data.data
    }
    throw new Error(response.data.message || '发送消息失败')
  },
}
