import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { registerSchema } from "@/lib/validations/auth"
import { sendVerificationEmail } from "@/lib/email"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  try {
    const body = await req.json()

    const validatedData = registerSchema.parse(body)

    const existingUser = await prisma.user.findUnique({
      where: { email: validatedData.email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: "Email già registrata" },
        { status: 400 }
      )
    }


    const hashedPassword = await bcrypt.hash(validatedData.password, 10)

    // Generate username from email
    const username = validatedData.email.split('@')[0] + '_' + Math.random().toString(36).substring(2, 6);

    const user = await prisma.user.create({
      data: {
        email: validatedData.email,
        name: validatedData.name,
        username: username,
        passwordHash: hashedPassword,
      },
    })

    // Try to send verification email, but don't block registration if it fails
    try {
      const verificationToken = await prisma.verificationToken.create({
        data: {
          identifier: user.email,
          token: crypto.randomUUID(),
          expires: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      })

      await sendVerificationEmail(user.email, user.name, verificationToken.token)
    } catch (emailError) {
      console.error("Email sending failed (non-blocking):", emailError)
      // Continue anyway - email verification is optional for development
    }

    return NextResponse.json(
      {
        message: "Registrazione completata. Controlla la tua email per verificare l'account.",
        userId: user.id,
      },
      { status: 201 }
    )
  } catch (error) {
    console.error("Registration error:", error)

    if (error instanceof Error && error.name === "ZodError") {
      return NextResponse.json(
        { error: "Dati non validi" },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: "Errore durante la registrazione" },
      { status: 500 }
    )
  }
}
