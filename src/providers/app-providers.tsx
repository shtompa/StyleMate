"use client";

import type { ReactNode } from "react";
import { ToastProvider } from "@/components/ui/toast";
import { MockProvider } from "./mock-provider";
import { QueryProvider } from "./query-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <MockProvider>
      <QueryProvider>
        <ToastProvider>{children}</ToastProvider>
      </QueryProvider>
    </MockProvider>
  );
}
