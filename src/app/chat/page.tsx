'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useAuthStore } from '@/stores/auth'
import { useChatStore } from '@/stores/chat'
import type { User } from '@/types'

export default function ChatPage() {
  const router = useRouter()
  const { user, isAuthenticated, logout } = useAuthStore()
  const {
    currentChatUser,
    onlineUsers,
    messages,
    setCurrentChatUser,
    loadOnlineUsers,
    sendMessage,
  } = useChatStore()

  const [messageInput, setMessageInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // 检查认证状态
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }
  }, [isAuthenticated, router])

  // 加载在线用户
  useEffect(() => {
    if (isAuthenticated) {
      loadOnlineUsers()
    }
  }, [isAuthenticated, loadOnlineUsers])

  // 自动滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, currentChatUser])

  const handleSendMessage = async () => {
    if (!messageInput.trim() || !currentChatUser) return

    try {
      await sendMessage(messageInput.trim(), currentChatUser.id)
      setMessageInput('')
    } catch (error) {
      console.error('发送消息失败:', error)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()

    if (diff < 86400000) {
      // 今天
      return date.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit',
      })
    } else if (diff < 604800000) {
      // 一周内
      return date.toLocaleDateString('zh-CN', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    } else {
      return date.toLocaleDateString('zh-CN')
    }
  }

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  // 获取当前用户的消息列表
  const currentMessages = currentChatUser ? messages[currentChatUser.id] || [] : []

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className="flex h-screen bg-white">
      {/* 左侧用户列表 */}
      <div className="w-80 border-r bg-gray-50 flex flex-col">
        {/* 头部 */}
        <div className="p-4 border-b bg-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar>
                <AvatarImage src={user?.avatar} />
                <AvatarFallback>{user?.nickname?.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{user?.nickname}</p>
                <p className="text-sm text-gray-500">在线</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              退出
            </Button>
          </div>
        </div>

        {/* 在线用户列表 */}
        <ScrollArea className="flex-1">
          <div className="p-2">
            <h3 className="text-sm font-medium text-gray-500 mb-2 px-2">在线用户</h3>
            {onlineUsers.map((onlineUser) => (
              <button
                key={onlineUser.id}
                type="button"
                className={`w-full p-3 rounded-lg cursor-pointer hover:bg-white transition-colors text-left ${
                  currentChatUser?.id === onlineUser.id
                    ? 'bg-blue-50 border border-blue-200'
                    : 'hover:bg-white'
                }`}
                onClick={() => setCurrentChatUser(onlineUser)}
              >
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={onlineUser.avatar} />
                    <AvatarFallback>{onlineUser.nickname.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{onlineUser.nickname}</p>
                    <p className="text-xs text-gray-500">@{onlineUser.username}</p>
                  </div>
                  <div className="flex items-center">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        onlineUser.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                      }`}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* 右侧聊天区域 */}
      <div className="flex-1 flex flex-col">
        {currentChatUser ? (
          <>
            {/* 聊天头部 */}
            <div className="p-4 border-b bg-white">
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={currentChatUser.avatar} />
                  <AvatarFallback>{currentChatUser.nickname.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{currentChatUser.nickname}</p>
                  <p className="text-sm text-gray-500">
                    {currentChatUser.status === 'online' ? '在线' : '离线'}
                  </p>
                </div>
              </div>
            </div>

            {/* 消息列表 */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {currentMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.from_user_id === user?.id ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.from_user_id === user?.id
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-900'
                      }`}
                    >
                      <p>{message.content}</p>
                      <div className="flex items-center justify-between mt-1">
                        <span
                          className={`text-xs ${
                            message.from_user_id === user?.id ? 'text-blue-100' : 'text-gray-500'
                          }`}
                        >
                          {formatTime(message.create_at)}
                        </span>
                        {message.from_user_id === user?.id && (
                          <span
                            className={`text-xs ${
                              message.status === 'read'
                                ? 'text-blue-100'
                                : message.status === 'delivered'
                                  ? 'text-blue-200'
                                  : 'text-blue-300'
                            }`}
                          >
                            {message.status === 'read'
                              ? '已读'
                              : message.status === 'delivered'
                                ? '已送达'
                                : '已发送'}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* 消息输入区域 */}
            <div className="p-4 border-t bg-white">
              <div className="flex space-x-2">
                <Input
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="输入消息..."
                  className="flex-1"
                />
                <Button onClick={handleSendMessage} disabled={!messageInput.trim()}>
                  发送
                </Button>
              </div>
            </div>
          </>
        ) : (
          /* 未选择用户时的占位符 */
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <p className="text-lg mb-2">选择一个用户开始聊天</p>
              <p className="text-sm">从左侧的在线用户列表中选择一个用户</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
