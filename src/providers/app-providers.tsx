"use client";

import type { ReactNode } from "react";
import { MockProvider } from "./mock-provider";
import { QueryProvider } from "./query-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MockProvider>
      <QueryProvider>{children}</QueryProvider>
    </MockProvider>
  );
}
