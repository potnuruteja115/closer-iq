import crypto from "crypto";
import fs from "fs";
import path from "path";
import { cookies } from "next/headers";

export interface UserRecord {
  id: string;
  fullName: string;
  email: string;
  company: string;
  role: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
  isDemo?: boolean;
}

export interface SessionUser {
  id: string;
  fullName: string;
  email: string;
  company: string;
  role: string;
  isDemo?: boolean;
}

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const COOKIE_NAME = "closeriq_session";
const SECRET = process.env.AUTH_SECRET || "closer-iq-hackathon-session-secret-2026";

let memoryFallbackUsers: UserRecord[] = [];

function ensureStore(): UserRecord[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(USERS_FILE)) {
      const demoSalt = crypto.randomBytes(16).toString("hex");
      const demoHash = hashPassword("demo1234", demoSalt);
      const initial: UserRecord[] = [
        {
          id: "demo-user-001",
          fullName: "Alex Mercer",
          email: "demo@closeriq.app",
          company: "CloserIQ Revenue Labs",
          role: "Enterprise Account Executive",
          passwordHash: demoHash,
          salt: demoSalt,
          createdAt: new Date().toISOString(),
          isDemo: true,
        },
      ];
      fs.writeFileSync(USERS_FILE, JSON.stringify(initial, null, 2), "utf8");
      return initial;
    }
    const raw = fs.readFileSync(USERS_FILE, "utf8");
    return JSON.parse(raw) as UserRecord[];
  } catch {
    if (memoryFallbackUsers.length === 0) {
      const demoSalt = crypto.randomBytes(16).toString("hex");
      memoryFallbackUsers = [
        {
          id: "demo-user-001",
          fullName: "Alex Mercer",
          email: "demo@closeriq.app",
          company: "CloserIQ Revenue Labs",
          role: "Enterprise Account Executive",
          passwordHash: hashPassword("demo1234", demoSalt),
          salt: demoSalt,
          createdAt: new Date().toISOString(),
          isDemo: true,
        },
      ];
    }
    return memoryFallbackUsers;
  }
}

function saveStore(users: UserRecord[]) {
  memoryFallbackUsers = users;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), "utf8");
  } catch {
    // Fallback to memory store
  }
}

export function hashPassword(password: string, salt: string): string {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

export function verifyPassword(password: string, salt: string, hash: string): boolean {
  const derived = crypto.scryptSync(password, salt, 64);
  const stored = Buffer.from(hash, "hex");
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

function signToken(payload: SessionUser): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
  return `${data}.${sig}`;
}

function verifyToken(token: string): SessionUser | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expected = crypto.createHmac("sha256", SECRET).update(data).digest("base64url");
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    return JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as SessionUser;
  } catch {
    return null;
  }
}

export async function setSessionCookie(user: SessionUser) {
  const token = signToken(user);
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;
  const decoded = verifyToken(token);
  if (!decoded) return null;
  if (decoded.isDemo) return decoded;
  const users = ensureStore();
  const exists = users.find((u) => u.id === decoded.id);
  if (!exists) return null;
  return {
    id: exists.id,
    fullName: exists.fullName,
    email: exists.email,
    company: exists.company,
    role: exists.role,
    isDemo: exists.isDemo,
  };
}

export function findUserByEmail(email: string): UserRecord | undefined {
  const users = ensureStore();
  return users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
}

export function createUser(input: {
  fullName: string;
  email: string;
  password: string;
  company: string;
  role: string;
}): UserRecord {
  const users = ensureStore();
  const normalized = input.email.trim().toLowerCase();
  if (users.some((u) => u.email.toLowerCase() === normalized)) {
    throw new Error("An account with this email already exists.");
  }
  const salt = crypto.randomBytes(16).toString("hex");
  const record: UserRecord = {
    id: `usr_${crypto.randomBytes(8).toString("hex")}`,
    fullName: input.fullName.trim(),
    email: normalized,
    company: input.company.trim() || "Revenue Workspace",
    role: input.role.trim() || "Account Executive",
    passwordHash: hashPassword(input.password, salt),
    salt,
    createdAt: new Date().toISOString(),
  };
  users.push(record);
  saveStore(users);
  return record;
}

export function deleteUserPermanently(userId: string): boolean {
  const users = ensureStore();
  const next = users.filter((u) => u.id !== userId);
  const removed = next.length !== users.length;
  if (removed) {
    saveStore(next);
  }
  return removed;
}
