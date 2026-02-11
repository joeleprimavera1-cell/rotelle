import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        ProductImage: { orderBy: { order: "asc" } },
        User: {
          select: {
            id: true,
            name: true,
            username: true,
            avatar: true,
            location: true,
            ratingAvg: true,
            reviewCount: true,
            isTopSeller: true,
            phoneVerified: true,
            emailVerified: true,
            createdAt: true,
          },
        },
      },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Annuncio non trovato" },
        { status: 404 }
      );
    }

    await prisma.product.update({
      where: { id },
      data: { views: { increment: 1 } },
    });

    // Transform for frontend compatibility
    const transformedProduct = {
      ...product,
      imageUrl: product?.ProductImage?.[0]?.url || null,
      images: product?.ProductImage,
      ProductImage: undefined,
      user: product?.User,
      User: undefined,
    };

    return NextResponse.json(transformedProduct);
  } catch (error) {
    console.error("Product GET error:", error);
    return NextResponse.json(
      { error: "Errore nel recupero dell'annuncio" },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const { id } = await params;

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Annuncio non trovato" }, { status: 404 });
    }
    if (existing.userId !== session.user.id) {
      return NextResponse.json({ error: "Non autorizzato" }, { status: 403 });
    }

    const body = await request.json();
    const {
      title,
      description,
      price,
      condition,
      category,
      subcategory,
      brand,
      size,
      level,
      yearPurchased,
      kmDriven,
      youtubeUrl,
      location,
      shippingAvailable,
      negotiable,
      isGift,
      images,
    } = body;

    if (images) {
      await prisma.productImage.deleteMany({ where: { productId: id } });
      await prisma.productImage.createMany({
        data: images.map((url: string, i: number) => ({
          id: crypto.randomUUID(),
          url,
          order: i,
          productId: id,
        })),
      });
    }

    const product = await prisma.product.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(price !== undefined && { price }),
        ...(condition && { condition }),
        ...(category && { category }),
        subcategory: subcategory ?? existing.subcategory,
        brand: brand ?? existing.brand,
        size: size ?? existing.size,
        level: level ?? existing.level,
        yearPurchased: yearPurchased !== undefined ? yearPurchased : existing.yearPurchased,
        kmDriven: kmDriven !== undefined ? kmDriven : existing.kmDriven,
        youtubeUrl: youtubeUrl ?? existing.youtubeUrl,
        ...(location && { location }),
        ...(shippingAvailable !== undefined && { shippingAvailable }),
        ...(negotiable !== undefined && { negotiable }),
        ...(isGift !== undefined && { isGift }),
      },
      include: {
        ProductImage: { orderBy: { order: "asc" } },
      },
    });

    return NextResponse.json({ product });
  } catch (error) {
    console.error("Product PUT error:", error);
    return NextResponse.json(
      { error: "Errore nell'aggiornamento dell'annuncio" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
    }

    const { id } = await params;

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: "Annuncio non trovato" }, { status: 404 });
    }
    if (existing.userId !== session.user.id) {
      return NextResponse.json({ error: "Non autorizzato" }, { status: 403 });
    }

    await prisma.productImage.deleteMany({ where: { productId: id } });
    await prisma.product.delete({ where: { id } });

    await prisma.user.update({
      where: { id: session.user.id },
      data: { productsCount: { decrement: 1 } },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Product DELETE error:", error);
    return NextResponse.json(
      { error: "Errore nell'eliminazione dell'annuncio" },
      { status: 500 }
    );
  }
}
