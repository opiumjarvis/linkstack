import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getUserId } from "@/lib/auth";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.link.deleteMany({
    where: { id: parseInt(id), userId },
  });

  return NextResponse.json({ success: true });
}

export async function PUT(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { id, title, url, icon, visible, orderIndex } = await req.json();

  await prisma.link.updateMany({
    where: { id: parseInt(id), userId },
    data: {
      ...(title && { title }),
      ...(url && { url }),
      ...(icon !== undefined && { icon }),
      ...(visible !== undefined && { visible }),
      ...(orderIndex !== undefined && { orderIndex }),
    },
  });

  return NextResponse.json({ success: true });
}
