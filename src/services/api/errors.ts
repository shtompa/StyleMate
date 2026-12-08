import type { ApiError } from "@/types/api";

export class AppApiError extends Error implements ApiError {
  readonly code: string;
  readonly status: number;
  readonly details?: Record<string, string[]>;

  constructor(error: ApiError) {
    super(error.message);
    this.name = "AppApiError";
    this.code = error.code;
    this.status = error.status;
    this.details = error.details;
  }
}

export function normalizeApiError(error: unknown, fallbackStatus = 500): AppApiError {
  if (error instanceof AppApiError) {
    return error;
  }

  if (typeof error === "object" && error !== null && "message" in error && "code" in error) {
    const candidate = error as Partial<ApiError>;
    return new AppApiError({
      code: String(candidate.code ?? "API_ERROR"),
      message: String(candidate.message ?? "An unexpected error occurred"),
      status: Number(candidate.status ?? fallbackStatus),
      details: candidate.details,
    });
  }

  if (error instanceof TypeError) {
    return new AppApiError({
      code: "NETWORK_ERROR",
      message: "Unable to reach the server. Please check your connection and try again.",
      status: 0,
    });
  }

  if (error instanceof Error) {
    return new AppApiError({
      code: "UNEXPECTED_ERROR",
      message: error.message,
      status: fallbackStatus,
    });
  }

  return new AppApiError({
    code: "UNKNOWN_ERROR",
    message: "Something went wrong. Please try again.",
    status: fallbackStatus,
  });
}
