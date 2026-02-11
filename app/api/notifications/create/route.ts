import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
  }

  const body = await request.json();
  const { type, title, message, link } = body;

  if (!type || !title || !message) {
    return NextResponse.json(
      { error: "Tipo, titolo e messaggio richiesti" },
      { status: 400 }
    );
  }

  const notification = await prisma.notification.create({
    data: {
      id: crypto.randomUUID(),
      type,
      title,
      message,
      link,
      userId: session.user.id,
      read: false,
    },
  });

  return NextResponse.json(notification, { status: 201 });
}
