"use client";

import { useEffect, useState, type ReactNode } from "react";
import { getEnvConfig } from "@/config/env";

export function MockProvider({ children }: { children: ReactNode }) {
  const isMockingEnabled = getEnvConfig().isMockingEnabled;
  const [ready, setReady] = useState(!isMockingEnabled);

  useEffect(() => {
    if (!isMockingEnabled) return;
    let active = true;

    async function startWorker() {
      const { worker } = await import("@mocks/browser");
      await worker.start({
        onUnhandledFrame: "bypass",
        quiet: true,
      });
      if (active) setReady(true);
    }

    void startWorker();
    return () => {
      active = false;
    };
  }, [isMockingEnabled]);

  if (!ready) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)]" aria-busy="true">
        <span className="sr-only">Initializing application</span>
      </div>
    );
  }

  return <>{children}</>;
}
