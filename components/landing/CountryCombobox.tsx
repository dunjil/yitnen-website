"use client";
import { useEffect, useRef, useState } from "react";
import { COUNTRIES, flagEmoji, type Country } from "@/lib/countries";

/**
 * Searchable country picker. Renders a hidden <input> under `name` so it
 * drops straight into a plain <form>/FormData submit like a native <select>.
 */
export function CountryCombobox({
  name,
  required,
  placeholder = "Select…",
  selectedCountry,
  onCountryChange,
}: {
  name: string;
  required?: boolean;
  placeholder?: string;
  selectedCountry?: Country | null;
  onCountryChange?: (country: Country) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [localSelected, setLocalSelected] = useState<Country | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = selectedCountry === undefined ? localSelected : selectedCountry;

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const filtered =
    query.trim() === ""
      ? COUNTRIES
      : COUNTRIES.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));

  function choose(c: Country) {
    if (selectedCountry === undefined) setLocalSelected(c);
    onCountryChange?.(c);
    setOpen(false);
    setQuery("");
  }

  return (
    <div className="combo" ref={rootRef}>
      <input type="hidden" name={name} value={selected?.name ?? ""} />
      <button
        type="button"
        className="inp combo-btn"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-invalid={required && !selected ? true : undefined}
      >
        <span className="combo-val">
          {selected ? (
            <>
              <span aria-hidden="true">{flagEmoji(selected.iso2)}</span> {selected.name}
            </>
          ) : (
            <span className="combo-ph">{placeholder}</span>
          )}
        </span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9AA8BA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && (
        <div className="combo-panel" role="listbox">
          <input
            autoFocus
            className="inp combo-search"
            placeholder="Search countries…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="combo-list">
            {filtered.length === 0 && <div className="combo-empty">No matches</div>}
            {filtered.map((c) => (
              <button
                type="button"
                key={c.iso2}
                className="combo-opt"
                role="option"
                aria-selected={selected?.iso2 === c.iso2}
                onClick={() => choose(c)}
              >
                <span aria-hidden="true">{flagEmoji(c.iso2)}</span> {c.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
