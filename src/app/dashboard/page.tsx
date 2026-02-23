"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface Link {
  id: number;
  title: string;
  url: string;
  icon: string | null;
  visible: number;
}

interface User {
  id: number;
  username: string;
  display_name: string | null;
  bio: string | null;
  theme: string;
  button_style: string;
  bg_color: string;
  button_color: string;
  text_color: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [links, setLinks] = useState<Link[]>([]);
  const [loading, setLoading] = useState(true);
  const [newLink, setNewLink] = useState({ title: "", url: "", icon: "" });
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeTab, setActiveTab] = useState<"links" | "appearance">("links");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [userRes, linksRes] = await Promise.all([
        fetch("/api/user/me"),
        fetch("/api/links"),
      ]);
      if (!userRes.ok || !linksRes.ok) {
        router.push("/auth/login");
        return;
      }
      const userData = await userRes.json();
      const linksData = await linksRes.json();
      setUser(userData.user);
      setLinks(linksData.links);
    } catch {
      router.push("/auth/login");
    } finally {
      setLoading(false);
    }
  };

  const handleAddLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newLink),
    });
    if (res.ok) {
      setNewLink({ title: "", url: "", icon: "" });
      setShowAddForm(false);
      fetchData();
    }
  };

  const handleDeleteLink = async (id: number) => {
    if (!confirm("Delete this link?")) return;
    const res = await fetch(`/api/links/${id}`, { method: "DELETE" });
    if (res.ok) fetchData();
  };

  const handleUpdateProfile = async (data: Partial<User>) => {
    const res = await fetch("/api/user/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) fetchData();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-blue-600">
            LinkStack
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href={`/profile/${user?.username}`}
              target="_blank"
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              View Profile →
            </Link>
            <button
              onClick={handleLogout}
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-bold text-blue-600">
              {user?.username[0].toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-semibold">
                {user?.display_name || user?.username}
              </h2>
              <p className="text-gray-500">@{user?.username}</p>
              <Link
                href={`/profile/${user?.username}`}
                target="_blank"
                className="text-blue-600 text-sm hover:underline"
              >
                {typeof window !== "undefined" ? window.location.origin : ""}/profile/
                {user?.username}
              </Link>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b">
          <button
            onClick={() => setActiveTab("links")}
            className={`px-4 py-2 -mb-px ${
              activeTab === "links"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
          >
            Links
          </button>
          <button
            onClick={() => setActiveTab("appearance")}
            className={`px-4 py-2 -mb-px ${
              activeTab === "appearance"
                ? "border-b-2 border-blue-600 text-blue-600"
                : "text-gray-500"
            }`}
          >
            Appearance
          </button>
        </div>

        {/* Links Tab */}
        {activeTab === "links" && (
          <div className="space-y-4">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500"
            >
              + Add New Link
            </button>

            {showAddForm && (
              <form
                onSubmit={handleAddLink}
                className="bg-white rounded-xl shadow-sm p-6 space-y-4"
              >
                <h3 className="font-semibold">Add New Link</h3>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    Title
                  </label>
                  <input
                    type="text"
                    value={newLink.title}
                    onChange={(e) =>
                      setNewLink({ ...newLink, title: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="My Website"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">
                    URL
                  </label>
                  <input
                    type="url"
                    value={newLink.url}
                    onChange={(e) =>
                      setNewLink({ ...newLink, url: e.target.value })
                    }
                    className="w-full px-4 py-2 border rounded-lg"
                    placeholder="https://example.com"
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                  >
                    Add Link
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 py-2 border rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {links.map((link) => (
              <div
                key={link.id}
                className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between"
              >
                <div>
                  <h4 className="font-medium">{link.title}</h4>
                  <p className="text-sm text-gray-500">{link.url}</p>
                </div>
                <button
                  onClick={() => handleDeleteLink(link.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  Delete
                </button>
              </div>
            ))}

            {links.length === 0 && (
              <p className="text-center text-gray-500 py-8">
                No links yet. Add your first link!
              </p>
            )}
          </div>
        )}

        {/* Appearance Tab */}
        {activeTab === "appearance" && user && (
          <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
            <h3 className="font-semibold">Profile Settings</h3>
            <div>
              <label className="block text-sm text-gray-600 mb-1">
                Display Name
              </label>
              <input
                type="text"
                defaultValue={user.display_name || ""}
                onBlur={(e) => handleUpdateProfile({ display_name: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="Your Name"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Bio</label>
              <textarea
                defaultValue={user.bio || ""}
                onBlur={(e) => handleUpdateProfile({ bio: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg"
                placeholder="Tell people about yourself"
                rows={3}
              />
            </div>

            <h3 className="font-semibold pt-4">Button Style</h3>
            <div className="grid grid-cols-3 gap-4">
              {["rounded", "square", "pill"].map((style) => (
                <button
                  key={style}
                  onClick={() => handleUpdateProfile({ button_style: style })}
                  className={`py-3 px-4 border rounded-lg capitalize ${
                    user.button_style === style
                      ? "border-blue-600 bg-blue-50 text-blue-600"
                      : ""
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>

            <h3 className="font-semibold pt-4">Colors</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Background Color
                </label>
                <input
                  type="color"
                  defaultValue={user.bg_color}
                  onChange={(e) => handleUpdateProfile({ bg_color: e.target.value })}
                  className="w-full h-12 rounded-lg cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Button Color
                </label>
                <input
                  type="color"
                  defaultValue={user.button_color}
                  onChange={(e) => handleUpdateProfile({ button_color: e.target.value })}
                  className="w-full h-12 rounded-lg cursor-pointer"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Text Color
                </label>
                <input
                  type="color"
                  defaultValue={user.text_color}
                  onChange={(e) => handleUpdateProfile({ text_color: e.target.value })}
                  className="w-full h-12 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
