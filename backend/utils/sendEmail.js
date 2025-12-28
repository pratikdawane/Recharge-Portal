const sgMail = require('@sendgrid/mail');

// Initialize SendGrid with API key from environment
const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY;
const FROM_EMAIL = process.env.SENDGRID_FROM_EMAIL || 'noreply@rechargeportal.com';
const FROM_NAME = process.env.SENDGRID_FROM_NAME || 'Recharge Portal';

if (SENDGRID_API_KEY && SENDGRID_API_KEY.startsWith('SG.')) {
  sgMail.setApiKey(SENDGRID_API_KEY);
  console.log('-------------------------------------------');
  console.log('✅ SendGrid: API Key format is VALID (SG. prefix detected)');
  console.log('✅ SendGrid: Initialized successfully');
  console.log('-------------------------------------------');
} else {
  console.log('-------------------------------------------');
  console.warn('❌ SendGrid: API Key is MISSING or INVALID');
  console.warn('Reason: Your key must start with "SG."');
  console.warn('Current Key starts with:', SENDGRID_API_KEY ? SENDGRID_API_KEY.substring(0, 3) + '...' : 'nothing');
  console.warn('Status: Emails will be logged to CONSOLE ONLY.');
  console.log('-------------------------------------------');
}

/**
 * Generate professional HTML email template for OTP
 * @param {string} otp - The 6-digit OTP code
 * @param {string} type - Either 'login' or 'reset'
 * @returns {string} HTML email template
 */
const generateOTPEmailTemplate = (otp, type) => {
  const isLogin = type === 'login';
  const title = isLogin ? 'Your Login Code' : 'Password Reset Code';
  const description = isLogin 
    ? 'Use this code to securely log in to your account' 
    : 'Use this code to reset your password';

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Arial, sans-serif; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px;">
      <table role="presentation" style="width: 100%; max-width: 600px; margin: 0 auto; background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
        
        <!-- Header with Gradient -->
        <tr>
          <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 30px; text-align: center;">
            <h1 style="margin: 0; color: white; font-size: 28px; font-weight: 700; letter-spacing: -0.5px;">
              🔐 ${title}
            </h1>
            <p style="margin: 10px 0 0 0; color: rgba(255,255,255,0.9); font-size: 15px;">
              ${description}
            </p>
          </td>
        </tr>

        <!-- OTP Code Section -->
        <tr>
          <td style="padding: 50px 30px; text-align: center;">
            <p style="margin: 0 0 20px 0; color: #4a5568; font-size: 16px; line-height: 1.6;">
              ${isLogin ? 'Your one-time login code is:' : 'Your password reset code is:'}
            </p>
            
            <!-- OTP Display -->
            <div style="background: linear-gradient(135deg, #f6f8fb 0%, #e9ecf4 100%); border: 3px solid #667eea; border-radius: 16px; padding: 30px; margin: 20px auto; max-width: 300px;">
              <div style="font-size: 48px; font-weight: 800; color: #667eea; letter-spacing: 8px; font-family: 'Courier New', monospace;">
                ${otp}
              </div>
            </div>

            <p style="margin: 25px 0 0 0; color: #718096; font-size: 14px; line-height: 1.6;">
              This code will expire in <strong style="color: #e53e3e;">5 minutes</strong>
            </p>
          </td>
        </tr>

        <!-- Security Warning -->
        <tr>
          <td style="padding: 0 30px 40px 30px;">
            <div style="background: #fff5f5; border-left: 4px solid #e53e3e; padding: 20px; border-radius: 8px;">
              <p style="margin: 0; color: #742a2a; font-size: 14px; line-height: 1.6;">
                <strong>🛡️ Security Notice:</strong><br>
                Never share this code with anyone. Our team will never ask for your OTP code via phone, email, or any other method.
              </p>
            </div>
          </td>
        </tr>

        <!-- Additional Info -->
        <tr>
          <td style="padding: 0 30px 40px 30px; text-align: center;">
            <p style="margin: 0; color: #718096; font-size: 14px; line-height: 1.6;">
              ${isLogin 
                ? "If you didn't request this login code, please ignore this email or contact our support team if you're concerned about your account security." 
                : "If you didn't request a password reset, please ignore this email. Your password will remain unchanged."}
            </p>
          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td style="background: #f7fafc; padding: 30px; text-align: center; border-top: 1px solid #e2e8f0;">
            <p style="margin: 0 0 10px 0; color: #4a5568; font-size: 16px; font-weight: 600;">
              Recharge Portal
            </p>
            <p style="margin: 0; color: #a0aec0; font-size: 13px;">
              © ${new Date().getFullYear()} Recharge Portal. All rights reserved.
            </p>
            <p style="margin: 15px 0 0 0; color: #a0aec0; font-size: 12px;">
              Need help? Contact us at <a href="mailto:support@rechargeportal.com" style="color: #667eea; text-decoration: none;">support@rechargeportal.com</a>
            </p>
          </td>
        </tr>

      </table>
    </body>
    </html>
  `;
};

/**
 * Send OTP email via SendGrid
 * @param {string} to - Recipient email address
 * @param {string} otp - 6-digit OTP code
 * @param {string} type - Either 'login' or 'reset'
 * @returns {Promise<void>}
 */
const sendOTPEmail = async (to, otp, type = 'login') => {
  const isLogin = type === 'login';
  const subject = isLogin ? '🔐 Your Login Code' : '🔑 Password Reset Code';

  const msg = {
    to,
    from: {
      email: FROM_EMAIL,
      name: FROM_NAME
    },
    subject,
    html: generateOTPEmailTemplate(otp, type),
    // Plain text fallback
    text: `Your OTP code is: ${otp}\n\nThis code will expire in 5 minutes.\n\n${
      isLogin 
        ? "Use this code to log in to your account." 
        : "Use this code to reset your password."
    }\n\nIf you didn't request this, please ignore this email.\n\n- Recharge Portal Team`
  };

  // Always log to console for debugging/development
  console.log('\n📧 ===== OTP DEBUG LOG =====');
  console.log(`To: ${to}`);
  console.log(`Subject: ${subject}`);
  console.log(`OTP Code: ${otp}`);
  console.log(`Type: ${type}`);
  console.log('============================\n');

  try {
    // Check if API key is in correct SendGrid format (must start with SG.)
    if (!SENDGRID_API_KEY || !SENDGRID_API_KEY.startsWith('SG.')) {
      console.warn('⚠ skipping SendGrid delivery: API key is missing or does not start with "SG."');
      console.warn('Check your .env file and ensure SENDGRID_API_KEY is correct.');
      return;
    }

    await sgMail.send(msg);
    console.log(`✓ OTP email sent successfully to ${to}`);
  } catch (error) {
    console.error('✗ SendGrid Delivery Failed:', error.response?.body || error.message);
    
    // If it fails, the user already has the code in the "OTP DEBUG LOG" above
    console.warn('Check if your SENDGRID_FROM_EMAIL is verified in SendGrid dashboard.');
  }
};

module.exports = {
  sendOTPEmail
};
