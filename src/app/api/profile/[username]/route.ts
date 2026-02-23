import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";

interface User {
  id: number;
  email: string;
  username: string;
  password: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  theme: string;
  button_style: string;
  bg_color: string;
  button_color: string;
  text_color: string;
}

interface Link {
  id: number;
  user_id: number;
  title: string;
  url: string;
  icon: string | null;
  visible: number;
  order_index: number;
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;

  const user = db.prepare("SELECT * FROM users WHERE username = ?").get(
    username
  ) as User | undefined;

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const links = db
    .prepare(
      "SELECT * FROM links WHERE user_id = ? AND visible = 1 ORDER BY order_index"
    )
    .all(user.id) as Link[];

  // Remove sensitive data
  const { password, ...safeUser } = user;

  return NextResponse.json({ user: safeUser, links });
}
