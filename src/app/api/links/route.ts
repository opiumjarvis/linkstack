import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getUserId } from "@/lib/auth";

export async function GET() {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const links = await prisma.link.findMany({
    where: { userId },
    orderBy: { orderIndex: "asc" },
  });

  return NextResponse.json({ links });
}

export async function POST(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { title, url, icon } = await req.json();
  if (!title || !url) {
    return NextResponse.json(
      { error: "Title and URL are required" },
      { status: 400 }
    );
  }

  const lastLink = await prisma.link.findFirst({
    where: { userId },
    orderBy: { orderIndex: "desc" },
  });
  const orderIndex = (lastLink?.orderIndex ?? -1) + 1;

  const link = await prisma.link.create({
    data: {
      userId,
      title,
      url,
      icon: icon || null,
      orderIndex,
    },
  });

  return NextResponse.json({ id: link.id });
}
