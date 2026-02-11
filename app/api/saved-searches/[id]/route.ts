import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  const params = await context.params;

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
  }

  const search = await prisma.savedSearch.findFirst({
    where: {
      id: params.id,
      userId: session.user.id,
    },
  });

  if (!search) {
    return NextResponse.json(
      { error: "Ricerca salvata non trovata" },
      { status: 404 }
    );
  }

  await prisma.savedSearch.delete({
    where: { id: params.id },
  });

  return NextResponse.json({ success: true });
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  const params = await context.params;

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
  }

  const search = await prisma.savedSearch.findFirst({
    where: {
      id: params.id,
      userId: session.user.id,
    },
  });

  if (!search) {
    return NextResponse.json(
      { error: "Ricerca salvata non trovata" },
      { status: 404 }
    );
  }

  const body = await request.json();
  const { notificationFrequency } = body;

  const updated = await prisma.savedSearch.update({
    where: { id: params.id },
    data: { notificationFrequency },
  });

  return NextResponse.json(updated);
}
