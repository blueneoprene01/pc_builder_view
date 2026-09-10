"use client";

import { Search } from "lucide-react";
import { memo } from "react";

function SearchBarComponent() {
  return (
    <label className="search-shell group">
      <span className="sr-only">Search components</span>
      <Search aria-hidden="true" className="size-5 shrink-0 text-white/45 transition-colors group-focus-within:text-white/80" />
      <input
        type="search"
        name="component-search"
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
