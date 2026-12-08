import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_APP_ENV: z.enum(["development", "test", "production"]).default("development"),
  NEXT_PUBLIC_API_BASE_URL: z
    .url("NEXT_PUBLIC_API_BASE_URL must be a valid URL")
    .default("http://localhost:3000/api"),
  NEXT_PUBLIC_API_MOCKING: z.enum(["enabled", "disabled"]).default("enabled"),
});

export interface EnvConfig {
  appEnv: "development" | "test" | "production";
  apiBaseUrl: string;
  isMockingEnabled: boolean;
}

export function getEnvConfig(): EnvConfig {
  const parsed = envSchema.safeParse({
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_API_MOCKING: process.env.NEXT_PUBLIC_API_MOCKING,
  });

  if (!parsed.success) {
    const details = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Invalid environment configuration: ${details}`);
  }

  return {
    appEnv: parsed.data.NEXT_PUBLIC_APP_ENV,
    apiBaseUrl: parsed.data.NEXT_PUBLIC_API_BASE_URL.replace(/\/$/, ""),
    isMockingEnabled: parsed.data.NEXT_PUBLIC_API_MOCKING === "enabled",
  };
}
