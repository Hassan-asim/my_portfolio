// Gmail Service for sending emails
class GmailService {
  constructor() {
    this.clientId = import.meta.env.VITE_GMAIL_CLIENT_ID;
    this.clientSecret = import.meta.env.VITE_GMAIL_CLIENT_SECRET;
    this.refreshToken = import.meta.env.VITE_OAUTH_REFRESH_TOKEN;
    this.senderEmail = import.meta.env.VITE_SENDER_EMAIL;
  }

  async sendEmail(recipientEmail, subject, message, senderName, senderEmail) {
    try {
      // Get access token using refresh token
      const accessToken = await this.getAccessToken();
      
      // Create email content
      const emailContent = this.createEmailContent(recipientEmail, subject, message, senderName, senderEmail);
      
      // Send email via Gmail API
      const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          raw: emailContent
        })
      });

      if (!response.ok) {
        throw new Error(`Gmail API error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      throw error;
    }
  }

  async getAccessToken() {
    try {
      const response = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          client_id: this.clientId,
          client_secret: this.clientSecret,
          refresh_token: this.refreshToken,
          grant_type: 'refresh_token'
        })
      });

      if (!response.ok) {
        throw new Error(`OAuth error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data.access_token;
    } catch (error) {
      throw error;
    }
  }

  createEmailContent(recipientEmail, subject, message, senderName, senderEmail) {
    const email = [
      `To: ${recipientEmail}`,
      `From: ${this.senderEmail}`,
      `Subject: ${subject}`,
      'Content-Type: text/html; charset=utf-8',
      '',
      `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #60a5fa, #818cf8, #a78bfa); padding: 20px; border-radius: 10px; margin-bottom: 20px;">
          <h2 style="color: white; margin: 0; text-align: center;">New Message from Portfolio Contact Form</h2>
        </div>
        
        <div style="background: #f8fafc; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
          <h3 style="color: #1e293b; margin-top: 0;">Contact Details:</h3>
          <p><strong>Name:</strong> ${senderName}</p>
          <p><strong>Email:</strong> ${senderEmail}</p>
          <p><strong>Subject:</strong> ${subject}</p>
        </div>
        
        <div style="background: white; padding: 20px; border-radius: 10px; border-left: 4px solid #60a5fa;">
          <h3 style="color: #1e293b; margin-top: 0;">Message:</h3>
          <p style="line-height: 1.6; color: #374151;">${message.replace(/\n/g, '<br>')}</p>
        </div>
        
        <div style="text-align: center; margin-top: 20px; padding: 15px; background: #f1f5f9; border-radius: 10px;">
          <p style="color: #64748b; margin: 0; font-size: 14px;">
            This message was sent from the Sufi Hassan Asim Portfolio contact form.
          </p>
        </div>
      </div>`
    ].join('\n');

    // Encode the email content in base64url format
    return btoa(email)
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
  }
}

export default new GmailService();
