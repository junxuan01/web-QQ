'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useId, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuthStore } from '@/stores/auth'

export default function RegisterPage() {
  const router = useRouter()
  const { register, isLoading, error, clearError } = useAuthStore()

  // 为每个输入字段生成唯一ID
  const usernameId = useId()
  const nicknameId = useId()
  const passwordId = useId()
  const confirmPasswordId = useId()

  const [formData, setFormData] = useState({
    username: '',
    nickname: '',
    password: '',
    confirmPassword: '',
  })

  const [validationErrors, setValidationErrors] = useState<{
    username?: string
    nickname?: string
    password?: string
    confirmPassword?: string
  }>({})

  const validateForm = () => {
    const errors: typeof validationErrors = {}

    if (!formData.username.trim()) {
      errors.username = '请输入用户名'
    } else if (formData.username.length < 3) {
      errors.username = '用户名长度不能少于3位'
    }

    if (!formData.nickname.trim()) {
      errors.nickname = '请输入昵称'
    } else if (formData.nickname.length < 1 || formData.nickname.length > 50) {
      errors.nickname = '昵称长度应在1-50个字符之间'
    }

    if (!formData.password) {
      errors.password = '请输入密码'
    } else if (formData.password.length < 6) {
      errors.password = '密码长度不能少于6位'
    }

    if (!formData.confirmPassword) {
      errors.confirmPassword = '请确认密码'
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = '两次输入的密码不一致'
    }

    setValidationErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    try {
      clearError()
      await register({
        username: formData.username,
        nickname: formData.nickname,
        password: formData.password,
      })
      router.push('/chat')
    } catch (error) {
      // 错误已经在store中处理
      console.error('注册失败:', error)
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
          <CardTitle className="text-2xl font-bold">创建账户</CardTitle>
          <CardDescription>请填写注册信息</CardDescription>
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
              <Label htmlFor={nicknameId}>昵称</Label>
              <Input
                id={nicknameId}
                type="text"
                value={formData.nickname}
                onChange={handleInputChange('nickname')}
                placeholder="请输入昵称"
                className={validationErrors.nickname ? 'border-red-500' : ''}
                disabled={isLoading}
              />
              {validationErrors.nickname && (
                <p className="text-red-500 text-sm">{validationErrors.nickname}</p>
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

            <div className="space-y-2">
              <Label htmlFor={confirmPasswordId}>确认密码</Label>
              <Input
                id={confirmPasswordId}
                type="password"
                value={formData.confirmPassword}
                onChange={handleInputChange('confirmPassword')}
                placeholder="请再次输入密码"
                className={validationErrors.confirmPassword ? 'border-red-500' : ''}
                disabled={isLoading}
              />
              {validationErrors.confirmPassword && (
                <p className="text-red-500 text-sm">{validationErrors.confirmPassword}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? '注册中...' : '注册'}
            </Button>

            <div className="text-center text-sm text-gray-600">
              已有账户？
              <Link href="/login" className="text-blue-600 hover:underline ml-1">
                立即登录
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
