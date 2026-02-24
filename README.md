# LinkStack - Link in Bio SaaS

A beautiful link-in-bio platform built with Next.js, Prisma, and SQLite.

## Features

- 🎨 **Customizable Profiles** - personalize colors, button styles, and themes
- 🔗 **Link Management** - add, edit, and organize your links
- 📱 **Mobile Responsive** - looks great on any device
- 🔐 **Authentication** - secure signup and login
- 📊 **Dashboard** - manage your profile and links

## Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: SQLite with Prisma ORM
- **Auth**: JWT cookies with bcrypt

## Getting Started

```bash
# Install dependencies
npm install

# Generate Prisma client
npx prisma generate

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view your app.

## Deployment to Vercel

### Prerequisites

1. A [Vercel](https://vercel.com) account
2. A serverless database (SQLite doesn't persist in Vercel serverless)

### Option 1: With Neon PostgreSQL (Recommended)

1. Create a free account at [Neon](https://neon.tech)
2. Create a new project and get your connection string
3. Update `prisma/schema.prisma`:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
4. Update `.env` with your Neon connection string
5. Run `npx prisma migrate deploy` to push schema
6. Deploy to Vercel

### Option 2: Quick Deploy (SQLite - Limited)

SQLite works for testing but data won't persist in production:

1. Push to GitHub
2. Import project in Vercel
3. Add environment variable: `DATABASE_URL="file:./dev.db"`
4. Deploy

### Deploy Commands

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

## Project Structure

```
linkstack/
├── prisma/
│   └── schema.prisma     # Database schema
├── src/
│   ├── app/
│   │   ├── api/          # API routes
│   │   ├── auth/         # Login/Signup pages
│   │   ├── dashboard/   # User dashboard
│   │   ├── profile/     # Public profile pages
│   │   └── page.tsx      # Landing page
│   └── lib/
│       ├── db.ts         # Prisma client
│       └── auth.ts       # Auth utilities
└── vercel.json           # Vercel config
```

## License

MIT
