import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const token = searchParams.get("token")

    if (!token) {
      return NextResponse.json(
        { error: "Token mancante" },
        { status: 400 }
      )
    }

    const verificationToken = await prisma.verificationToken.findUnique({
      where: { token },
    })

    if (!verificationToken) {
      return NextResponse.json(
        { error: "Token non valido" },
        { status: 400 }
      )
    }

    if (verificationToken.expires < new Date()) {
      return NextResponse.json(
        { error: "Token scaduto" },
        { status: 400 }
      )
    }

    await prisma.user.update({
      where: { email: verificationToken.identifier },
      data: {
        emailVerified: true,
        emailVerifiedAt: new Date(),
      },
    })

    await prisma.verificationToken.delete({
      where: { token },
    })

    return NextResponse.json(
      { message: "Email verificata con successo" },
      { status: 200 }
    )
  } catch (error) {
    console.error("Email verification error:", error)
    return NextResponse.json(
      { error: "Errore durante la verifica" },
      { status: 500 }
    )
  }
}
