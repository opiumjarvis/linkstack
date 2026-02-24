import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { getUserId } from "@/lib/auth";

export async function PUT(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const data = await req.json();
  const {
    displayName,
    bio,
    theme,
    buttonStyle,
    bgColor,
    buttonColor,
    textColor,
  } = data;

  await prisma.user.update({
    where: { id: userId },
    data: {
      ...(displayName && { displayName }),
      ...(bio !== undefined && { bio }),
      ...(theme && { theme }),
      ...(buttonStyle && { buttonStyle }),
      ...(bgColor && { bgColor }),
      ...(buttonColor && { buttonColor }),
      ...(textColor && { textColor }),
    },
  });

  return NextResponse.json({ success: true });
}
