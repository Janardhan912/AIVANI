const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;

type Entry = { count: number; start: number };

const memoryStore = new Map<string, Entry>();

export function checkRateLimit(key: string) {
  const now = Date.now();
  const entry = memoryStore.get(key);
  if (!entry) {
    memoryStore.set(key, { count: 1, start: now });
    return { allowed: true };
  }

  if (now - entry.start > WINDOW_MS) {
    memoryStore.set(key, { count: 1, start: now });
    return { allowed: true };
  }

  entry.count += 1;
  if (entry.count > MAX_REQUESTS) {
    return { allowed: false };
  }

  return { allowed: true };
}

