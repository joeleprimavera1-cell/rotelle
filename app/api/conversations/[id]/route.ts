import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(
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
          price: true,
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
        orderBy: {
          createdAt: "asc",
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

  const otherParticipant = conversation.ConversationParticipant.find(
    (p) => p.userId !== session.user.id
  )?.User;

  return NextResponse.json({
    ...conversation,
    otherUser: otherParticipant,
  });
}
