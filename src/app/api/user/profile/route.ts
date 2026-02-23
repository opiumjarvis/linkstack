import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { getUserId } from "@/lib/auth";

export async function PUT(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const data = await req.json();
  const {
    display_name,
    bio,
    theme,
    button_style,
    bg_color,
    button_color,
    text_color,
  } = data;

  db.prepare(
    `UPDATE users SET 
      display_name = COALESCE(?, display_name),
      bio = COALESCE(?, bio),
      theme = COALESCE(?, theme),
      button_style = COALESCE(?, button_style),
      bg_color = COALESCE(?, bg_color),
      button_color = COALESCE(?, button_color),
      text_color = COALESCE(?, text_color)
    WHERE id = ?`
  ).run(
    display_name,
    bio,
    theme,
    button_style,
    bg_color,
    text_color,
    userId
  );

  return NextResponse.json({ success: true });
}
