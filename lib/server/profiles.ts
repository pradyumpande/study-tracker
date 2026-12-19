import { createHmac, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { EMPTY, pickSaved, type ProfileSummary, type SavedData } from "../saved";
import { db, getJSON, setJSON } from "./db";

const scryptAsync = promisify(scrypt) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

interface ProfileRecord extends ProfileSummary {
  salt: string;
  hash: string;
  createdAt: string;
}

interface ProgressRecord {
  data: SavedData;
  updatedAt: string;
}

type Result = { error: string; profile?: never } | { profile: ProfileSummary; error?: never };

const PROFILES = "profiles";
const progressKey = (id: string) => `progress:${id}`;
export const SESSION_COOKIE = "st_session";
const SESSION_DAYS = 180;

export const NAME_MAX = 40;
export const PASSCODE_MIN = 4;

/* ------------------------------------------------------------------ profiles */

async function allProfiles(): Promise<ProfileRecord[]> {
  return (await getJSON<ProfileRecord[]>(PROFILES)) ?? [];
}

export async function listProfiles(): Promise<ProfileSummary[]> {
  return (await allProfiles()).map(({ id, name }) => ({ id, name }));
}

async function hashPasscode(passcode: string, salt: Buffer) {
  return (await scryptAsync(passcode, salt, 32)).toString("hex");
}

export async function createProfile(
  name: string,
  passcode: string,
  data?: SavedData,
): Promise<Result> {
  const profiles = await allProfiles();
  if (profiles.some((p) => p.name.toLowerCase() === name.toLowerCase())) {
    return { error: "A profile with that name already exists." };
  }
  const salt = randomBytes(16);
  const record: ProfileRecord = {
    id: randomUUID(),
    name,
    salt: salt.toString("hex"),
    hash: await hashPasscode(passcode, salt),
    createdAt: new Date().toISOString(),
  };
  // Progress first: a profile never exists without its record.
  await saveProgress(record.id, data ?? EMPTY);
  await setJSON(PROFILES, [...profiles, record]);
  return { profile: { id: record.id, name: record.name } };
}

/* Slows down passcode guessing. Per server instance, which is enough for a small app. */
const failures = new Map<string, { count: number; until: number }>();

export async function checkPasscode(id: string, passcode: string): Promise<Result> {
  const f = failures.get(id);
  if (f && f.until > Date.now()) {
    return { error: "Too many wrong tries. Wait a minute and try again." };
  }
  const record = (await allProfiles()).find((p) => p.id === id);
  if (!record) return { error: "That profile no longer exists." };
  const hash = Buffer.from(await hashPasscode(passcode, Buffer.from(record.salt, "hex")), "hex");
  if (!timingSafeEqual(hash, Buffer.from(record.hash, "hex"))) {
    const count = (f?.count ?? 0) + 1;
    failures.set(id, { count, until: count >= 5 ? Date.now() + 60_000 : 0 });
    return { error: "Wrong passcode." };
  }
  failures.delete(id);
  return { profile: { id: record.id, name: record.name } };
}

export async function deleteProfile(id: string) {
  const profiles = await allProfiles();
  await setJSON(
    PROFILES,
    profiles.filter((p) => p.id !== id),
  );
  await db().del(progressKey(id));
}

/* ------------------------------------------------------------------ progress */

export async function loadProgress(id: string): Promise<SavedData> {
  const rec = await getJSON<ProgressRecord>(progressKey(id));
  return rec ? { ...EMPTY, ...rec.data } : { ...EMPTY };
}

export async function saveProgress(id: string, data: SavedData) {
  await setJSON(progressKey(id), { data: pickSaved(data), updatedAt: new Date().toISOString() });
}

/* ------------------------------------------------------------------ sessions */

let secretPromise: Promise<string> | null = null;

/** SESSION_SECRET if set, otherwise one generated once and kept in storage. */
function secret() {
  if (process.env.SESSION_SECRET) return Promise.resolve(process.env.SESSION_SECRET);
  secretPromise ??= (async () => {
    const stored = await db().get("meta:secret");
    if (stored) return stored;
    const fresh = randomBytes(32).toString("hex");
    await db().set("meta:secret", fresh);
    return fresh;
  })().catch((e) => {
    secretPromise = null;
    throw e;
  });
  return secretPromise;
}

const sign = (payload: string, key: string) =>
  createHmac("sha256", key).update(payload).digest("base64url");

export async function startSession(id: string) {
  const expires = Date.now() + SESSION_DAYS * 86_400_000;
  const payload = `${id}.${expires}`;
  (await cookies()).set(SESSION_COOKIE, `${payload}.${sign(payload, await secret())}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_DAYS * 86_400,
  });
}

export async function endSession() {
  (await cookies()).delete(SESSION_COOKIE);
}

/** The signed-in profile, or null. */
export async function currentProfile(): Promise<ProfileSummary | null> {
  const raw = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!raw) return null;
  const [id, expires, mac] = raw.split(".");
  if (!id || !expires || !mac || Number(expires) < Date.now()) return null;
  const expected = Buffer.from(sign(`${id}.${expires}`, await secret()));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  const record = (await allProfiles()).find((p) => p.id === id);
  return record ? { id: record.id, name: record.name } : null;
}

/* ------------------------------------------------------------------ helpers */

export function cleanName(x: unknown) {
  return typeof x === "string" ? x.replace(/\s+/g, " ").trim().slice(0, NAME_MAX) : "";
}

export const jsonError = (message: string, status: number) =>
  Response.json({ error: message }, { status });

/** Storage failures become a readable 500 instead of a crash page. */
export async function guard(fn: () => Promise<Response>) {
  try {
    return await fn();
  } catch (e) {
    console.error("[study-tracker]", e);
    return jsonError(
      "Couldn't reach profile storage. If this is a serverless deploy, set the KV / Upstash Redis env vars.",
      500,
    );
  }
}
