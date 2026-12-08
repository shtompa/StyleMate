"use client";

import { useEffect, useState, type ReactNode } from "react";
import { getEnvConfig } from "@/config/env";

let workerStartPromise: Promise<unknown> | null = null;

function ensureWorkerStarted(): Promise<unknown> {
  if (!workerStartPromise) {
    workerStartPromise = import("@mocks/browser").then(({ worker }) =>
      worker.start({
        onUnhandledFrame: "bypass",
        quiet: true,
      })
    );
  }
  return workerStartPromise;
}

export function MockProvider({ children }: { children: ReactNode }) {
  const isMockingEnabled = getEnvConfig().isMockingEnabled;
  const [ready, setReady] = useState(!isMockingEnabled);

  useEffect(() => {
    if (!isMockingEnabled) return;
    let active = true;

    void ensureWorkerStarted().then(() => {
      if (active) setReady(true);
    });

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
