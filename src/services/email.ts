import nodemailer from 'nodemailer'

export interface EmailTemplate {
  to: string
  subject: string
  html: string
  text?: string
}

export class EmailService {
  private transporter: nodemailer.Transporter | null = null

  constructor() {
    this.initializeTransporter()
  }

  /**
   * Initialize email transporter based on environment
   */
  private initializeTransporter() {
    // Check if running in Node.js environment (server-side)
    if (typeof window === 'undefined') {
      try {
        // Production SMTP configuration
        if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
          this.transporter = nodemailer.createTransporter({
            host: process.env.SMTP_HOST,
            port: parseInt(process.env.SMTP_PORT || '587'),
            secure: process.env.SMTP_SECURE === 'true',
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS
            }
          })
          console.log('✉️ SMTP transporter initialized')
        } 
        // Development: Ethereal Email (fake SMTP service)
        else {
          nodemailer.createTestAccount().then((testAccount) => {
            this.transporter = nodemailer.createTransporter({
              host: 'smtp.ethereal.email',
              port: 587,
              secure: false,
              auth: {
                user: testAccount.user,
                pass: testAccount.pass
              }
            })
            console.log('✉️ Ethereal test transporter initialized')
          })
        }
      } catch (error) {
        console.warn('⚠️ Email service not available in browser environment')
      }
    }
  }

  /**
   * Send email (server-side only)
   */
  async sendEmail(template: EmailTemplate): Promise<boolean> {
    try {
      if (!this.transporter) {
        console.warn('⚠️ Email transporter not available')
        return this.simulateEmailSending(template)
      }

      const info = await this.transporter.sendMail({
        from: `"BreizhTeam Connections" <${process.env.SMTP_FROM || 'noreply@breizhconnections.team'}>`,
        to: template.to,
        subject: template.subject,
        html: template.html,
        text: template.text || this.htmlToText(template.html)
      })

      console.log('✉️ Email sent successfully:', info.messageId)
      
      // For Ethereal Email, log preview URL
      if (process.env.NODE_ENV === 'development') {
        console.log('📧 Preview URL:', nodemailer.getTestMessageUrl(info))
      }

      return true
    } catch (error) {
      console.error('❌ Error sending email:', error)
      return this.simulateEmailSending(template)
    }
  }

  /**
   * Simulate email sending for development/browser environment
   */
  private simulateEmailSending(template: EmailTemplate): boolean {
    console.log('📧 EMAIL SIMULATION - Would send email:')
    console.log('To:', template.to)
    console.log('Subject:', template.subject)
    console.log('HTML:', template.html)
    console.log('---')
    
    // In a real app, you could store this in localStorage or show a toast
    if (typeof window !== 'undefined') {
      // Browser environment - could show email content in modal
      const emailData = {
        ...template,
        timestamp: new Date().toISOString(),
        status: 'simulated'
      }
      
      // Store in localStorage for debugging
      const simulatedEmails = JSON.parse(localStorage.getItem('simulatedEmails') || '[]')
      simulatedEmails.push(emailData)
      localStorage.setItem('simulatedEmails', JSON.stringify(simulatedEmails))
    }

    return true
  }

  /**
   * Convert HTML to plain text (basic implementation)
   */
  private htmlToText(html: string): string {
    return html
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/\s+/g, ' ') // Normalize whitespace
      .trim()
  }

  /**
   * Create magic link email template
   */
  createMagicLinkEmail(email: string, magicLinkUrl: string): EmailTemplate {
    return {
      to: email,
      subject: '🌊 Votre lien de connexion BreizhTeam',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Connexion BreizhTeam</title>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .logo { color: #f39200; font-size: 24px; font-weight: bold; }
            .button { 
              display: inline-block; 
              background: #f39200; 
              color: white; 
              padding: 15px 30px; 
              text-decoration: none; 
              border-radius: 8px; 
              font-weight: bold;
              margin: 20px 0;
            }
            .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">🌊 BreizhTeam Connections</div>
              <p>Là où le réseautage prend une nouvelle dimension</p>
            </div>
            
            <h2>Connexion automatique</h2>
            
            <p>Bonjour,</p>
            
            <p>Vous avez demandé un lien de connexion automatique pour accéder à votre espace BreizhTeam Connections.</p>
            
            <p>Cliquez sur le bouton ci-dessous pour vous connecter instantanément :</p>
            
            <div style="text-align: center;">
              <a href="${magicLinkUrl}" class="button">
                🌊 Accéder à mon espace
              </a>
            </div>
            
            <p><strong>⏰ Ce lien expire dans 24 heures</strong> pour votre sécurité.</p>
            
            <div class="footer">
              <p>Si vous n'avez pas demandé ce lien, vous pouvez ignorer cet email en toute sécurité.</p>
              <p>Cet email a été envoyé par BreizhTeam Connections.</p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
        BreizhTeam Connections - Connexion automatique
        
        Vous avez demandé un lien de connexion automatique.
        
        Accédez à votre espace : ${magicLinkUrl}
        
        Ce lien expire dans 24 heures pour votre sécurité.
        
        Si vous n'avez pas demandé ce lien, ignorez cet email.
      `
    }
  }

  /**
   * Test email configuration
   */
  async testEmailConfiguration(): Promise<{ success: boolean; message: string }> {
    try {
      if (!this.transporter) {
        return { 
          success: false, 
          message: 'Transporter not initialized. Running in simulation mode.' 
        }
      }

      // Verify SMTP connection
      await this.transporter.verify()
      
      return { 
        success: true, 
        message: 'Email configuration is working correctly!' 
      }
    } catch (error) {
      return { 
        success: false, 
        message: `Email configuration error: ${error instanceof Error ? error.message : 'Unknown error'}` 
      }
    }
  }
}

export const emailService = new EmailService()