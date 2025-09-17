import { create } from 'zustand'
import { authApi } from '@/services/auth'
import { chatApi } from '@/services/chat'
import type { ChatSession, Message, User } from '@/types'

interface ChatState {
  currentChatUser: User | null
  onlineUsers: User[]
  messages: Record<string, Message[]> // 按用户ID存储消息
  isConnected: boolean
  isTyping: boolean
}

interface ChatActions {
  setCurrentChatUser: (user: User | null) => void
  loadOnlineUsers: () => Promise<void>
  loadMessages: (userId: string) => Promise<void>
  sendMessage: (content: string, toUserId: string) => Promise<void>
  addMessage: (message: Message) => void
  setConnected: (connected: boolean) => void
  setTyping: (typing: boolean) => void
}

export const useChatStore = create<ChatState & ChatActions>((set, get) => ({
  // 状态
  currentChatUser: null,
  onlineUsers: [],
  messages: {},
  isConnected: false,
  isTyping: false,

  // 动作
  setCurrentChatUser: (user) => {
    set({ currentChatUser: user })
    if (user) {
      get().loadMessages(user.id)
    }
  },

  loadOnlineUsers: async () => {
    try {
      const response = await authApi.getOnlineUsers()
      set({ onlineUsers: response.users })
    } catch (error) {
      console.error('获取在线用户失败:', error)
    }
  },

  loadMessages: async (userId) => {
    try {
      const messages = await chatApi.getMessageHistory(userId)
      set((state) => ({
        messages: {
          ...state.messages,
          [userId]: messages,
        },
      }))
    } catch (error) {
      console.error('获取消息历史失败:', error)
    }
  },

  sendMessage: async (content, toUserId) => {
    try {
      const message = await chatApi.sendMessage({
        to_user_id: toUserId,
        content,
        type: 'text',
      })

      get().addMessage(message)
    } catch (error) {
      console.error('发送消息失败:', error)
      throw error
    }
  },

  addMessage: (message) => {
    set((state) => {
      const otherUserId =
        message.to_user_id === state.currentChatUser?.id ? message.from_user_id : message.to_user_id

      const currentMessages = state.messages[otherUserId] || []

      return {
        messages: {
          ...state.messages,
          [otherUserId]: [...currentMessages, message],
        },
      }
    })
  },

  setConnected: (connected) => set({ isConnected: connected }),

  setTyping: (typing) => set({ isTyping: typing }),
}))
