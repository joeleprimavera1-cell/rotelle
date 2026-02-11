import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { Prisma, ProductStatus, SkillLevel, ProductCondition } from "@prisma/client";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const q = searchParams.get("q") || "";
    const category = searchParams.get("category") || "";
    const subcategory = searchParams.get("subcategory") || "";
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const condition = searchParams.getAll("condition");
    const brand = searchParams.getAll("brand");
    const size = searchParams.get("size") || "";
    const level = searchParams.get("level") || "";
    const location = searchParams.get("location") || "";
    const shipping = searchParams.get("shipping");
    const sort = searchParams.get("sort") || "newest";
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "12");
    const userId = searchParams.get("userId") || "";
    const status = searchParams.get("status") || "attivo";

    const where: Prisma.ProductWhereInput = {};

    if (status) {
      where.status = status as ProductStatus;
    }

    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
      ];
    }

    if (category) where.category = category;
    if (subcategory) where.subcategory = subcategory;
    if (size) where.size = size;
    if (level) where.level = level as SkillLevel;
    if (location) where.location = { contains: location, mode: "insensitive" };
    if (userId) where.userId = userId;

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    if (condition.length > 0) {
      where.condition = { in: condition as ProductCondition[] };
    }

    if (brand.length > 0) {
      where.brand = { in: brand };
    }

    if (shipping === "true") {
      where.shippingAvailable = true;
    }

    let orderBy: Prisma.ProductOrderByWithRelationInput = { createdAt: "desc" };
    switch (sort) {
      case "price_asc":
        orderBy = { price: "asc" };
        break;
      case "price_desc":
        orderBy = { price: "desc" };
        break;
      case "oldest":
        orderBy = { createdAt: "asc" };
        break;
      case "views":
        orderBy = { views: "desc" };
        break;
      default:
        orderBy = { createdAt: "desc" };
    }

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take: limit,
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
            },
          },
        },
      }),
      prisma.product.count({ where }),
    ]);

    // Transform ProductImage to images and User to user for frontend compatibility
    const transformedProducts = products.map(p => ({
      ...p,
      imageUrl: p.ProductImage?.[0]?.url || null,
      images: p.ProductImage,
      ProductImage: undefined,
      user: p.User,
      User: undefined,
    }));

    return NextResponse.json({
      products: transformedProducts,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Products GET error:", error);
    return NextResponse.json(
      { error: "Errore nel recupero dei prodotti" },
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

    if (!title || !description || !category || !location) {
      return NextResponse.json(
        { error: "Titolo, descrizione, categoria e località sono obbligatori" },
        { status: 400 }
      );
    }

    if (!isGift && (price === undefined || price === null || price < 0)) {
      return NextResponse.json(
        { error: "Il prezzo è obbligatorio" },
        { status: 400 }
      );
    }

    // Map condition from form format to enum format
    const conditionMap: Record<string, string> = {
      "Nuovo": "Nuovo",
      "Come nuovo": "ComeNuovo",
      "Ottimo stato": "OttimoStato",
      "Usato": "Usato",
    };
    const mappedCondition = conditionMap[condition] || condition;

    // Generate unique ID (schema doesn't have @default)
    const productId = crypto.randomUUID();

    const product = await prisma.product.create({
      data: {
        id: productId,
        title,
        description,
        price: isGift ? 0 : price,
        condition: mappedCondition as ProductCondition,
        category,
        subcategory: subcategory || null,
        brand: brand || null,
        size: size || null,
        level: level || null,
        yearPurchased: yearPurchased ? parseInt(yearPurchased) : null,
        kmDriven: kmDriven ? parseInt(kmDriven) : null,
        youtubeUrl: youtubeUrl || null,
        location,
        shippingAvailable: shippingAvailable || false,
        negotiable: negotiable || false,
        isGift: isGift || false,
        userId: session.user.id,
        updatedAt: new Date(),
        ProductImage: images?.length
          ? {
              create: images.map((url: string, i: number) => ({
                id: crypto.randomUUID(),
                url,
                order: i,
              })),
            }
          : undefined,
      },
      include: {
        ProductImage: { orderBy: { order: "asc" } },
      },
    });

    await prisma.user.update({
      where: { id: session.user.id },
      data: { productsCount: { increment: 1 } },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("Products POST error:", error);
    return NextResponse.json(
      { error: "Errore nella creazione dell'annuncio" },
      { status: 500 }
    );
  }
}
