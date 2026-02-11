import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const favorites = await prisma.favorite.findMany({
      where: { userId: session.user.id },
      include: {
        product: {
          include: {
            ProductImage: { orderBy: { order: "asc" }, take: 1 },
            User: {
              select: { id: true, name: true, location: true },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const transformedFavorites = favorites.map((f) => ({
      ...f,
      product: {
        ...f.product,
        imageUrl: f.product?.ProductImage?.[0]?.url || null,
        images: f.product?.ProductImage || [],
        user: f.product?.User,
        ProductImage: undefined,
        User: undefined,
      },
    }));

    return NextResponse.json({ favorites: transformedFavorites });
  } catch (error) {
    console.error("Favorites GET error:", error);
    return NextResponse.json(
      { error: "Errore nel recupero dei preferiti" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const body = await request.json();
    const { productId } = body;

    if (!productId) {
      return NextResponse.json(
        { error: "productId è obbligatorio" },
        { status: 400 }
      );
    }

    const existing = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId: session.user.id,
          productId,
        },
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "Prodotto già nei preferiti" },
        { status: 409 }
      );
    }

    const favorite = await prisma.favorite.create({
      data: {
        userId: session.user.id,
        productId,
      },
    });

    return NextResponse.json({ favorite }, { status: 201 });
  } catch (error) {
    console.error("Favorites POST error:", error);
    return NextResponse.json(
      { error: "Errore nell'aggiunta ai preferiti" },
      { status: 500 }
    );
  }
}
