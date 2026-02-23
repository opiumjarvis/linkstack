import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "linkstack.db");
const db = new Database(dbPath);

// Initialize tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    username TEXT UNIQUE NOT NULL,
    display_name TEXT,
    bio TEXT,
    avatar_url TEXT,
    theme TEXT DEFAULT 'light',
    button_style TEXT DEFAULT 'rounded',
    bg_color TEXT DEFAULT '#ffffff',
    button_color TEXT DEFAULT '#3b82f6',
    text_color TEXT DEFAULT '#1f2937',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    url TEXT NOT NULL,
    icon TEXT,
    visible INTEGER DEFAULT 1,
    order_index INTEGER DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

export default db;

export interface User {
  id: number;
  email: string;
  username: string;
  display_name: string | null;
  bio: string | null;
  avatar_url: string | null;
  theme: string;
  button_style: string;
  bg_color: string;
  button_color: string;
  text_color: string;
}

export interface Link {
  id: number;
  user_id: number;
  title: string;
  url: string;
  icon: string | null;
  visible: number;
  order_index: number;
}
