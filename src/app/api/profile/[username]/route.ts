import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;

  const user = await prisma.user.findUnique({
    where: { username },
    select: {
      id: true,
      username: true,
      displayName: true,
      bio: true,
      avatarUrl: true,
      theme: true,
      buttonStyle: true,
      bgColor: true,
      buttonColor: true,
      textColor: true,
    },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const links = await prisma.link.findMany({
    where: { userId: user.id, visible: true },
    orderBy: { orderIndex: "asc" },
  });

  return NextResponse.json({ user, links });
}
