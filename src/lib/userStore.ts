import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export type DbUser = {
  id: string;
  provider: string;
  providerAccountId: string;
  email: string | null;
  name: string | null;
  image: string | null;
  createdAt: string;
  updatedAt: string;
};

type UpsertOAuthUserInput = {
  provider: string;
  providerAccountId: string;
  email: string | null;
  name: string | null;
  image: string | null;
};

const dataDir = path.join(process.cwd(), "data");
const usersFile = path.join(dataDir, "users.json");

async function ensureUsersFile(): Promise<void> {
  await fs.mkdir(dataDir, { recursive: true });

  try {
    await fs.access(usersFile);
  } catch {
    await fs.writeFile(usersFile, "[]\n", "utf8");
  }
}

async function readUsers(): Promise<DbUser[]> {
  await ensureUsersFile();
  const raw = await fs.readFile(usersFile, "utf8");

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed as DbUser[];
  } catch {
    return [];
  }
}

async function writeUsers(users: DbUser[]): Promise<void> {
  await ensureUsersFile();

  const tmpFile = `${usersFile}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmpFile, `${JSON.stringify(users, null, 2)}\n`, "utf8");
  await fs.rename(tmpFile, usersFile);
}

export async function upsertOAuthUser(input: UpsertOAuthUserInput): Promise<DbUser> {
  const users = await readUsers();
  const now = new Date().toISOString();

  const existingByProvider = users.find(
    (u) => u.provider === input.provider && u.providerAccountId === input.providerAccountId,
  );

  const existingByEmail = input.email
    ? users.find((u) => u.email && u.email.toLowerCase() === input.email!.toLowerCase())
    : undefined;

  const existing = existingByProvider ?? existingByEmail;

  if (existing) {
    const updated: DbUser = {
      ...existing,
      provider: input.provider,
      providerAccountId: input.providerAccountId,
      email: input.email ?? existing.email,
      name: input.name ?? existing.name,
      image: input.image ?? existing.image,
      updatedAt: now,
    };

    const nextUsers = users.map((u) => (u.id === existing.id ? updated : u));
    await writeUsers(nextUsers);
    return updated;
  }

  const created: DbUser = {
    id: crypto.randomUUID(),
    provider: input.provider,
    providerAccountId: input.providerAccountId,
    email: input.email,
    name: input.name,
    image: input.image,
    createdAt: now,
    updatedAt: now,
  };

  await writeUsers([...users, created]);
  return created;
}
