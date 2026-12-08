"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/components/ui/toast";
import { authService } from "@/features/authentication/services/auth-service";
import { WISHLIST_QUERY_KEY } from "@/features/wishlist/hooks/use-wishlist";
import { wishlistService } from "@/features/wishlist/services/wishlist-service";
import { useWishlistStore } from "@/features/wishlist/stores/wishlist-store";
import { useHasHydrated } from "@/hooks/use-has-hydrated";
import { authTokenStorage } from "@/services/auth/token-storage";

export const AUTH_USER_QUERY_KEY = ["auth", "me"] as const;

export function useAuth() {
  const hasHydrated = useHasHydrated();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const token = hasHydrated ? authTokenStorage.getToken() : null;
  const isAuthenticated = Boolean(token);

  const userQuery = useQuery({
    queryKey: AUTH_USER_QUERY_KEY,
    queryFn: () => authService.getCurrentUser(),
    enabled: isAuthenticated,
    retry: false,
  });

  async function mergeGuestWishlist() {
    const guestItems = useWishlistStore.getState().items;
    if (guestItems.length === 0) return;

    await wishlistService.mergeGuestItems(
      guestItems.map((item) => ({ itemId: item.itemId, itemType: item.itemType }))
    );
    useWishlistStore.getState().clearGuestWishlist();
  }

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      authService.login(email, password),
    onSuccess: async () => {
      await mergeGuestWishlist();
      await queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY });
      await queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY });
      showToast("Signed in successfully");
    },
  });

  const signupMutation = useMutation({
    mutationFn: ({ name, email, password }: { name: string; email: string; password: string }) =>
      authService.signup(name, email, password),
    onSuccess: async () => {
      await mergeGuestWishlist();
      await queryClient.invalidateQueries({ queryKey: AUTH_USER_QUERY_KEY });
      await queryClient.invalidateQueries({ queryKey: WISHLIST_QUERY_KEY });
      showToast("Account created");
    },
  });

  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: AUTH_USER_QUERY_KEY });
      queryClient.removeQueries({ queryKey: WISHLIST_QUERY_KEY });
      showToast("Signed out");
    },
  });

  return {
    user: userQuery.data ?? null,
    isAuthenticated,
    isLoading: !hasHydrated || (isAuthenticated && userQuery.isLoading),
    loginMutation,
    signupMutation,
    logoutMutation,
  };
}
