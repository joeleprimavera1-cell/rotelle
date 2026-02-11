import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const { id } = await params;

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Annuncio non trovato" }, { status: 404 });
    }
    if (existing.userId !== session.user.id) {
      return NextResponse.json({ error: "Non autorizzato" }, { status: 403 });
    }

    const product = await prisma.product.update({
      where: { id },
      data: { updatedAt: new Date() },
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Product boost PATCH error:", error);
    return NextResponse.json(
      { error: "Errore nel rilancio dell'annuncio" },
      { status: 500 }
    );
  }
}
