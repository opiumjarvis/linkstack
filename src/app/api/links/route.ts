import { NextRequest, NextResponse } from "next/server";
import db, { Link } from "@/lib/db";
import { getUserId } from "@/lib/auth";

export async function GET() {
  const userId = await getUserId();
  if (!userId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const links = db
    .prepare("SELECT * FROM links WHERE user_id = ? ORDER BY order_index")
    .all(userId) as Link[];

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

  const maxOrder = db
    .prepare("SELECT MAX(order_index) as max FROM links WHERE user_id = ?")
    .get(userId) as { max: number | null };
  const orderIndex = (maxOrder?.max ?? -1) + 1;

  const result = db
    .prepare(
      "INSERT INTO links (user_id, title, url, icon, order_index) VALUES (?, ?, ?, ?, ?)"
    )
    .run(userId, title, url, icon || null, orderIndex);

  return NextResponse.json({ id: result.lastInsertRowid });
}
