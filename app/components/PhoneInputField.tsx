'use client';

import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Search, Check } from 'lucide-react';

export interface CountryDialCode {
  code: string;
  country: string;
  iso: string;
}

export const COUNTRY_DIAL_CODES: CountryDialCode[] = [
  { code: '+855', country: 'Cambodia', iso: 'kh' },
  { code: '+1', country: 'United States', iso: 'us' },
  { code: '+84', country: 'Vietnam', iso: 'vn' },
  { code: '+65', country: 'Singapore', iso: 'sg' },
  { code: '+60', country: 'Malaysia', iso: 'my' },
  { code: '+86', country: 'China', iso: 'cn' },
  { code: '+81', country: 'Japan', iso: 'jp' },
  { code: '+82', country: 'South Korea', iso: 'kr' },
  { code: '+61', country: 'Australia', iso: 'au' },
  { code: '+44', country: 'United Kingdom', iso: 'gb' },
  { code: '+33', country: 'France', iso: 'fr' },
  { code: '+49', country: 'Germany', iso: 'de' },
  { code: '+91', country: 'India', iso: 'in' },
  { code: '+63', country: 'Philippines', iso: 'ph' },
  { code: '+62', country: 'Indonesia', iso: 'id' },
  { code: '+886', country: 'Taiwan', iso: 'tw' },
  { code: '+852', country: 'Hong Kong', iso: 'hk' },
  { code: '+856', country: 'Laos', iso: 'la' },
  { code: '+95', country: 'Myanmar', iso: 'mm' },
  { code: '+1', country: 'Canada', iso: 'ca' },
  { code: '+34', country: 'Spain', iso: 'es' },
  { code: '+39', country: 'Italy', iso: 'it' },
  { code: '+971', country: 'UAE', iso: 'ae' },
];

export function parsePhoneNumber(rawPhone: string): { dialCode: string; nationalNumber: string } {
  if (!rawPhone || !rawPhone.trim()) {
    return { dialCode: '+855', nationalNumber: '' };
  }
  const trimmed = rawPhone.trim();
  // Sort by code length descending so longer codes (+886, +855) match first
  const sorted = [...COUNTRY_DIAL_CODES].sort((a, b) => b.code.length - a.code.length);
  for (const c of sorted) {
    if (trimmed.startsWith(c.code)) {
      const rest = trimmed.slice(c.code.length).trim();
      return { dialCode: c.code, nationalNumber: rest };
    }
  }
  if (trimmed.startsWith('+')) {
    const parts = trimmed.split(' ');
    if (parts.length > 1) {
      return { dialCode: parts[0], nationalNumber: parts.slice(1).join(' ') };
    }
  }
  return { dialCode: '+855', nationalNumber: trimmed };
}

export function buildFullPhoneNumber(dialCode: string, nationalNumber: string): string {
  const clean = nationalNumber.trim();
  if (!clean) return '';
  return `${dialCode} ${clean}`;
}

interface PhoneInputFieldProps {
  value: string;
  onChange: (fullNumber: string) => void;
  id?: string;
  placeholder?: string;
  autoFocus?: boolean;
  required?: boolean;
  sizeVariant?: 'sm' | 'md' | 'lg';
  theme?: 'emerald' | 'blue';
}

export default function PhoneInputField({
  value,
  onChange,
  id,
  placeholder = '',
  autoFocus,
  required,
  sizeVariant = 'md',
  theme = 'blue',
}: PhoneInputFieldProps) {
  const parsed = parsePhoneNumber(value);

  // Keep chosen country code in persistent local state so it is never lost when user clears or types
  const [currentDialCode, setCurrentDialCode] = useState<string>(parsed.dialCode || '+855');
  const [localNumber, setLocalNumber] = useState<string>(parsed.nationalNumber);

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; width: number }>({
    top: 0,
    left: 0,
    width: 290,
  });

  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const dropdownMenuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Sync if external value changes (e.g. initial load or profile reset)
  useEffect(() => {
    const p = parsePhoneNumber(value);
    if (value && p.dialCode) {
      setCurrentDialCode(p.dialCode);
    }
    setLocalNumber(p.nationalNumber);
  }, [value]);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeCountry =
    COUNTRY_DIAL_CODES.find((c) => c.code === currentDialCode) || COUNTRY_DIAL_CODES[0];

  // Calculate position on screen
  const updatePosition = () => {
    if (!triggerButtonRef.current) return;
    const rect = triggerButtonRef.current.getBoundingClientRect();
    const dropdownWidth = 290;
    const dropdownEstimatedHeight = 280;

    const spaceBelow = window.innerHeight - rect.bottom;
    let top = rect.bottom + 6;

    // Flip upwards if cramped below and more room above
    if (spaceBelow < dropdownEstimatedHeight && rect.top > dropdownEstimatedHeight) {
      top = rect.top - dropdownEstimatedHeight - 6;
    }

    let left = rect.left;
    if (left + dropdownWidth > window.innerWidth - 12) {
      left = window.innerWidth - dropdownWidth - 12;
    }
    if (left < 12) left = 12;

    setCoords({
      top,
      left,
      width: dropdownWidth,
    });
  };

  useEffect(() => {
    if (!isOpen) return;

    updatePosition();

    const handleScrollOrResize = (e: Event) => {
      if (
        dropdownMenuRef.current &&
        e.target instanceof Node &&
        dropdownMenuRef.current.contains(e.target)
      ) {
        return;
      }
      updatePosition();
    };

    window.addEventListener('scroll', handleScrollOrResize, true);
    window.addEventListener('resize', handleScrollOrResize);

    return () => {
      window.removeEventListener('scroll', handleScrollOrResize, true);
      window.removeEventListener('resize', handleScrollOrResize);
    };
  }, [isOpen]);

  // Click outside listener
  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        triggerButtonRef.current &&
        !triggerButtonRef.current.contains(target) &&
        dropdownMenuRef.current &&
        !dropdownMenuRef.current.contains(target)
      ) {
        setIsOpen(false);
        setSearchQuery('');
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Focus search input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
    }
  }, [isOpen]);

  // Escape key closes
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        setSearchQuery('');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // User chooses country from dropdown: update code and keep number
  const handleSelectCountry = (country: CountryDialCode) => {
    setCurrentDialCode(country.code);
    const cleanNumber = localNumber.trim();
    const updated = cleanNumber ? `${country.code} ${cleanNumber}` : '';
    onChange(updated);
    setIsOpen(false);
    setSearchQuery('');
  };

  // User types phone number: keep selected country code
  const handleNumberChange = (newNumber: string) => {
    setLocalNumber(newNumber);
    const clean = newNumber.trim();
    if (!clean) {
      onChange('');
    } else {
      onChange(`${currentDialCode} ${clean}`);
    }
  };

  const filteredCountries = COUNTRY_DIAL_CODES.filter((c) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      c.country.toLowerCase().includes(q) ||
      c.code.includes(q) ||
      c.iso.toLowerCase().includes(q)
    );
  });

  const ringColor =
    theme === 'emerald'
      ? 'focus:ring-emerald-500/20 focus:border-emerald-600'
      : 'focus:ring-blue-500/20 focus:border-blue-500';

  const pyClass = sizeVariant === 'sm' ? 'py-1.5' : sizeVariant === 'lg' ? 'py-3' : 'py-2';
  const textClass = sizeVariant === 'sm' ? 'text-xs' : 'text-sm';
  const flagSize = sizeVariant === 'sm' ? 'text-sm' : 'text-base';

  return (
    <div className="flex items-center gap-2 w-full">
      {/* Country Code Trigger Button */}
      <div className="relative shrink-0">
        <button
          ref={triggerButtonRef}
          type="button"
          onClick={() => {
            updatePosition();
            setIsOpen(!isOpen);
          }}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          className={`flex items-center gap-2 bg-white border border-slate-300 rounded-xl px-2.5 ${pyClass} ${textClass} font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer focus:outline-none focus:ring-2 ${ringColor} shadow-2xs transition-all`}
        >
          <span
            className={`fi fi-${activeCountry.iso} ${flagSize} rounded-xs shadow-2xs shrink-0`}
            style={{ width: '1.33em', height: '1em' }}
            title={activeCountry.country}
          />
          <span className="font-mono text-slate-800">{activeCountry.code}</span>
          <ChevronDown
            size={14}
            className={`text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180 text-slate-700' : ''}`}
          />
        </button>

        {/* Portal-rendered Dropdown */}
        {mounted &&
          isOpen &&
          createPortal(
            <div
              ref={dropdownMenuRef}
              style={{
                position: 'fixed',
                top: `${coords.top}px`,
                left: `${coords.left}px`,
                width: `${coords.width}px`,
                zIndex: 999999,
              }}
              className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-2 animate-fadeIn ring-1 ring-black/5"
            >
              {/* Search Filter */}
              <div className="relative mb-2 px-1">
                <Search
                  size={14}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search country or code..."
                  className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 text-slate-800 placeholder:text-slate-400 font-medium"
                />
              </div>

              {/* Countries List */}
              <div className="max-h-56 overflow-y-auto space-y-0.5 scrollbar-thin">
                {filteredCountries.length > 0 ? (
                  filteredCountries.map((c) => {
                    const isSelected = c.code === currentDialCode && c.iso === activeCountry.iso;
                    return (
                      <button
                        key={c.iso + c.code}
                        type="button"
                        onClick={() => handleSelectCountry(c)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer text-left ${isSelected
                            ? 'bg-emerald-50 text-emerald-800 font-semibold'
                            : 'text-slate-700 hover:bg-slate-100'
                          }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`fi fi-${c.iso} text-base rounded-xs shadow-2xs shrink-0`}
                            style={{ width: '1.33em', height: '1em' }}
                          />
                          <span className="truncate">{c.country}</span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0 ml-2 font-mono text-slate-500">
                          <span>{c.code}</span>
                          {isSelected && <Check size={13} className="text-emerald-600" />}
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="py-4 text-center text-xs text-slate-400">
                    No matching countries
                  </div>
                )}
              </div>
            </div>,
            document.body
          )}
      </div>

      {/* National Number Input - No sample numbers */}
      <div className="relative flex-1">
        <input
          id={id}
          type="tel"
          required={required}
          autoFocus={autoFocus}
          value={localNumber}
          onChange={(e) => handleNumberChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full px-3.5 ${pyClass} ${textClass} bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 ${ringColor} text-slate-900 font-medium font-mono placeholder:text-slate-400 shadow-2xs transition-all`}
        />
      </div>
    </div>
  );
}
