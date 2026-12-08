"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";

interface OutfitSearchBarProps {
  initialValue?: string;
  onSearch: (value: string) => void;
}

export function OutfitSearchBar({ initialValue = "", onSearch }: OutfitSearchBarProps) {
  const [inputValue, setInputValue] = useState(initialValue);
  const debounced = useDebounce(inputValue, 200);

  useEffect(() => {
    if (debounced !== initialValue) {
      onSearch(debounced);
    }
  }, [debounced, initialValue, onSearch]);

  return (
    <div className="relative flex-1">
      <label htmlFor="outfit-search" className="sr-only">
        Search outfits
      </label>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]"
        aria-hidden="true"
      />
      <input
        id="outfit-search"
        type="search"
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        placeholder="Search outfits, styles, or brands (e.g. linen, Zara)..."
        className="w-full border border-[var(--border)] bg-[var(--bg-primary)] py-2.5 pl-10 pr-9 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--text-primary)] focus:outline-none"
      />
      {inputValue ? (
        <button
          type="button"
          onClick={() => {
            setInputValue("");
            onSearch("");
          }}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
