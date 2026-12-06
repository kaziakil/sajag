const SESSION_KEY = "sajag_session_token_v1";

export interface SecureStorageBackend {
  getItemAsync(key: string): Promise<string | null>;
  setItemAsync(key: string, value: string): Promise<void>;
  deleteItemAsync(key: string): Promise<void>;
}

const memoryFallback = new Map<string, string>();

const fallbackBackend: SecureStorageBackend = {
  async getItemAsync(key) {
    return memoryFallback.get(key) ?? null;
  },
  async setItemAsync(key, value) {
    memoryFallback.set(key, value);
  },
  async deleteItemAsync(key) {
    memoryFallback.delete(key);
  },
};

async function getBackend(): Promise<SecureStorageBackend> {
  try {
    const modName = "expo-secure-store";
    const SecureStore = (await import(
      /* @vite-ignore */ modName
    )) as Partial<SecureStorageBackend>;
    if (
      typeof SecureStore.getItemAsync === "function" &&
      typeof SecureStore.setItemAsync === "function" &&
      typeof SecureStore.deleteItemAsync === "function"
    ) {
      return SecureStore as SecureStorageBackend;
    }
  } catch {
    // Running in Node/Vitest or non-native test harness
  }
  return fallbackBackend;
}

export async function getStoredSessionToken(): Promise<string | null> {
  const store = await getBackend();
  return store.getItemAsync(SESSION_KEY);
}

export async function saveSessionToken(token: string): Promise<void> {
  if (!token || token.trim().length < 8) {
    throw new Error("Refusing to persist invalid session token.");
  }
  const store = await getBackend();
  await store.setItemAsync(SESSION_KEY, token.trim());
}

export async function clearSessionToken(): Promise<void> {
  const store = await getBackend();
  await store.deleteItemAsync(SESSION_KEY);
}
