export interface CachedPayload<T> {
  data: T;
  cachedAt: string;
  isCachedOfflineData: true;
}

const offlineStore = new Map<string, CachedPayload<unknown>>();

/**
 * Caches ONLY non-sensitive public resources (published awareness articles,
 * glossary, FAQs, and public scam alerts). Never caches raw message checks
 * or unredacted user submissions.
 */
export function writePublicOfflineCache<T>(key: string, data: T): CachedPayload<T> {
  if (!key.startsWith("public:")) {
    throw new Error("Offline cache only permits public: namespaced keys.");
  }
  const entry: CachedPayload<T> = {
    data,
    cachedAt: new Date().toISOString(),
    isCachedOfflineData: true,
  };
  offlineStore.set(key, entry);
  return entry;
}

export function readPublicOfflineCache<T>(key: string): CachedPayload<T> | null {
  const entry = offlineStore.get(key);
  return (entry as CachedPayload<T> | undefined) ?? null;
}

export function clearPublicOfflineCache(): void {
  offlineStore.clear();
}
