"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { AlertCircle, X } from "lucide-react";

interface ToastMessage {
  id: string;
  text: string;
  tone?: "default" | "error";
}

interface ToastContextValue {
  showToast: (text: string, tone?: "default" | "error") => void;
}

const ToastContext = createContext<ToastContextValue>({
  showToast: () => {},
});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (text: string, tone: "default" | "error" = "default") => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      setTimeout(() => {
        dismiss(id);
      }, 3500);
    },
    [dismiss]
  );

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-[calc(5.25rem+env(safe-area-inset-bottom))] right-4 z-50 flex flex-col gap-2 md:bottom-6"
      >
        {toasts.map((toast) => {
          const isError = toast.tone === "error";
          return (
            <div
              key={toast.id}
              role={isError ? "alert" : "status"}
              className={`flex items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-sm font-medium ${
                isError
                  ? "border-[var(--accent)] bg-[var(--bg-elevated)] text-[var(--accent)] shadow-[var(--shadow-accent)]"
                  : "border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-[var(--shadow-float)]"
              }`}
            >
              <span className="flex items-center gap-2">
                {isError ? (
                  <>
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="font-semibold">Error: </span>
                  </>
                ) : null}
                <span>{toast.text}</span>
              </span>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="shrink-0 rounded-full p-1 transition-opacity hover:opacity-75"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  return useContext(ToastContext);
}
