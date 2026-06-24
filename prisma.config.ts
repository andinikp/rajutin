import { existsSync, readFileSync } from "node:fs";
import { defineConfig } from "prisma/config";

// Next.js memuat .env.local, sedangkan Prisma CLI biasanya mencari .env.
// Konfigurasi ini menyelaraskan keduanya tanpa menampilkan nilai rahasia.
if (!process.env.DATABASE_URL && existsSync(".env.local")) {
  const source = readFileSync(".env.local", "utf8");
  const line = source.split(/\r?\n/).find((item) => item.trim().startsWith("DATABASE_URL="));
  const value = line?.slice(line.indexOf("=") + 1).trim().replace(/^['"]|['"]$/g, "");
  if (value) process.env.DATABASE_URL = value;
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts"
  },
  datasource: {
    url: process.env.DATABASE_URL ?? ""
  }
});
