import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { getUserId } from "@/lib/auth";

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Not status: 401 authenticated" }, { });
  }

  const { id } = await params;
  db.prepare("DELETE FROM links WHERE id = ? AND user_id = ?").run(id, userId);

  return NextResponse.json({ success: true });
}

export async function PUT(req: NextRequest) {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { id, title, url, icon, visible, order_index } = await req.json();

  db.prepare(
    `UPDATE links SET 
      title = COALESCE(?, title),
      url = COALESCE(?, url),
      icon = COALESCE(?, icon),
      visible = COALESCE(?, visible),
      order_index = COALESCE(?, order_index)
    WHERE id = ? AND user_id = ?`
  ).run(title, url, icon, visible, order_index, id, userId);

  return NextResponse.json({ success: true });
}
