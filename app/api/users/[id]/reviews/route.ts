import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const reviews = await prisma.review.findMany({
      where: { toUserId: id },
      include: {
        User_Review_fromUserIdToUser: {
          select: {
            id: true,
            name: true,
            username: true,
            avatar: true,
          },
        },
        Product: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    // Transform for frontend compatibility
    const transformedReviews = reviews.map(r => ({
      ...r,
      fromUser: r.User_Review_fromUserIdToUser,
      User_Review_fromUserIdToUser: undefined,
      product: r.Product,
      Product: undefined,
    }));

    return NextResponse.json({ reviews: transformedReviews });
  } catch (error) {
    console.error("User reviews GET error:", error);
    return NextResponse.json(
      { error: "Errore nel recupero delle recensioni" },
      { status: 500 }
    );
  }
}
