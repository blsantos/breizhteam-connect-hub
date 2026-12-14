export interface GoogleOAuthConfig {
  clientId: string
  redirectUri: string
  scopes: string[]
}

export const googleOAuthConfig: GoogleOAuthConfig = {
  clientId: process.env.VITE_GOOGLE_OAUTH_CLIENT_ID || '',
  redirectUri: `${window.location.origin}/auth/google/callback`,
  scopes: [
    'openid',
    'email', 
    'profile'
  ]
}

export interface GoogleUserInfo {
  id: string
  email: string
  name: string
  given_name: string
  family_name: string
  picture: string
  verified_email: boolean
}

export class GoogleOAuthService {
  private config: GoogleOAuthConfig

  constructor(config: GoogleOAuthConfig) {
    this.config = config
  }

  /**
   * Generate Google OAuth login URL
   */
  getAuthUrl(): string {
    const params = new URLSearchParams({
      client_id: this.config.clientId,
      redirect_uri: this.config.redirectUri,
      scope: this.config.scopes.join(' '),
      response_type: 'code',
      access_type: 'offline',
      prompt: 'consent'
    })

    return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`
  }

  /**
   * Exchange authorization code for access token
   */
  async exchangeCodeForToken(code: string): Promise<string> {
    const tokenEndpoint = 'https://oauth2.googleapis.com/token'
    
    const body = new URLSearchParams({
      client_id: this.config.clientId,
      client_secret: process.env.VITE_GOOGLE_OAUTH_CLIENT_SECRET || '',
      code: code,
      grant_type: 'authorization_code',
      redirect_uri: this.config.redirectUri
    })

    const response = await fetch(tokenEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: body.toString()
    })

    if (!response.ok) {
      throw new Error('Failed to exchange code for token')
    }

    const data = await response.json()
    return data.access_token
  }

  /**
   * Get user info from Google API
   */
  async getUserInfo(accessToken: string): Promise<GoogleUserInfo> {
    const response = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
      headers: {
        'Authorization': `Bearer ${accessToken}`
      }
    })

    if (!response.ok) {
      throw new Error('Failed to fetch user info')
    }

    return await response.json()
  }

  /**
   * Initiate Google OAuth flow
   */
  login(): void {
    window.location.href = this.getAuthUrl()
  }
}

export const googleOAuthService = new GoogleOAuthService(googleOAuthConfig)