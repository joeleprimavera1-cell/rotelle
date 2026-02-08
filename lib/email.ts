import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
})

export async function sendVerificationEmail(
  email: string,
  name: string,
  token: string
) {
  const verificationUrl = `${process.env.NEXTAUTH_URL}/auth/verify-email?token=${token}`

  const mailOptions = {
    from: process.env.SMTP_FROM || "noreply@rotella.com",
    to: email,
    subject: "Verifica il tuo account Rotella.com",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #2563eb;">Benvenuto su Rotella.com, ${name}!</h1>
        <p>Grazie per esserti registrato. Per completare la registrazione, clicca sul pulsante qui sotto per verificare il tuo indirizzo email:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${verificationUrl}" style="background-color: #2563eb; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
            Verifica Email
          </a>
        </div>
        <p style="color: #666; font-size: 14px;">Se non hai creato un account, puoi ignorare questa email.</p>
        <p style="color: #666; font-size: 14px;">Il link scadrà tra 24 ore.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
        <p style="color: #999; font-size: 12px;">Rotella.com - Marketplace del Pattinaggio</p>
      </div>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    console.log(`Verification email sent to ${email}`)
  } catch (error) {
    console.error("Error sending verification email:", error)
    throw error
  }
}

export async function sendPasswordResetEmail(
  email: string,
  name: string,
  token: string
) {
  const resetUrl = `${process.env.NEXTAUTH_URL}/auth/reset-password?token=${token}`

  const mailOptions = {
    from: process.env.SMTP_FROM || "noreply@rotella.com",
    to: email,
    subject: "Reimposta la tua password - Rotella.com",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #2563eb;">Reimposta la tua password</h1>
        <p>Ciao ${name},</p>
        <p>Hai richiesto di reimpostare la tua password. Clicca sul pulsante qui sotto per procedere:</p>
        <div style="text-align: center; margin: 30px 0;">
          <a href="${resetUrl}" style="background-color: #2563eb; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
            Reimposta Password
          </a>
        </div>
        <p style="color: #666; font-size: 14px;">Se non hai richiesto il reset della password, puoi ignorare questa email.</p>
        <p style="color: #666; font-size: 14px;">Il link scadrà tra 1 ora.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;" />
        <p style="color: #999; font-size: 12px;">Rotella.com - Marketplace del Pattinaggio</p>
      </div>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    console.log(`Password reset email sent to ${email}`)
  } catch (error) {
    console.error("Error sending password reset email:", error)
    throw error
  }
}
