"use client";

import { Search } from "lucide-react";
import { memo, useEffect, useRef } from "react";

import { useCatalogStore } from "@/store/use-catalog-store";

function SearchBarComponent() {
  const inputRef = useRef<HTMLInputElement>(null);
  const query = useCatalogStore((state) => state.query);
  const setQuery = useCatalogStore((state) => state.setQuery);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (event.key !== "/" || target?.matches("input, textarea, select")) return;
      event.preventDefault();
      inputRef.current?.focus();
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <label className="search-shell group">
      <span className="sr-only">Search components</span>
      <Search aria-hidden="true" className="size-5 shrink-0 text-white/45 transition-colors group-focus-within:text-white/80" />
      <input
        ref={inputRef}
        type="search"
        name="component-search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search components"
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/38"
      />
      <kbd className="hidden rounded-lg border border-white/10 bg-white/[0.045] px-2 py-1 text-xs text-white/35 sm:block">
        /
      </kbd>
    </label>
  );
}

export const SearchBar = memo(SearchBarComponent);
