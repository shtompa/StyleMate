"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";

interface OutfitSearchBarProps {
  initialValue?: string;
  onSearch: (value: string) => void;
}

export function OutfitSearchBar({ initialValue = "", onSearch }: OutfitSearchBarProps) {
  const [inputValue, setInputValue] = useState(initialValue);
  const lastEmittedRef = useRef(initialValue);
  const debounced = useDebounce(inputValue, 200);

  useEffect(() => {
    if (initialValue !== lastEmittedRef.current) {
      lastEmittedRef.current = initialValue;
      setInputValue(initialValue);
    }
  }, [initialValue]);

  useEffect(() => {
    if (debounced !== lastEmittedRef.current) {
      lastEmittedRef.current = debounced;
      onSearch(debounced);
    }
  }, [debounced, onSearch]);

  return (
    <div className="relative flex-1">
      <label htmlFor="outfit-search" className="sr-only">
        Search outfits
      </label>
      <Search
        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]"
        aria-hidden="true"
      />
      <input
        id="outfit-search"
        type="search"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        placeholder="Search outfits, aesthetics, or brands (e.g. linen, Zara)…"
        className="w-full rounded-full bg-[var(--bg-secondary)] py-2.5 pl-11 pr-10 text-base text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-colors focus:bg-[var(--bg-elevated)] sm:text-sm"
      />
      {inputValue ? (
        <button
          type="button"
          onClick={() => {
            setInputValue("");
            onSearch("");
          }}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
