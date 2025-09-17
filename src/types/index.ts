// 用户相关类型 - 匹配Go后端的User模型
export interface User {
  id: string
  username: string
  nickname: string
  avatar: string
  status: 'online' | 'offline' | 'away'
  create_at: string
  update_at: string
}

// 认证相关类型 - 匹配Go后端的请求结构
export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  password: string
  nickname: string
}

export interface AuthResponse {
  token: string
  user: User
  expire_at: number
}

// 消息相关类型 - 匹配Go后端的Message模型
export interface Message {
  id: string
  from_user_id: string
  to_user_id: string
  room_id?: string
  content: string
  type: 'text' | 'image' | 'file'
  status: 'sent' | 'delivered' | 'read'
  create_at: string
}

// 发送消息请求类型
export interface SendMessageRequest {
  to_user_id?: string
  room_id?: string
  content: string
  type: 'text' | 'image' | 'file'
}

// 聊天会话类型（用于前端展示，基于用户和最后一条消息构建）
export interface ChatSession {
  id: string
  participant: User
  lastMessage?: Message
  unreadCount: number
  updatedAt: string
}

// 在线用户响应类型
export interface OnlineUsersResponse {
  users: User[]
  count: number
}

// API响应类型 - 匹配Go后端的APIResponse结构
export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data?: T
}

// WebSocket消息类型 - 匹配Go后端的WebSocketMessage结构
export interface WSMessage {
  type: 'message' | 'notification' | 'system'
  data: unknown
}

// 通知消息类型
export interface NotificationMessage {
  type: 'user_online' | 'user_offline' | 'new_message'
  message: string
  user_id?: string
}
