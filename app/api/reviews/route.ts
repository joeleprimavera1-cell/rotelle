import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const body = await request.json();
    const { toUserId, productId, rating, comment } = body;

    if (!toUserId || !productId || !rating || !comment) {
      return NextResponse.json(
        { error: "Tutti i campi sono obbligatori" },
        { status: 400 }
      );
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: "Il rating deve essere tra 1 e 5" },
        { status: 400 }
      );
    }

    if (session.user.id === toUserId) {
      return NextResponse.json(
        { error: "Non puoi recensire te stesso" },
        { status: 400 }
      );
    }

    const existing = await prisma.review.findUnique({
      where: {
        fromUserId_toUserId_productId: {
          fromUserId: session.user.id,
          toUserId,
          productId,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Hai già lasciato una recensione per questa transazione" },
        { status: 409 }
      );
    }

    const review = await prisma.review.create({
      data: {
        fromUserId: session.user.id,
        toUserId,
        productId,
        rating,
        comment,
      },
      include: {
        User_Review_fromUserIdToUser: {
          select: { id: true, name: true, avatar: true },
        },
      },
    });

    const reviews = await prisma.review.findMany({
      where: { toUserId },
      select: { rating: true },
    });

    const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

    await prisma.user.update({
      where: { id: toUserId },
      data: {
        ratingAvg: Math.round(avg * 10) / 10,
        reviewCount: reviews.length,
        isTopSeller: reviews.length >= 20 && avg >= 4.75,
      },
    });

    return NextResponse.json({ review }, { status: 201 });
  } catch (error) {
    console.error("Reviews POST error:", error);
    return NextResponse.json(
      { error: "Errore nella creazione della recensione" },
      { status: 500 }
    );
  }
}
