import type { UserPreferences } from "@/types/domain";

export interface MockUserRecord {
  id: string;
  name: string;
  email: string;
  password: string;
  preferences: UserPreferences;
}

export const INITIAL_MOCK_USERS: MockUserRecord[] = [
  {
    id: "user-1",
    name: "Aarav Mehta",
    email: "aarav@stylemate.in",
    password: "Password123!",
    preferences: {
      category: "men",
      styles: ["smart-casual", "minimalist"],
      occasions: ["office", "date-night"],
      budget: { min: 3000, max: 10000, tierId: "5000-10000" },
      preferredColors: ["black", "beige"],
    },
  },
];
