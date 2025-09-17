import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

// 需要认证的路径
const protectedPaths = ['/chat']

// 认证页面路径
const authPaths = ['/login', '/register']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // 获取认证状态（从cookie或其他存储中）
  const authCookie = request.cookies.get('auth-storage')
  let isAuthenticated = false

  if (authCookie) {
    try {
      const authData = JSON.parse(authCookie.value)
      isAuthenticated = authData.state?.isAuthenticated || false
    } catch {
      // cookie格式错误，视为未认证
      isAuthenticated = false
    }
  }

  // 如果访问需要认证的页面但未认证，重定向到登录页
  if (protectedPaths.some((path) => pathname.startsWith(path)) && !isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // 如果已认证用户访问认证页面，重定向到聊天页面
  if (authPaths.some((path) => pathname.startsWith(path)) && isAuthenticated) {
    return NextResponse.redirect(new URL('/chat', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
