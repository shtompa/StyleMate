import { describe, expect, it, vi, afterEach } from "vitest";
import { getEnvConfig } from "@/config/env";

describe("getEnvConfig", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns validated defaults when env variables are provided", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "development");
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "http://localhost:3000/api");
    vi.stubEnv("NEXT_PUBLIC_API_MOCKING", "enabled");

    const config = getEnvConfig();

    expect(config).toEqual({
      appEnv: "development",
      apiBaseUrl: "http://localhost:3000/api",
      isMockingEnabled: true,
    });
  });

  it("throws a clear validation error when API base URL is invalid", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "not-a-valid-url");
    vi.stubEnv("NEXT_PUBLIC_API_MOCKING", "disabled");

    expect(() => getEnvConfig()).toThrow(/NEXT_PUBLIC_API_BASE_URL/i);
  });
});
