import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
  }

  const searches = await prisma.savedSearch.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(searches);
}

export async function POST(request: Request) {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Non autenticato" }, { status: 401 });
  }

  const body = await request.json();
  const { name, filters, notificationFrequency } = body;

  if (!name || !filters) {
    return NextResponse.json(
      { error: "Nome e filtri richiesti" },
      { status: 400 }
    );
  }

  const search = await prisma.savedSearch.create({
    data: {
      name,
      filters,
      notificationFrequency: notificationFrequency || "mai",
      userId: session.user.id,
    },
  });

  return NextResponse.json(search, { status: 201 });
}
