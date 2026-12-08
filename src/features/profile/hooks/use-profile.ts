"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/toast";
import { AUTH_USER_QUERY_KEY } from "@/features/authentication/hooks/use-auth";
import { profileService } from "@/features/profile/services/profile-service";
import type { UserPreferences } from "@/types/domain";

export const PREFERENCES_QUERY_KEY = ["users", "preferences"] as const;

export function useProfile() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const preferencesQuery = useQuery({
    queryKey: PREFERENCES_QUERY_KEY,
    queryFn: () => profileService.getPreferences(),
  });

  const updateProfileMutation = useMutation({
    mutationFn: (payload: { name: string; email: string }) => profileService.updateProfile(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY });
      showToast("Profile updated");
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : "Could not update profile", "error");
    },
  });

  const updatePreferencesMutation = useMutation({
    mutationFn: (prefs: UserPreferences) => profileService.updatePreferences(prefs),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: PREFERENCES_QUERY_KEY });
      await queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY });
      showToast("Style preferences saved");
    },
    onError: (err) => {
      showToast(err instanceof Error ? err.message : "Could not save preferences", "error");
    },
  });

  return {
    preferencesQuery,
    updateProfileMutation,
    updatePreferencesMutation,
  };
}
