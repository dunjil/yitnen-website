"use client";
import { useEffect, useRef, useState } from "react";
import { COUNTRIES, flagEmoji, type Country } from "@/lib/countries";

const DEFAULT_COUNTRY = COUNTRIES.find((c) => c.iso2 === "US")!;

/**
 * Phone number field with a searchable flag + dial-code picker. Combines
 * the dial code and the digits into one plain string submitted under
 * `name` (e.g. "+234 8012345678"), so it drops into existing FormData-based
 * submit handlers like a normal <input>.
 */
export function PhoneField({
  name,
  selectedCountry,
  onCountryChange,
}: {
  name: string;
  selectedCountry?: Country;
  onCountryChange?: (country: Country) => void;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [localCountry, setLocalCountry] = useState<Country>(DEFAULT_COUNTRY);
  const [number, setNumber] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const country = selectedCountry ?? localCountry;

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
    if (selectedCountry === undefined) setLocalCountry(c);
    onCountryChange?.(c);
    setOpen(false);
    setQuery("");
  }

  const combined = number.trim() ? `+${country.dial} ${number.trim()}` : "";

  return (
    <div className="phone-field" ref={rootRef}>
      <input type="hidden" name={name} value={combined} />
      <button
        type="button"
        className="inp phone-code"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span aria-hidden="true">{flagEmoji(country.iso2)}</span>
        <span className="phone-dial">+{country.dial}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9AA8BA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <input
        className="inp phone-num"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="Phone number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />
      {open && (
        <div className="combo-panel phone-panel" role="listbox">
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
                aria-selected={country.iso2 === c.iso2}
                onClick={() => choose(c)}
              >
                <span aria-hidden="true">{flagEmoji(c.iso2)}</span> {c.name} <span className="combo-dial">+{c.dial}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
