import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiClient } from "@/services/api/client";
import { AppApiError } from "@/services/api/errors";
import { authTokenStorage } from "@/services/auth/token-storage";

describe("apiClient", () => {
  beforeEach(() => {
    authTokenStorage.clearToken();
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:3000/api");
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    authTokenStorage.clearToken();
  });

  it("unwraps ApiResponse<T> data and sends Bearer token when present", async () => {
    authTokenStorage.setToken("mock-jwt-token");
    const fetchMock = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ data: { id: "1", name: "Linen Set" } }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      })
    );
    vi.stubGlobal("fetch", fetchMock);

    const result = await apiClient.get<{ id: string; name: string }>("/outfits/1");

    expect(result).toEqual({ id: "1", name: "Linen Set" });
    const [, init] = fetchMock.mock.calls[0];
    expect((init?.headers as Record<string, string>)["Authorization"]).toBe(
      "Bearer mock-jwt-token"
    );
  });

  it("normalizes HTTP error responses into AppApiError and clears token on 401", async () => {
    authTokenStorage.setToken("expired-token");
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(
            JSON.stringify({ code: "UNAUTHORIZED", message: "Session expired", status: 401 }),
            { status: 401, headers: { "Content-Type": "application/json" } }
          )
        )
    );

    await expect(apiClient.get("/users/me")).rejects.toThrowError(AppApiError);
    expect(authTokenStorage.getToken()).toBeNull();
  });

  it("normalizes network failures into AppApiError with NETWORK_ERROR code", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));

    await expect(apiClient.get("/outfits")).rejects.toMatchObject({
      code: "NETWORK_ERROR",
      status: 0,
    });
  });
});
