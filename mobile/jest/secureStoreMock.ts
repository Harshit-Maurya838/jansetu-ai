/** In-memory expo-secure-store for tests (wired in jest/setup.ts). */
export const store = new Map<string, string>();

export const setItemAsync = async (key: string, value: string) => void store.set(key, value);
export const getItemAsync = async (key: string) => store.get(key) ?? null;
export const deleteItemAsync = async (key: string) => void store.delete(key);
