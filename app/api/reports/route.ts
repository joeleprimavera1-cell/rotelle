import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
  }

  const body = await request.json();
  const { reason, notes, productId, userId } = body;

  if (!reason) {
    return NextResponse.json({ error: "Motivazione richiesta" }, { status: 400 });
  }

  if (!productId && !userId) {
    return NextResponse.json(
      { error: "Prodotto o utente richiesto" },
      { status: 400 }
    );
  }

  const report = await prisma.report.create({
    data: {
      reason,
      notes: notes || "",
      reporterUserId: session.user.id,
      productId: productId || null,
      userId: userId || null,
      status: "pendente",
    },
  });

  return NextResponse.json(report, { status: 201 });
}
