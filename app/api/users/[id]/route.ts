import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        username: true,
        avatar: true,
        bio: true,
        location: true,
        emailVerified: true,
        phoneVerified: true,
        isTopSeller: true,
        createdAt: true,
        productsCount: true,
        soldCount: true,
        ratingAvg: true,
        reviewCount: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "Utente non trovato" }, { status: 404 });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error("User GET error:", error);
    return NextResponse.json(
      { error: "Errore nel recupero dell'utente" },
      { status: 500 }
    );
  }
}
