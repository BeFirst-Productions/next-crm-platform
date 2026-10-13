"use client";

import * as React from "react";
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip } from "@/components/ui/Tooltip";

export interface DatePickerProps {
  value?: string | null;
  onChange: (date: string) => void;
  label?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  disabled?: boolean;
  minDate?: string;
  maxDate?: string;
  className?: string;
  required?: boolean;
  id?: string;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const DAY_LABELS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

/**
 * Normalizes input date string into YYYY-MM-DD format if valid, or null if invalid.
 */
function parseAndNormalizeDate(input: string): string | null {
  if (!input || !input.trim()) return "";

  const trimmed = input.trim();

  // If already YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const [y, m, d] = trimmed.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    if (
      date.getFullYear() === y &&
      date.getMonth() === m - 1 &&
      date.getDate() === d
    ) {
      return trimmed;
    }
  }

  // Handle DD-MM-YYYY or DD/MM/YYYY
  const parts = trimmed.split(/[-/.]/);
  if (parts.length === 3) {
    // If format is DD/MM/YYYY
    if (parts[0].length <= 2 && parts[1].length <= 2 && parts[2].length === 4) {
      const d = Number(parts[0]);
      const m = Number(parts[1]);
      const y = Number(parts[2]);
      const date = new Date(y, m - 1, d);
      if (
        date.getFullYear() === y &&
        date.getMonth() === m - 1 &&
        date.getDate() === d
      ) {
        return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      }
    }
    // If format is YYYY/MM/DD
    if (parts[0].length === 4 && parts[1].length <= 2 && parts[2].length <= 2) {
      const y = Number(parts[0]);
      const m = Number(parts[1]);
      const d = Number(parts[2]);
      const date = new Date(y, m - 1, d);
      if (
        date.getFullYear() === y &&
        date.getMonth() === m - 1 &&
        date.getDate() === d
      ) {
        return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      }
    }
  }

  // Attempt standard Date parsing
  const parsed = new Date(trimmed);
  if (!isNaN(parsed.getTime())) {
    const y = parsed.getFullYear();
    const m = String(parsed.getMonth() + 1).padStart(2, "0");
    const d = String(parsed.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  return null;
}

export function DatePicker({
  value,
  onChange,
  label,
  placeholder = "YYYY-MM-DD",
  error,
  helperText,
  disabled = false,
  minDate,
  maxDate,
  className,
  required = false,
  id,
}: DatePickerProps) {
  const generatedId = React.useId();
  const inputId = id || generatedId;

  // Extract clean YYYY-MM-DD from value
  const cleanValue = React.useMemo(() => {
    if (!value) return "";
    return value.includes("T") ? value.split("T")[0] : value;
  }, [value]);

  const [isOpen, setIsOpen] = React.useState(false);
  const [inputText, setInputText] = React.useState(cleanValue);

  // Sync internal text when external value changes
  React.useEffect(() => {
    setInputText(cleanValue);
  }, [cleanValue]);

  // Calendar View State (Year & Month being browsed)
  const [viewDate, setViewDate] = React.useState<Date>(() => {
    if (cleanValue) {
      const [y, m, d] = cleanValue.split("-").map(Number);
      const parsed = new Date(y, m - 1, d || 1);
      if (!isNaN(parsed.getTime())) return parsed;
    }
    return new Date();
  });

  const containerRef = React.useRef<HTMLDivElement>(null);

  // Close calendar popover on click outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  React.useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Update viewDate whenever cleanValue changes and calendar opens
  const handleOpenCalendar = () => {
    if (disabled) return;
    if (cleanValue) {
      const [y, m, d] = cleanValue.split("-").map(Number);
      const parsed = new Date(y, m - 1, d || 1);
      if (!isNaN(parsed.getTime())) {
        setViewDate(parsed);
      }
    } else {
      setViewDate(new Date());
    }
    setIsOpen((prev) => !prev);
  };

  // Manual typing handler
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setInputText(raw);

    if (!raw.trim()) {
      onChange("");
      return;
    }

    const normalized = parseAndNormalizeDate(raw);
    if (normalized) {
      onChange(normalized);
    }
  };

  const handleInputBlur = () => {
    if (!inputText.trim()) {
      onChange("");
      return;
    }

    const normalized = parseAndNormalizeDate(inputText);
    if (normalized) {
      setInputText(normalized);
      onChange(normalized);
    } else {
      // Revert to current valid value if invalid input was left
      setInputText(cleanValue);
    }
  };

  // Calendar Selection Handler
  const handleSelectDay = (year: number, month: number, day: number) => {
    const formatted = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setInputText(formatted);
    onChange(formatted);
    setIsOpen(false);
  };

  // Quick Presets
  const handleSelectPreset = (daysFromToday: number) => {
    const target = new Date();
    target.setDate(target.getDate() + daysFromToday);
    const y = target.getFullYear();
    const m = String(target.getMonth() + 1).padStart(2, "0");
    const d = String(target.getDate()).padStart(2, "0");
    const formatted = `${y}-${m}-${d}`;

    setInputText(formatted);
    onChange(formatted);
    setViewDate(target);
    setIsOpen(false);
  };

  const handleClear = () => {
    setInputText("");
    onChange("");
    setIsOpen(false);
  };

  // Calendar Grid Calculation
  const currentYear = viewDate.getFullYear();
  const currentMonth = viewDate.getMonth();

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();

  const todayStr = React.useMemo(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }, []);

  const handlePrevMonth = () => {
    setViewDate(new Date(currentYear, currentMonth - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(currentYear, currentMonth + 1, 1));
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newYear = parseInt(e.target.value, 10);
    setViewDate(new Date(newYear, currentMonth, 1));
  };

  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newMonth = parseInt(e.target.value, 10);
    setViewDate(new Date(currentYear, newMonth, 1));
  };

  // Generate Year dropdown options (e.g., current year - 10 to current year + 10)
  const currentSystemYear = new Date().getFullYear();
  const yearOptions = React.useMemo(() => {
    const years: number[] = [];
    for (let y = currentSystemYear - 15; y <= currentSystemYear + 15; y++) {
      years.push(y);
    }
    return years;
  }, [currentSystemYear]);

  return (
    <div ref={containerRef} className={cn("relative w-full space-y-1.5", className)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold text-slate-300 tracking-wide"
        >
          {label} {required && <span className="text-rose-400">*</span>}
        </label>
      )}

      {/* Input Field with Manual Typing + Calendar Trigger */}
      <div className="relative flex items-center">
        <input
          id={inputId}
          type="text"
          value={inputText}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete="off"
          className={cn(
            "w-full bg-[#0a1222] border rounded-xl pl-9 pr-16 py-2.5 text-xs text-white placeholder:text-slate-500 font-mono transition-all",
            "focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50",
            error
              ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/40"
              : "border-[#162544] hover:border-[#22375e]",
            disabled && "opacity-50 cursor-not-allowed bg-slate-900"
          )}
        />

        {/* Left Calendar Visual Icon */}
        <div className="absolute left-3 flex items-center pointer-events-none text-slate-400">
          <CalendarIcon className="w-4 h-4 text-slate-400" />
        </div>

        {/* Right Controls: Clear button + Interactive Calendar Toggle */}
        <div className="absolute right-2 flex items-center gap-1">
          {cleanValue && !disabled && (
            <Tooltip content="Clear Date" position="top">
              <button
                type="button"
                onClick={handleClear}
                className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Clear Date"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </Tooltip>
          )}

          <Tooltip content="Open Interactive Calendar" position="top">
            <button
              type="button"
              onClick={handleOpenCalendar}
              disabled={disabled}
              className={cn(
                "p-1.5 rounded-lg text-slate-300 hover:text-white transition-all cursor-pointer",
                isOpen
                  ? "bg-blue-600/30 text-blue-400 border border-blue-500/40"
                  : "hover:bg-[#162544]"
              )}
              aria-label="Open Interactive Calendar"
            >
              <CalendarIcon className="w-4 h-4 text-cyan-400" />
            </button>
          </Tooltip>
        </div>
      </div>

      {error && <p className="text-[11px] text-rose-400 font-medium pl-1">{error}</p>}
      {helperText && !error && (
        <p className="text-[11px] text-slate-400 pl-1">{helperText}</p>
      )}

      {/* =================================================================== */}
      {/* INTERACTIVE CALENDAR POPOVER */}
      {/* =================================================================== */}
      {isOpen && (
        <div className="absolute z-50 mt-1.5 w-72 rounded-2xl bg-[#0b1426] border border-[#1d3158] shadow-2xl p-4 animate-fade-in backdrop-blur-md">
          {/* Calendar Header with Month/Year Navigation */}
          <div className="flex items-center justify-between gap-1 pb-3 mb-2 border-b border-[#162544]">
            <Tooltip content="Previous Month" position="top">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#13223f] transition-colors cursor-pointer"
                aria-label="Previous Month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </Tooltip>

            {/* Quick Month & Year Dropdowns */}
            <div className="flex items-center gap-1.5">
              <select
                value={currentMonth}
                onChange={handleMonthChange}
                className="bg-[#080f1d] border border-[#1b2b48] text-xs font-semibold text-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {MONTH_NAMES.map((name, idx) => (
                  <option key={name} value={idx}>
                    {name}
                  </option>
                ))}
              </select>

              <select
                value={currentYear}
                onChange={handleYearChange}
                className="bg-[#080f1d] border border-[#1b2b48] text-xs font-mono font-semibold text-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                {yearOptions.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            <Tooltip content="Next Month" position="top">
              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#13223f] transition-colors cursor-pointer"
                aria-label="Next Month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </Tooltip>
          </div>

          {/* Days of Week Row */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1">
            {DAY_LABELS.map((day) => (
              <span
                key={day}
                className="text-[10px] font-bold text-slate-400 uppercase tracking-wider py-1"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Calendar Dates Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {/* Previous Month Overflow Days */}
            {Array.from({ length: firstDayOfMonth }).map((_, i) => {
              const prevDay = daysInPrevMonth - firstDayOfMonth + i + 1;
              return (
                <button
                  key={`prev-${i}`}
                  type="button"
                  onClick={() => handleSelectDay(currentYear, currentMonth - 1, prevDay)}
                  className="h-8 rounded-lg text-xs font-mono text-slate-600 hover:text-slate-400 hover:bg-[#0f1d35] transition-colors cursor-pointer flex items-center justify-center"
                >
                  {prevDay}
                </button>
              );
            })}

            {/* Current Month Days */}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const dayNum = i + 1;
              const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
              const isSelected = cleanValue === dateStr;
              const isToday = todayStr === dateStr;
              const isOutOfRange = Boolean(
                (minDate && dateStr < minDate) || (maxDate && dateStr > maxDate)
              );

              return (
                <button
                  key={`cur-${dayNum}`}
                  type="button"
                  disabled={isOutOfRange}
                  onClick={() => !isOutOfRange && handleSelectDay(currentYear, currentMonth, dayNum)}
                  className={cn(
                    "h-8 rounded-lg text-xs font-mono transition-all cursor-pointer flex items-center justify-center relative",
                    isOutOfRange && "opacity-30 cursor-not-allowed hover:bg-transparent",
                    isSelected
                      ? "bg-blue-600 text-white font-bold shadow-md shadow-blue-600/30 ring-1 ring-blue-400"
                      : isToday
                      ? "bg-[#132446] text-cyan-300 font-bold border border-cyan-500/40 hover:bg-[#1a315e]"
                      : "text-slate-200 hover:bg-[#132446] hover:text-white"
                  )}
                >
                  {dayNum}
                  {isToday && !isSelected && (
                    <span className="w-1 h-1 rounded-full bg-cyan-400 absolute bottom-1" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Quick Presets & Clear Toolbar */}
          <div className="pt-3 mt-3 border-t border-[#162544] flex items-center justify-between text-[11px] gap-1">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectPreset(0)}
                className="px-2 py-1 rounded-md bg-[#0f1d35] hover:bg-[#182d52] text-cyan-300 font-medium transition-colors cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => handleSelectPreset(1)}
                className="px-2 py-1 rounded-md bg-[#0f1d35] hover:bg-[#182d52] text-slate-300 hover:text-white font-medium transition-colors cursor-pointer"
              >
                Tomorrow
              </button>
              <button
                type="button"
                onClick={() => handleSelectPreset(7)}
                className="px-2 py-1 rounded-md bg-[#0f1d35] hover:bg-[#182d52] text-slate-300 hover:text-white font-medium transition-colors cursor-pointer"
              >
                +7 Days
              </button>
            </div>

            <button
              type="button"
              onClick={handleClear}
              className="text-slate-400 hover:text-rose-400 transition-colors font-medium cursor-pointer px-1.5 py-1"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
