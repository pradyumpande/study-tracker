import { mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * A tiny key-value store that outlives deploys.
 *
 * - With Upstash Redis / Vercel KV env vars set, data lives in Redis (works on
 *   serverless hosts such as Vercel, whose file system is wiped on every deploy).
 * - Otherwise data lives in JSON files under DATA_DIR (default `./.data`). Use this on
 *   a server, VPS or Docker container; mount DATA_DIR on a persistent volume.
 */
interface KV {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  del(key: string): Promise<void>;
}

function redisKV(url: string, token: string): KV {
  async function call(command: string[]) {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(command),
      cache: "no-store",
    });
    const body = (await res.json()) as { result?: unknown; error?: string };
    if (!res.ok || body.error)
      throw new Error(`Redis ${command[0]} failed: ${body.error ?? res.status}`);
    return body.result;
  }
  const prefix = process.env.STORAGE_PREFIX ?? "study-tracker:";
  return {
    get: async (key) => ((await call(["GET", prefix + key])) as string | null) ?? null,
    set: async (key, value) => void (await call(["SET", prefix + key, value])),
    del: async (key) => void (await call(["DEL", prefix + key])),
  };
}

function fileKV(dir: string): KV {
  const file = (key: string) => path.join(dir, `${encodeURIComponent(key)}.json`);
  // Writes run one at a time so two saves never interleave on disk.
  let queue: Promise<unknown> = Promise.resolve();
  const serial = <T>(fn: () => Promise<T>) => {
    const run = queue.then(fn, fn);
    queue = run.catch(() => {});
    return run;
  };
  return {
    get: async (key) => {
      try {
        return await readFile(file(key), "utf8");
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code === "ENOENT") return null;
        throw e;
      }
    },
    set: (key, value) =>
      serial(async () => {
        await mkdir(dir, { recursive: true });
        const tmp = `${file(key)}.${process.pid}.tmp`;
        await writeFile(tmp, value, "utf8");
        await rename(tmp, file(key));
      }),
    del: (key) =>
      serial(async () => {
        await rm(file(key), { force: true });
      }),
  };
}

let kv: KV | null = null;

export function db(): KV {
  if (kv) return kv;
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  kv = url && token ? redisKV(url, token) : fileKV(path.resolve(/*turbopackIgnore: true*/ process.env.DATA_DIR ?? ".data"));
  return kv;
}

export async function getJSON<T>(key: string): Promise<T | null> {
  const raw = await db().get(key);
  return raw == null ? null : (JSON.parse(raw) as T);
}

export async function setJSON(key: string, value: unknown) {
  await db().set(key, JSON.stringify(value));
}
