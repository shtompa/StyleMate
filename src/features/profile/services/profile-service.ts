import { apiClient } from "@/services/api/client";
import { API_ENDPOINTS } from "@/services/api/endpoints";
import type { User, UserPreferences } from "@/types/domain";

export const profileService = {
  async updateProfile(payload: { name: string; email: string }): Promise<User> {
    return apiClient.patch<User>(API_ENDPOINTS.me, payload);
  },

  async getPreferences(): Promise<UserPreferences> {
    return apiClient.get<UserPreferences>(API_ENDPOINTS.preferences);
  },

  async updatePreferences(preferences: UserPreferences): Promise<UserPreferences> {
    return apiClient.put<UserPreferences>(API_ENDPOINTS.preferences, preferences);
  },
};
