import { DefaultSession, DefaultUser } from 'next-auth'
import { JWT, DefaultJWT } from 'next-auth/jwt'

declare module 'next-auth' {
  interface Session {
    user: {
      id: string
    } & DefaultSession['user']
  }

  interface User extends DefaultUser {
    id: string
    profile?: any
    subscription?: any
    usageLimits?: any
    userProgress?: any
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    userId: string
    profile?: any
    subscription?: any
    usageLimits?: any
    userProgress?: any
  }
}