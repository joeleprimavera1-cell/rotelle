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
    const body = await request.json();
    const { status } = body;

    if (!["attivo", "venduto", "archiviato"].includes(status)) {
      return NextResponse.json(
        { error: "Stato non valido. Usa: attivo, venduto, archiviato" },
        { status: 400 }
      );
    }

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Annuncio non trovato" }, { status: 404 });
    }
    if (existing.userId !== session.user.id) {
      return NextResponse.json({ error: "Non autorizzato" }, { status: 403 });
    }

    const product = await prisma.product.update({
      where: { id },
      data: { status: status as "attivo" | "venduto" | "archiviato" },
    });

    if (status === "venduto" && existing.status !== "venduto") {
      await prisma.user.update({
        where: { id: session.user.id },
        data: { soldCount: { increment: 1 } },
      });
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Product status PATCH error:", error);
    return NextResponse.json(
      { error: "Errore nel cambio di stato" },
      { status: 500 }
    );
  }
}
