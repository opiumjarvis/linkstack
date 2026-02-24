import { notFound } from "next/navigation";
import prisma from "@/lib/db";

async function getProfile(username: string) {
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

  if (!user) return null;

  const links = await prisma.link.findMany({
    where: { userId: user.id, visible: true },
    orderBy: { orderIndex: "asc" },
  });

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

  const buttonClass = `link-btn ${user.buttonStyle}`;

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{
        backgroundColor: user.bgColor,
        color: user.textColor,
      }}
    >
      <style
        dangerouslySetInnerHTML={{
          __html: `
            :root {
              --bg-color: ${user.bgColor};
              --button-color: ${user.buttonColor};
              --text-color: ${user.textColor};
            }
            .link-btn {
              display: block;
              width: 100%;
              padding: 16px 20px;
              background-color: var(--button-color);
              color: white;
              text-align: center;
              text-decoration: none;
              font-weight: 500;
              transition: opacity 0.2s, transform 0.1s;
            }
            .link-btn:hover {
              opacity: 0.9;
              transform: scale(1.02);
            }
            .link-btn.rounded {
              border-radius: 12px;
            }
            .link-btn.square {
              border-radius: 0;
            }
            .link-btn.pill {
              border-radius: 50px;
            }
          `,
        }}
      />
      <div className="max-w-lg mx-auto">
        {/* Avatar */}
        <div className="text-center mb-8">
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.displayName || user.username}
              className="w-24 h-24 rounded-full mx-auto mb-4"
            />
          ) : (
            <div className="w-24 h-24 rounded-full mx-auto mb-4 bg-gray-200 flex items-center justify-center text-3xl font-bold">
              {user.displayName?.[0] || user.username[0].toUpperCase()}
            </div>
          )}
          <h1 className="text-2xl font-bold">
            {user.displayName || user.username}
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
