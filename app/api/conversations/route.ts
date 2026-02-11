import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
  }

  const conversations = await prisma.conversation.findMany({
    where: {
      ConversationParticipant: {
        some: {
          userId: session.user.id,
        },
      },
    },
    include: {
      ConversationParticipant: {
        include: {
          User: {
            select: {
              id: true,
              name: true,
              username: true,
              avatar: true,
            },
          },
        },
      },
      Product: {
        select: {
          id: true,
          title: true,
          ProductImage: {
            select: {
              url: true,
            },
            orderBy: {
              order: "asc",
            },
            take: 1,
          },
        },
      },
      messages: {
        orderBy: {
          createdAt: "desc",
        },
        take: 1,
      },
      _count: {
        select: {
          messages: {
            where: {
              senderId: { not: session.user.id },
              read: false,
            },
          },
        },
      },
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  const formatted = conversations.map((conv) => {
    const otherParticipant = conv.ConversationParticipant.find(
      (p: any) => p.userId !== session.user.id
    )?.User;

    return {
      id: conv.id,
      product: conv.Product,
      user: otherParticipant,
      lastMessage: conv.messages[0] || null,
      unreadCount: conv._count.messages,
      updatedAt: conv.updatedAt,
    };
  });

  return NextResponse.json(formatted);
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
  }

  const body = await request.json();
  const { productId, message } = body;

  if (!productId || !message) {
    return NextResponse.json(
      { error: "ProductId e messaggio richiesti" },
      { status: 400 }
    );
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { userId: true },
  });

  if (!product) {
    return NextResponse.json({ error: "Prodotto non trovato" }, { status: 404 });
  }

  if (product.userId === session.user.id) {
    return NextResponse.json(
      { error: "Non puoi inviare messaggi a te stesso" },
      { status: 400 }
    );
  }

  let conversation = await prisma.conversation.findFirst({
    where: {
      productId,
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
    conversation = await prisma.conversation.create({
      data: {
        productId,
        ConversationParticipant: {
          createMany: {
            data: [
              { id: `${productId}_${session.user.id}_${Date.now()}`, userId: session.user.id },
              { id: `${productId}_${product.userId}_${Date.now()}`, userId: product.userId },
            ],
          },
        },
      },
      include: {
        ConversationParticipant: true,
      },
    });
  }

  const otherParticipant = conversation.ConversationParticipant.find(
    (p: any) => p.userId !== session.user.id
  );

  if (!otherParticipant) {
    return NextResponse.json({ error: "Partecipante non trovato" }, { status: 404 });
  }

  const newMessage = await prisma.message.create({
    data: {
      text: message,
      senderId: session.user.id,
      receiverId: otherParticipant.userId,
      conversationId: conversation.id,
    },
  });

  await prisma.conversation.update({
    where: { id: conversation.id },
    data: { updatedAt: new Date() },
  });

  return NextResponse.json(newMessage, { status: 201 });
}
