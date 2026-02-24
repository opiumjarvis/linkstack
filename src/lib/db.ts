import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;

export interface User {
  id: number;
  email: string;
  username: string;
  displayName: string | null;
  bio: string | null;
  avatarUrl: string | null;
  theme: string;
  buttonStyle: string;
  bgColor: string;
  buttonColor: string;
  textColor: string;
}

export interface Link {
  id: number;
  userId: number;
  title: string;
  url: string;
  icon: string | null;
  visible: boolean;
  orderIndex: number;
}
