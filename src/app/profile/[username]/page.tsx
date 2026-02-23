import { notFound } from "next/navigation";
import db, { User, Link } from "@/lib/db";

async function getProfile(username: string) {
  const user = db.prepare("SELECT * FROM users WHERE username = ?").get(
    username
  ) as User | undefined;

  if (!user) return null;

  const links = db
    .prepare(
      "SELECT * FROM links WHERE user_id = ? AND visible = 1 ORDER BY order_index"
    )
    .all(user.id) as Link[];

  return { user, links };
}

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const profile = await getProfile(username);

  if (!profile) {
    notFound();
  }

  const { user, links } = profile;

  const buttonClass = `link-btn ${user.button_style}`;

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{
        backgroundColor: user.bg_color,
        color: user.text_color,
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            :root {
              --bg-color: ${user.bg_color};
              --button-color: ${user.button_color};
              --text-color: ${user.text_color};
            }
          `,
        }}
      />
      <div className="max-w-lg mx-auto">
        {/* Avatar */}
        <div className="text-center mb-8">
          {user.avatar_url ? (
            <img
              src={user.avatar_url}
              alt={user.display_name || user.username}
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
          ) : (
            <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gray-200 flex items-center justify-center text-3xl font-bold">
              {user.display_name?.[0] || user.username[0].toUpperCase()}
            </div>
          )}
          <h1 className="text-2xl font-bold">
            {user.display_name || user.username}
          </h1>
          {user.bio && <p className="mt-2 opacity-80">{user.bio}</p>}
        </div>

        {/* Links */}
        <div className="space-y-4">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass}
            >
              {link.icon && <span className="mr-2">{link.icon}</span>}
              {link.title}
            </a>
          ))}
        </div>

        {links.length === 0 && (
          <p className="text-center opacity-60">No links yet</p>
        )}

        {/* Footer */}
        <div className="mt-12 text-center">
          <a
            href="/"
            className="text-sm opacity-50 hover:opacity-100 transition"
          >
            Powered by LinkStack
          </a>
        </div>
      </div>
    </div>
  );
}
