// dynamicSettings.js

import Google from 'next-auth/providers/google'
import GitHub from 'next-auth/providers/github'
import Facebook from 'next-auth/providers/facebook'
import Credentials from 'next-auth/providers/credentials'

import { loginCustomer, signUpWithOauthProvider } from '@services/CustomerServices'
import { getStoreSecretKeys } from '@services/SettingServices'

async function refreshAccessToken(token) {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/customer/refresh`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        refreshToken: token.refreshToken,
      }),
    })

    const refreshedTokens = await response.json()

    // console.log('REFRESH RESPONSE:', refreshedTokens)

    if (!response.ok) {
      throw refreshedTokens
    }

    return {
      ...token,
      token: refreshedTokens.accessToken,
      refreshToken: refreshedTokens.refreshToken ?? token.refreshToken,
      accessTokenExpires:
        Date.now() +
        (refreshedTokens.expiresIn ? refreshedTokens.expiresIn * 1000 : 15 * 60 * 1000),
      error: undefined,
    }
  } catch (error) {
    console.error('RefreshAccessTokenError:', error)

    return {
      ...token,
      error: 'RefreshAccessTokenError',
    }
  }
}

// ✅ cache แค่ storeSetting ไม่ cache authOptions ทั้งก้อน
let cachedStoreSetting = null

export const getDynamicAuthOptions = async () => {
  if (!cachedStoreSetting) {
    const { storeSetting } = await getStoreSecretKeys()
    cachedStoreSetting = storeSetting
  }

  const providers = [
    Google({
      clientId: cachedStoreSetting?.google_id || '',
      clientSecret: cachedStoreSetting?.google_secret || '',
    }),

    GitHub({
      clientId: cachedStoreSetting?.github_id || '',
      clientSecret: cachedStoreSetting?.github_secret || '',
    }),

    Facebook({
      clientId: cachedStoreSetting?.facebook_id || '',
      clientSecret: cachedStoreSetting?.facebook_secret || '',
    }),

    Credentials({
      name: 'Credentials',

      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },

      authorize: async (credentials) => {
        const { userInfo, error } = await loginCustomer(credentials)

        // console.log('LOGIN RESPONSE:', userInfo)

        if (error) {
          throw new Error(error)
        }

        return userInfo
      },
    }),
  ]

  const authOptions = {
    providers,

    callbacks: {
      async signIn({ user, account }) {
        if (account.provider !== 'credentials') {
          try {
            const { res, error } = await signUpWithOauthProvider(user)

            if (error) {
              console.error('OAuth sign-in error:', error)
              return false
            }

            if (res.token) {
              user.token = res.token
              user.refreshToken = res.refreshToken
              user.expiresIn = res.expiresIn || 900
              user._id = res._id
              user.address = res.address
              user.phone = res.phone
              user.image = res.image
            } else {
              return false
            }
          } catch (error) {
            return false
          }
        }

        return true
      },

      async jwt({ token, user, trigger, session }) {
        // login ครั้งแรก
        if (user) {
          token.id = user._id
          token.name = user.name
          token.email = user.email
          token.address = user.address
          token.phone = user.phone
          token.image = user.image
          token.token = user.token
          token.refreshToken = user.refreshToken
          token.accessTokenExpires =
            Date.now() + (user.expiresIn ? user.expiresIn * 1000 : 15 * 60 * 1000)

          return token
        }

        // update session
        if (trigger === 'update' && session) {
          return { ...token, ...session.user }
        }

        // token ยังไม่หมด
        if (token.accessTokenExpires && Date.now() < token.accessTokenExpires) {
          return token
        }

        // refresh token
        return await refreshAccessToken(token)
      },

      async session({ session, token }) {
        session.user.id = token.id
        session.user.name = token.name
        session.user.email = token.email
        session.user.address = token.address
        session.user.phone = token.phone
        session.user.image = token.image
        session.user.token = token.token
        session.user.refreshToken = token.refreshToken
        session.error = token.error

        return session
      },

      async redirect({ url, baseUrl }) {
        return url.startsWith(baseUrl) ? url : `${baseUrl}/user/dashboard`
      },
    },

    secret: process.env.NEXTAUTH_SECRET,

    session: {
      strategy: 'jwt',
    },
  }

  return authOptions
}
