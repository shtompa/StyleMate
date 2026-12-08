import { http, HttpResponse } from "msw";
import { INITIAL_MOCK_USERS, type MockUserRecord } from "@mocks/data/users";
import type { UserPreferences } from "@/types/domain";

let mockUsers: MockUserRecord[] = structuredClone(INITIAL_MOCK_USERS);
let activeTokens: Record<string, string> = {};

export function resetAuthStore() {
  mockUsers = structuredClone(INITIAL_MOCK_USERS);
  activeTokens = {};
}

export function getAuthenticatedUserFromRequest(request: Request): MockUserRecord | null {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.slice("Bearer ".length).trim();
  const userId =
    activeTokens[token] ??
    (token.startsWith("mock-token-") ? token.replace("mock-token-", "") : null);
  if (!userId) return null;
  return mockUsers.find((u) => u.id === userId) ?? null;
}

export const authHandlers = [
  http.post("*/api/auth/login", async ({ request }) => {
    const body = (await request.json()) as { email: string; password: string };
    const found = mockUsers.find(
      (u) =>
        u.email.toLowerCase() === body.email.trim().toLowerCase() && u.password === body.password
    );

    if (!found) {
      return HttpResponse.json(
        { code: "INVALID_CREDENTIALS", message: "Invalid email or password.", status: 401 },
        { status: 401 }
      );
    }

    const token = `mock-token-${found.id}`;
    activeTokens[token] = found.id;

    return HttpResponse.json({
      data: {
        token,
        user: {
          id: found.id,
          name: found.name,
          email: found.email,
        },
      },
    });
  }),

  http.post("*/api/auth/signup", async ({ request }) => {
    const body = (await request.json()) as { name: string; email: string; password: string };
    const emailNormalized = body.email.trim().toLowerCase();

    if (mockUsers.some((u) => u.email.toLowerCase() === emailNormalized)) {
      return HttpResponse.json(
        {
          code: "EMAIL_EXISTS",
          message: "An account with this email already exists.",
          status: 409,
        },
        { status: 409 }
      );
    }

    const newUser: MockUserRecord = {
      id: `user-${Date.now()}`,
      name: body.name.trim(),
      email: emailNormalized,
      password: body.password,
      preferences: {
        category: "women",
        styles: ["minimalist"],
        occasions: ["everyday"],
        budget: { min: 3000, max: 5000, tierId: "3000-5000" },
        preferredColors: ["beige"],
      },
    };

    mockUsers.push(newUser);
    const token = `mock-token-${newUser.id}`;
    activeTokens[token] = newUser.id;

    return HttpResponse.json(
      {
        data: {
          token,
          user: {
            id: newUser.id,
            name: newUser.name,
            email: newUser.email,
          },
        },
      },
      { status: 201 }
    );
  }),

  http.post("*/api/auth/logout", ({ request }) => {
    const authHeader = request.headers.get("Authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.slice("Bearer ".length).trim();
      delete activeTokens[token];
    }
    return HttpResponse.json({ data: { loggedOut: true } });
  }),

  http.get("*/api/users/me", ({ request }) => {
    const user = getAuthenticatedUserFromRequest(request);
    if (!user) {
      return HttpResponse.json(
        { code: "UNAUTHORIZED", message: "Please log in to view your profile.", status: 401 },
        { status: 401 }
      );
    }

    return HttpResponse.json({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        preferences: user.preferences,
      },
    });
  }),

  http.patch("*/api/users/me", async ({ request }) => {
    const user = getAuthenticatedUserFromRequest(request);
    if (!user) {
      return HttpResponse.json(
        { code: "UNAUTHORIZED", message: "Please log in to update your profile.", status: 401 },
        { status: 401 }
      );
    }

    const body = (await request.json()) as { name?: string; email?: string };
    if (body.name) user.name = body.name.trim();
    if (body.email) user.email = body.email.trim().toLowerCase();

    return HttpResponse.json({
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        preferences: user.preferences,
      },
    });
  }),

  http.get("*/api/users/preferences", ({ request }) => {
    const user = getAuthenticatedUserFromRequest(request);
    if (!user) {
      return HttpResponse.json(
        { code: "UNAUTHORIZED", message: "Authentication required.", status: 401 },
        { status: 401 }
      );
    }

    return HttpResponse.json({ data: user.preferences });
  }),

  http.put("*/api/users/preferences", async ({ request }) => {
    const user = getAuthenticatedUserFromRequest(request);
    if (!user) {
      return HttpResponse.json(
        { code: "UNAUTHORIZED", message: "Authentication required.", status: 401 },
        { status: 401 }
      );
    }

    const body = (await request.json()) as UserPreferences;
    user.preferences = body;
    return HttpResponse.json({ data: user.preferences });
  }),
];
