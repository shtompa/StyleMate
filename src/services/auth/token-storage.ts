export const SESSION_COOKIE_NAME = "stylemate_session";
const TOKEN_STORAGE_KEY = "stylemate_auth_token";

let memoryToken: string | null = null;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

export const authTokenStorage = {
  getToken(): string | null {
    if (memoryToken) return memoryToken;
    if (!isBrowser()) return null;
    try {
      const stored = window.localStorage.getItem(TOKEN_STORAGE_KEY);
      memoryToken = stored;
      return stored;
    } catch {
      return null;
    }
  },

  setToken(token: string): void {
    memoryToken = token;
    if (!isBrowser()) return;
    try {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
      document.cookie = `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; path=/; max-age=604800; SameSite=Lax`;
    } catch {
      // Ignore storage quota / restricted context errors in non-browser tests
    }
  },

  clearToken(): void {
    memoryToken = null;
    if (!isBrowser()) return;
    try {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
      document.cookie = `${SESSION_COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
    } catch {
      // Ignore storage errors
    }
  },
};
