import { apiClient } from "@/services/api/client";
import { API_ENDPOINTS } from "@/services/api/endpoints";
import { authTokenStorage } from "@/services/auth/token-storage";
import type { AuthSessionDto } from "@/types/api";
import type { User } from "@/types/domain";

export interface AuthSession {
  token: string;
  user: User;
}

export interface AuthServiceAdapter {
  login(email: string, password: string): Promise<AuthSession>;
  signup(name: string, email: string, password: string): Promise<AuthSession>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<User>;
}

function mapSessionDto(dto: AuthSessionDto): AuthSession {
  return {
    token: dto.token,
    user: {
      id: dto.user.id,
      name: dto.user.name,
      email: dto.user.email,
      avatarUrl: dto.user.avatar_url,
    },
  };
}

export const authService: AuthServiceAdapter = {
  async login(email, password) {
    const dto = await apiClient.post<AuthSessionDto>(API_ENDPOINTS.login, { email, password });
    const session = mapSessionDto(dto);
    authTokenStorage.setToken(session.token);
    return session;
  },

  async signup(name, email, password) {
    const dto = await apiClient.post<AuthSessionDto>(API_ENDPOINTS.signup, {
      name,
      email,
      password,
    });
    const session = mapSessionDto(dto);
    authTokenStorage.setToken(session.token);
    return session;
  },

  async logout() {
    try {
      await apiClient.post(API_ENDPOINTS.logout);
    } finally {
      authTokenStorage.clearToken();
    }
  },

  async getCurrentUser() {
    return apiClient.get<User>(API_ENDPOINTS.me);
  },
};
