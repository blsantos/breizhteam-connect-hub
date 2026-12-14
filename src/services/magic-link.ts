import { baserowService } from './baserow'
import { breizhteamService } from './breizhteam'

export interface MagicLinkRequest {
  email: string
  redirectUrl?: string
  expiresInHours?: number
}

export interface MagicLinkData {
  token: string
  email: string
  expiresAt: string
  redirectUrl?: string
  used: boolean
}

export class MagicLinkService {
  private readonly MAGIC_LINK_EXPIRY_HOURS = 24 // 24 heures par défaut
  private readonly TABLE_ID = '796' // Table participants

  /**
   * Generate a magic link token
   */
  private generateToken(): string {
    const timestamp = Date.now().toString(36)
    const random = Math.random().toString(36).substr(2, 9)
    return `ml_${timestamp}_${random}`
  }

  /**
   * Create magic link for a user
   */
  async createMagicLink(request: MagicLinkRequest): Promise<string> {
    try {
      // Check if user exists
      const participants = await breizhteamService.getParticipants()
      const user = participants.find(p => p.email.toLowerCase() === request.email.toLowerCase())
      
      if (!user) {
        throw new Error('Aucun compte trouvé avec cet email')
      }

      // Generate magic link token
      const token = this.generateToken()
      const expiresAt = new Date()
      expiresAt.setHours(expiresAt.getHours() + (request.expiresInHours || this.MAGIC_LINK_EXPIRY_HOURS))

      const magicLinkData: MagicLinkData = {
        token,
        email: request.email,
        expiresAt: expiresAt.toISOString(),
        redirectUrl: request.redirectUrl || '/dashboard',
        used: false
      }

      // Update user record with magic link in lien_magik field
      // Assuming field ID for lien_magik (you'll need to verify this)
      const magicLinkField = 'field_xxxx' // Replace with actual field ID for lien_magik

      const updateData = {
        [magicLinkField]: JSON.stringify(magicLinkData)
      }

      await baserowService.updateRecord(this.TABLE_ID, user.id.toString(), updateData)

      console.log('🔧 Magic link created for:', request.email, 'Token:', token)

      return token
    } catch (error) {
      console.error('Error creating magic link:', error)
      throw error
    }
  }

  /**
   * Generate magic link URL
   */
  generateMagicLinkUrl(token: string): string {
    const baseUrl = window.location.origin
    return `${baseUrl}/auth/magic-link?token=${token}`
  }

  /**
   * Send magic link by email
   */
  async sendMagicLinkEmail(email: string, token: string): Promise<boolean> {
    try {
      const magicLinkUrl = this.generateMagicLinkUrl(token)
      
      // Import email service dynamically to avoid Node.js dependency issues in browser
      const { emailService } = await import('./email')
      
      // Create email template
      const emailTemplate = emailService.createMagicLinkEmail(email, magicLinkUrl)
      
      // Send email (will fallback to simulation if email service not available)
      const emailSent = await emailService.sendEmail(emailTemplate)
      
      if (emailSent) {
        console.log('✉️ Magic link email sent successfully to:', email)
      } else {
        console.log('⚠️ Magic link email simulated for:', email)
      }
      
      return emailSent
    } catch (error) {
      console.error('Error sending magic link email:', error)
      return false
    }
  }

  /**
   * Verify and consume magic link
   */
  async verifyMagicLink(token: string): Promise<{ valid: boolean; user?: any; redirectUrl?: string }> {
    try {
      console.log('🔧 Verifying magic link token:', token)

      // Get all participants and search for the magic link
      const participants = await breizhteamService.getParticipants()
      
      for (const participant of participants) {
        // Check if this participant has the magic link token
        // You'll need to map the lien_magik field properly
        const magicLinkRaw = participant.lienMagik // Adjust field name as needed
        
        if (magicLinkRaw) {
          try {
            const magicLinkData: MagicLinkData = JSON.parse(magicLinkRaw)
            
            if (magicLinkData.token === token) {
              // Check if token is expired
              const now = new Date()
              const expiresAt = new Date(magicLinkData.expiresAt)
              
              if (now > expiresAt) {
                console.log('🔧 Magic link expired')
                return { valid: false }
              }

              // Check if already used
              if (magicLinkData.used) {
                console.log('🔧 Magic link already used')
                return { valid: false }
              }

              // Mark as used
              magicLinkData.used = true
              const updateData = {
                [participant.lienMagik]: JSON.stringify(magicLinkData)
              }
              
              await baserowService.updateRecord(this.TABLE_ID, participant.id.toString(), updateData)

              console.log('🔧 Magic link verified for user:', participant.email)

              return {
                valid: true,
                user: participant,
                redirectUrl: magicLinkData.redirectUrl
              }
            }
          } catch (parseError) {
            // Invalid JSON in lien_magik field, skip
            continue
          }
        }
      }

      console.log('🔧 Magic link token not found or invalid')
      return { valid: false }
      
    } catch (error) {
      console.error('Error verifying magic link:', error)
      return { valid: false }
    }
  }

  /**
   * Clean expired magic links (maintenance function)
   */
  async cleanExpiredMagicLinks(): Promise<number> {
    try {
      const participants = await breizhteamService.getParticipants()
      let cleanedCount = 0
      
      for (const participant of participants) {
        const magicLinkRaw = participant.lienMagik
        
        if (magicLinkRaw) {
          try {
            const magicLinkData: MagicLinkData = JSON.parse(magicLinkRaw)
            const now = new Date()
            const expiresAt = new Date(magicLinkData.expiresAt)
            
            if (now > expiresAt) {
              // Clear expired magic link
              const updateData = {
                [participant.lienMagik]: null
              }
              
              await baserowService.updateRecord(this.TABLE_ID, participant.id.toString(), updateData)
              cleanedCount++
            }
          } catch (parseError) {
            // Invalid JSON, clear it
            const updateData = {
              [participant.lienMagik]: null
            }
            
            await baserowService.updateRecord(this.TABLE_ID, participant.id.toString(), updateData)
            cleanedCount++
          }
        }
      }

      console.log(`🧹 Cleaned ${cleanedCount} expired magic links`)
      return cleanedCount
      
    } catch (error) {
      console.error('Error cleaning expired magic links:', error)
      return 0
    }
  }
}

export const magicLinkService = new MagicLinkService()