import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  const params = await context.params;

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
  }

  const conversation = await prisma.conversation.findFirst({
    where: {
      id: params.id,
      ConversationParticipant: {
        some: {
          userId: session.user.id,
        },
      },
    },
    include: {
      ConversationParticipant: true,
    },
  });

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversazione non trovata" },
      { status: 404 }
    );
  }

  const otherParticipant = conversation.ConversationParticipant.find(
    (p) => p.userId !== session.user.id
  );

  if (!otherParticipant) {
    return NextResponse.json({ error: "Partecipante non trovato" }, { status: 404 });
  }

  const body = await request.json();
  const { text, images } = body;

  if (!text && (!images || images.length === 0)) {
    return NextResponse.json(
      { error: "Testo o immagine richiesti" },
      { status: 400 }
    );
  }

  const message = await prisma.message.create({
    data: {
      text: text || "",
      senderId: session.user.id,
      receiverId: otherParticipant.userId,
      conversationId: params.id,
      MessageImage: images
        ? {
            createMany: {
              data: images.map((url: string, index: number) => ({
                url,
                id: `${params.id}_${Date.now()}_${index}`
              })),
            },
          }
        : undefined,
    },
    include: {
      sender: {
        select: {
          id: true,
          name: true,
          username: true,
          avatar: true,
        },
      },
    },
  });

  await prisma.conversation.update({
    where: { id: params.id },
    data: { updatedAt: new Date() },
  });

  return NextResponse.json(message, { status: 201 });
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

  const conversation = await prisma.conversation.findFirst({
    where: {
      id: params.id,
      ConversationParticipant: {
        some: {
          userId: session.user.id,
        },
      },
    },
  });

  if (!conversation) {
    return NextResponse.json(
      { error: "Conversazione non trovata" },
      { status: 404 }
    );
  }

  await prisma.message.updateMany({
    where: {
      conversationId: params.id,
      senderId: { not: session.user.id },
      read: false,
    },
    data: { read: true },
  });

  return NextResponse.json({ success: true });
}
