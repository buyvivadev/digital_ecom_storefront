import { getServerSession } from 'next-auth'
import { getDynamicAuthOptions } from './next-auth-options'

const getHeaders = async () => {
  const authOptions = await getDynamicAuthOptions()
  const session = await getServerSession(authOptions)

  let token = session?.user?.token

  if (token) {
    // const decoded = JSON.parse(atob(token.split('.')[1]))
    const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const decoded = JSON.parse(atob(base64))
    const isExpired = decoded.exp * 1000 < Date.now()

    if (isExpired) {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/customer/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refreshToken: session?.user?.refreshToken }),
      })

      const refreshed = await res.json()

      token = refreshed.accessToken
    }
  }

  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    authorization: token ? `Bearer ${token}` : '',
  }
}

const getUserServerSession = async () => {
  const authOptions = await getDynamicAuthOptions()

  const session = await getServerSession(authOptions)

  const userInfo = session?.user || null

  return userInfo
}

async function refreshAccessToken(tokenData) {
  try {
    console.log(
      'REFRESHING...',
      tokenData.refreshToken ? 'HAS REFRESH TOKEN ✅' : 'NO REFRESH TOKEN ❌',
    )
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/customer/refresh-token`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        refreshToken: tokenData.refreshToken,
      }),
    })

    const refreshedTokens = await response.json()
    console.log('REFRESH RESULT:', refreshedTokens)

    if (!response.ok) {
      throw refreshedTokens
    }

    return {
      ...tokenData,
      token: refreshedTokens.accessToken,
      refreshToken: refreshedTokens.refreshToken ?? tokenData.refreshToken,
      accessTokenExpires: Date.now() + 15 * 60 * 1000,
    }
  } catch (error) {
    console.error('RefreshAccessTokenError', error)

    return {
      ...tokenData,
      error: 'RefreshAccessTokenError',
    }
  }
}

export { getHeaders, getUserServerSession, refreshAccessToken }
