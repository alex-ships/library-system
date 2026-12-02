import "dotenv/config";
import { defineConfig, env } from "prisma/config";

const isGenerate = process.argv.includes("generate");

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  engine: "classic",
  datasource: {
    url: isGenerate
      ? (process.env.DATABASE_URL || "postgresql://localhost:5432/postgres")
      : env("DATABASE_URL"),
  },
});