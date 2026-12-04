"use client";

import * as React from "react";
import { Sparkles, Copy, Check } from "lucide-react";
import { AVAILABLE_TOKENS } from "./types";

interface TokenInserterProps {
  onInsert?: (token: string) => void;
  className?: string;
}

export function TokenInserter({ onInsert, className = "" }: TokenInserterProps) {
  const [copiedToken, setCopiedToken] = React.useState<string | null>(null);

  const handleTokenClick = (token: string) => {
    if (onInsert) {
      onInsert(token);
    } else if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(token);
      setCopiedToken(token);
      setTimeout(() => setCopiedToken(null), 1800);
    }
  };

  return (
    <div className={`p-3 rounded-xl bg-[#071329] border border-[#162f59] space-y-2 ${className}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs font-bold text-sky-400">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Dynamic Variables (Click to {onInsert ? "Insert" : "Copy"})</span>
        </div>
        <span className="text-[10px] text-slate-400 font-medium">
          Auto-replaced per client &amp; package
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800 pr-1">
        {AVAILABLE_TOKENS.map((item) => (
          <button
            key={item.token}
            type="button"
            onClick={() => handleTokenClick(item.token)}
            title={`${item.label} (e.g. ${item.example})`}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#0a1b38] hover:bg-sky-950 border border-sky-800/40 hover:border-sky-500/60 text-[11px] font-mono font-semibold text-sky-300 hover:text-white transition cursor-pointer shadow-sm group"
          >
            <span>{item.token}</span>
            {copiedToken === item.token ? (
              <Check className="w-3 h-3 text-emerald-400" />
            ) : (
              <Copy className="w-2.5 h-2.5 opacity-40 group-hover:opacity-100 transition" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
