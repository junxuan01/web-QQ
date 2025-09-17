'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useId, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/stores/auth'

export default function LoginPage() {
  const router = useRouter()
  const { login, isLoading, error, clearError } = useAuthStore()

  // 为每个输入字段生成唯一ID
  const usernameId = useId()
  const passwordId = useId()

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })

  const [validationErrors, setValidationErrors] = useState<{
    username?: string
    password?: string
  }>({})

  const validateForm = () => {
    const errors: typeof validationErrors = {}

    if (!formData.username.trim()) {
      errors.username = '请输入用户名'
    }

    if (!formData.password) {
      errors.password = '请输入密码'
    } else if (formData.password.length < 6) {
      errors.password = '密码长度不能少于6位'
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    console.log('handleSubmit 被调用')
    e.preventDefault()
    e.stopPropagation()

    console.log('表单数据:', formData)

    if (!validateForm()) {
      console.log('表单验证失败')
      return
    }

    console.log('开始调用登录API')
    try {
      clearError()
      await login(formData)
      console.log('登录成功，准备跳转')
      router.push('/chat')
    } catch (error) {
      console.error('登录失败详情:', error)
      // 检查是否是网络错误
      if (error && typeof error === 'object' && 'message' in error) {
        console.error('错误信息:', (error as Error).message)
      }
    }
  }

  const handleInputChange =
    (field: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }))

      // 清除该字段的验证错误
      if (validationErrors[field]) {
        setValidationErrors((prev) => ({
          ...prev,
          [field]: undefined,
        }))
      }
    }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">欢迎回来</CardTitle>
          <CardDescription>请登录您的账户</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor={usernameId}>用户名</Label>
              <Input
                id={usernameId}
                type="text"
                value={formData.username}
                onChange={handleInputChange('username')}
                placeholder="请输入用户名"
                className={validationErrors.username ? 'border-red-500' : ''}
                disabled={isLoading}
              />
              {validationErrors.username && (
                <p className="text-red-500 text-sm">{validationErrors.username}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor={passwordId}>密码</Label>
              <Input
                id={passwordId}
                type="password"
                value={formData.password}
                onChange={handleInputChange('password')}
                placeholder="请输入密码"
                className={validationErrors.password ? 'border-red-500' : ''}
                disabled={isLoading}
              />
              {validationErrors.password && (
                <p className="text-red-500 text-sm">{validationErrors.password}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? '登录中...' : '登录1'}
            </Button>

            <div className="text-center text-sm text-gray-600">
              还没有账户？
              <Link href="/register" className="text-blue-600 hover:underline ml-1">
                立即注册
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
