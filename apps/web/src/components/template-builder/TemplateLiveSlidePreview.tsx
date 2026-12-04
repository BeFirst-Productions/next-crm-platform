"use client";

import * as React from "react";
import {
  TemplateSection,
  DynamicTokensData,
  interpolateTokens,
} from "./types";
import {
  Check,
  CheckCircle2,
  Sparkles,
  Package,
  Puzzle,
  ShieldCheck,
  Move,
  GripVertical,
  Image as ImageIcon,
  Plus,
  Trash2,
  RotateCcw,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Upload,
  Users,
} from "lucide-react";

interface TemplateLiveSlidePreviewProps {
  section: TemplateSection | null;
  slideNumber?: number;
  totalSlides?: number;
  sampleData?: DynamicTokensData;
  categoryName?: string;
  hideControls?: boolean;
  onUpdateSection?: (updates: Partial<TemplateSection>) => void;
  isEditable?: boolean;
}

interface DraggableCanvasItemProps {
  id: string;
  label?: string;
  groupId?: string;
  groupLabel?: string;
  isEditorActive: boolean;
  isGroupMode?: boolean;
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  offset?: { x: number; y: number };
  onOffsetChange?: (id: string, newOffset: { x: number; y: number }, groupId?: string) => void;
  onGroupNudge?: (groupId: string, dx: number, dy: number) => void;
  children: React.ReactNode;
  className?: string;
}

function DraggableCanvasItem({
  id,
  label,
  groupId,
  groupLabel,
  isEditorActive,
  isGroupMode = false,
  selectedId,
  onSelect,
  offset = { x: 0, y: 0 },
  onOffsetChange,
  onGroupNudge,
  children,
  className = "",
}: DraggableCanvasItemProps) {
  const [isDragging, setIsDragging] = React.useState(false);
  const [currentOffset, setCurrentOffset] = React.useState(offset);
  const isSelected = isEditorActive && selectedId === id;
  const dragStartRef = React.useRef<{
    mouseX: number;
    mouseY: number;
    initialX: number;
    initialY: number;
  } | null>(null);

  React.useEffect(() => {
    setCurrentOffset(offset);
  }, [offset.x, offset.y]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!isEditorActive) return;
    const target = e.target as HTMLElement;
    // Don't drag if clicking inside editable text or buttons
    if (target.isContentEditable || target.tagName === "INPUT" || target.tagName === "BUTTON") {
      return;
    }

    e.stopPropagation();
    setIsDragging(true);
    onSelect?.(id);

    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      initialX: currentOffset.x || 0,
      initialY: currentOffset.y || 0,
    };

    const handlePointerMove = (moveEvt: PointerEvent) => {
      if (!dragStartRef.current) return;
      const dx = moveEvt.clientX - dragStartRef.current.mouseX;
      const dy = moveEvt.clientY - dragStartRef.current.mouseY;
      const newX = Math.round(dragStartRef.current.initialX + dx);
      const newY = Math.round(dragStartRef.current.initialY + dy);
      setCurrentOffset({ x: newX, y: newY });
    };

    const handlePointerUp = (upEvt: PointerEvent) => {
      setIsDragging(false);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      if (dragStartRef.current) {
        const dx = upEvt.clientX - dragStartRef.current.mouseX;
        const dy = upEvt.clientY - dragStartRef.current.mouseY;
        const finalX = Math.round(dragStartRef.current.initialX + dx);
        const finalY = Math.round(dragStartRef.current.initialY + dy);
        onOffsetChange?.(id, { x: finalX, y: finalY }, isGroupMode ? groupId : undefined);
      }
      dragStartRef.current = null;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
  };

  const nudge = (dx: number, dy: number) => {
    if (isGroupMode && groupId && onGroupNudge) {
      onGroupNudge(groupId, dx, dy);
      return;
    }
    const next = { x: (currentOffset.x || 0) + dx, y: (currentOffset.y || 0) + dy };
    setCurrentOffset(next);
    onOffsetChange?.(id, next, isGroupMode ? groupId : undefined);
  };

  const reset = () => {
    setCurrentOffset({ x: 0, y: 0 });
    onOffsetChange?.(id, { x: 0, y: 0 }, isGroupMode ? groupId : undefined);
  };

  return (
    <div
      style={{
        transform: currentOffset.x !== 0 || currentOffset.y !== 0
          ? `translate(${currentOffset.x}px, ${currentOffset.y}px)`
          : undefined,
        transition: isDragging ? "none" : "transform 0.12s cubic-bezier(0.2, 0.8, 0.2, 1)",
      }}
      className={`relative group ${className} ${
        isEditorActive
          ? "hover:outline hover:outline-2 hover:outline-dashed hover:outline-sky-400/80 hover:outline-offset-2 rounded-xl cursor-grab active:cursor-grabbing transition-all"
          : ""
      } ${
        isSelected
          ? "outline outline-2 outline-sky-400 outline-offset-2 ring-4 ring-sky-500/20 rounded-xl z-30"
          : ""
      }`}
      onClick={(e) => {
        if (isEditorActive) {
          e.stopPropagation();
          onSelect?.(id);
        }
      }}
      onPointerDown={handlePointerDown}
    >
      {/* 4 Corner selection dots when selected */}
      {isEditorActive && isSelected && (
        <>
          <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-sky-500 rounded-sm z-40 pointer-events-none" />
          <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-sky-500 rounded-sm z-40 pointer-events-none" />
          <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-sky-500 rounded-sm z-40 pointer-events-none" />
          <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-sky-500 rounded-sm z-40 pointer-events-none" />
        </>
      )}

      {/* Floating Active Element Toolbar (Appears above the selected element) */}
      {isEditorActive && isSelected && (
        <div
          className="absolute -top-11 left-0 z-50 bg-[#071630] border-2 border-sky-400 text-white rounded-xl px-2.5 py-1 flex items-center gap-2 shadow-2xl backdrop-blur-md select-none animate-in fade-in zoom-in-95 duration-100"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drag Handle Bar */}
          <div
            onPointerDown={handlePointerDown}
            className="flex items-center gap-1 text-[10px] font-bold text-sky-300 cursor-grab active:cursor-grabbing hover:text-white pr-1.5 border-r border-sky-800"
            title="Drag to reposition block"
          >
            <GripVertical className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="truncate max-w-[120px]">{label || id}</span>
          </div>

          {/* Group Badge */}
          {groupId && (
            <span
              className={`text-[8px] font-mono px-1.5 py-0.5 rounded uppercase font-bold ${
                isGroupMode
                  ? "bg-amber-950 text-amber-300 border border-amber-600/60 shadow-sm"
                  : "bg-sky-950 text-sky-400 border border-sky-800/60"
              }`}
              title={isGroupMode ? "Group Move Mode: Dragging moves all items in this group" : `Group: ${groupId}`}
            >
              {isGroupMode ? `👥 ${groupLabel || groupId}` : (groupLabel || groupId)}
            </span>
          )}

          {/* Coordinates */}
          <span className="text-[9px] font-mono font-bold text-cyan-300 bg-sky-950 px-1.5 py-0.5 rounded border border-sky-800/40">
            X:{currentOffset.x > 0 ? `+${currentOffset.x}` : currentOffset.x} Y:{currentOffset.y > 0 ? `+${currentOffset.y}` : currentOffset.y}
          </span>

          {/* Directional Nudge Arrows */}
          <div className="flex items-center gap-0.5 border-l border-sky-800 pl-1.5">
            <button
              type="button"
              onClick={() => nudge(0, -5)}
              className="p-1 hover:bg-sky-900 rounded text-sky-200 cursor-pointer"
              title="Nudge Up 5px (Shift for 15px)"
            >
              <ArrowUp className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => nudge(0, 5)}
              className="p-1 hover:bg-sky-900 rounded text-sky-200 cursor-pointer"
              title="Nudge Down 5px"
            >
              <ArrowDown className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => nudge(-5, 0)}
              className="p-1 hover:bg-sky-900 rounded text-sky-200 cursor-pointer"
              title="Nudge Left 5px"
            >
              <ArrowLeft className="w-3 h-3" />
            </button>
            <button
              type="button"
              onClick={() => nudge(5, 0)}
              className="p-1 hover:bg-sky-900 rounded text-sky-200 cursor-pointer"
              title="Nudge Right 5px"
            >
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Reset Position Button */}
          {(currentOffset.x !== 0 || currentOffset.y !== 0) && (
            <button
              type="button"
              onClick={reset}
              className="p-1 hover:bg-rose-950 rounded text-rose-400 hover:text-rose-200 border-l border-sky-800 pl-1.5 cursor-pointer"
              title="Reset position to default (0, 0)"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      {/* Quick hover indicator when not selected */}
      {isEditorActive && !isSelected && (
        <div className="absolute -top-3 left-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity bg-[#071630] border border-sky-400 text-sky-200 rounded px-1.5 py-0.2 text-[8px] font-bold flex items-center gap-1 shadow-md pointer-events-none select-none">
          <Move className="w-2.5 h-2.5 text-sky-400 shrink-0" />
          <span>{label || id}</span>
        </div>
      )}

      {children}
    </div>
  );
}

function DynamicTokenChip({
  token,
  label,
  value,
  highlight,
}: {
  token: string;
  label: string;
  value: string;
  highlight: boolean;
}) {
  if (!highlight) {
    return <span>{value}</span>;
  }
  return (
    <span
      className="inline-flex items-center gap-1.5 bg-gradient-to-r from-cyan-950/95 via-sky-950/95 to-slate-900 border-2 border-cyan-400 text-cyan-200 px-2 py-0.5 rounded-lg shadow-md shadow-cyan-500/20 text-xs font-bold ring-1 ring-cyan-400/40 select-none group/token relative cursor-help transition-all hover:scale-[1.02]"
      title={`Dynamic CRM Token: ${token} (Auto-filled per client & package data during proposal generation)`}
    >
      <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse shrink-0" />
      <span className="text-[9px] font-mono uppercase text-cyan-300 font-extrabold tracking-wider">
        CRM:{label}
      </span>
      <span className="underline decoration-cyan-400 decoration-dotted underline-offset-2 text-white font-semibold">
        {value}
      </span>
    </span>
  );
}

function Plan3DIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className}>
      <defs>
        <linearGradient id="planBoard" x1="10" y1="10" x2="60" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#dbeafe" />
        </linearGradient>
        <linearGradient id="planClip" x1="25" y1="5" x2="45" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38bdf8" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="pieBlue" x1="45" y1="45" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00d2ff" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="pieDark" x1="45" y1="45" x2="70" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0369a1" />
          <stop offset="1" stopColor="#0c4a6e" />
        </linearGradient>
      </defs>
      <rect x="14" y="16" width="46" height="56" rx="8" fill="url(#planBoard)" stroke="#93c5fd" strokeWidth="1.5" />
      <rect x="25" y="10" width="24" height="12" rx="4" fill="url(#planClip)" />
      <circle cx="37" cy="14" r="2" fill="#ffffff" />
      <rect x="22" y="28" width="6" height="6" rx="2" fill="#38bdf8" />
      <rect x="32" y="30" width="20" height="3" rx="1.5" fill="#94a3b8" />
      <rect x="22" y="38" width="6" height="6" rx="2" fill="#38bdf8" />
      <rect x="32" y="40" width="16" height="3" rx="1.5" fill="#94a3b8" />
      <rect x="22" y="48" width="6" height="6" rx="2" fill="#38bdf8" />
      <rect x="32" y="50" width="12" height="3" rx="1.5" fill="#94a3b8" />
      <g transform="translate(42, 42)">
        <circle cx="16" cy="16" r="14" fill="url(#pieDark)" />
        <path d="M16 16 L16 2 A14 14 0 0 1 30 16 Z" fill="#38bdf8" />
        <path d="M16 16 L30 16 A14 14 0 0 1 23 28 Z" fill="url(#pieBlue)" />
      </g>
    </svg>
  );
}

function Design3DIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className}>
      <defs>
        <linearGradient id="winGrad" x1="10" y1="15" x2="65" y2="65" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e0f2fe" />
        </linearGradient>
        <linearGradient id="cursorGrad" x1="45" y1="40" x2="70" y2="65" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00d2ff" />
          <stop offset="1" stopColor="#0070f3" />
        </linearGradient>
      </defs>
      <rect x="12" y="16" width="54" height="46" rx="8" fill="url(#winGrad)" stroke="#93c5fd" strokeWidth="1.5" />
      <rect x="12" y="16" width="54" height="12" rx="8" fill="#0284c7" />
      <circle cx="18" cy="22" r="2" fill="#ffffff" />
      <circle cx="24" cy="22" r="2" fill="#ffffff" opacity="0.8" />
      <circle cx="30" cy="22" r="2" fill="#ffffff" opacity="0.8" />
      <rect x="18" y="34" width="22" height="18" rx="4" fill="#38bdf8" opacity="0.85" />
      <circle cx="24" cy="40" r="2" fill="#ffffff" />
      <path d="M18 48 L26 42 L34 48 Z" fill="#bae6fd" />
      <rect x="44" y="36" width="16" height="3" rx="1.5" fill="#94a3b8" />
      <rect x="44" y="42" width="12" height="3" rx="1.5" fill="#94a3b8" />
      <rect x="44" y="48" width="14" height="3" rx="1.5" fill="#94a3b8" />
      <path
        d="M48 42 L62 56 L55 58 L59 66 L55 68 L51 60 L45 64 Z"
        fill="url(#cursorGrad)"
        stroke="#ffffff"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function Develop3DIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className}>
      <defs>
        <linearGradient id="laptopScreen" x1="18" y1="16" x2="60" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#071630" />
          <stop offset="1" stopColor="#0f2b5c" />
        </linearGradient>
        <linearGradient id="laptopBody" x1="10" y1="52" x2="70" y2="65" gradientUnits="userSpaceOnUse">
          <stop stopColor="#cbd5e1" />
          <stop offset="1" stopColor="#64748b" />
        </linearGradient>
      </defs>
      <rect x="18" y="16" width="44" height="34" rx="4" fill="#334155" />
      <rect x="20" y="18" width="40" height="28" rx="2" fill="url(#laptopScreen)" />
      <path d="M30 26 L25 32 L30 38" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M42 26 L47 32 L42 38" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="38" y1="26" x2="34" y2="38" stroke="#00d2ff" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 52 L68 52 L62 60 L18 60 Z" fill="url(#laptopBody)" />
      <rect x="34" y="53" width="12" height="2" rx="1" fill="#475569" />
    </svg>
  );
}

function Launch3DIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className}>
      <defs>
        <linearGradient id="launchBoard" x1="12" y1="14" x2="60" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#e0f2fe" />
        </linearGradient>
      </defs>
      <rect x="16" y="16" width="44" height="52" rx="8" fill="url(#launchBoard)" stroke="#93c5fd" strokeWidth="1.5" />
      <rect x="28" y="12" width="20" height="10" rx="3" fill="#0284c7" />
      <rect x="24" y="28" width="24" height="3" rx="1.5" fill="#94a3b8" />
      <rect x="24" y="34" width="20" height="3" rx="1.5" fill="#94a3b8" />
      <circle cx="48" cy="52" r="16" fill="#0284c7" />
      <circle cx="48" cy="52" r="13" fill="#38bdf8" />
      <path d="M43 52 L47 56 L54 48" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M59 63 L67 71" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Test3DIcon({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className}>
      <defs>
        <linearGradient id="rocketBody" x1="30" y1="12" x2="60" y2="50" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" />
          <stop offset="1" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="rocketFins" x1="20" y1="40" x2="55" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00d2ff" />
          <stop offset="1" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="flameGrad" x1="35" y1="52" x2="45" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f59e0b" />
          <stop offset="1" stopColor="#ef4444" />
        </linearGradient>
      </defs>
      <circle cx="28" cy="66" r="8" fill="#e2e8f0" opacity="0.9" />
      <circle cx="40" cy="68" r="9" fill="#f8fafc" />
      <circle cx="52" cy="66" r="8" fill="#e2e8f0" opacity="0.9" />
      <path d="M36 54 Q40 68 40 70 Q40 68 44 54 Z" fill="url(#flameGrad)" />
      <path d="M26 44 L34 38 L34 50 L24 54 Z" fill="url(#rocketFins)" />
      <path d="M54 44 L46 38 L46 50 L56 54 Z" fill="url(#rocketFins)" />
      <path d="M40 12 C32 24 32 44 34 52 L46 52 C48 44 48 24 40 12 Z" fill="url(#rocketBody)" />
      <circle cx="40" cy="28" r="5" fill="#0284c7" />
      <circle cx="40" cy="28" r="3.5" fill="#38bdf8" />
      <path d="M40 12 C38 16 37 18 36 21 L44 21 C43 18 42 16 40 12 Z" fill="#0284c7" />
    </svg>
  );
}

function NextMediaLogo() {
  return (
    <div className="flex flex-col gap-0.5 select-none">
      <div className="flex items-center gap-1.5">
        <span className="text-3xl font-light text-white tracking-tighter">n</span>
        {/* E with 3 horizontal bars */}
        <div className="flex flex-col justify-between h-5 w-4 py-0.5">
          <div className="h-0.5 bg-white rounded-full w-full" />
          <div className="h-0.5 bg-white rounded-full w-3" />
          <div className="h-0.5 bg-white rounded-full w-full" />
        </div>
        {/* X stylized loop */}
        <div className="relative inline-flex items-center justify-center w-7 h-6">
          <svg viewBox="0 0 28 22" fill="none" className="w-7 h-5">
            <path
              d="M5 17 L14 5 L23 17 M23 5 L14 17 L5 5"
              stroke="url(#nextLoopGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <defs>
              <linearGradient id="nextLoopGrad" x1="0" y1="0" x2="28" y2="22" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00d2ff" />
                <stop offset="1" stopColor="#0066ff" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <span className="text-3xl font-bold text-white tracking-tight">T</span>
      </div>
      <span className="text-[8px] font-bold tracking-[0.22em] text-slate-300 uppercase">
        BRANDING | MARKETING
      </span>
    </div>
  );
}

function ArrowRightCircleButton({ className = "w-9 h-9" }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-full bg-[#0070f3] flex items-center justify-center text-white shadow-md shadow-blue-500/30 shrink-0`}
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </div>
  );
}

const DEFAULT_SAMPLE_DATA: DynamicTokensData = {
  clientName: "Quis a quia atque te",
  companyName: "Suthan and Devi Associates",
  packageName: "Business Growth Package",
  packagePrice: 2499,
  packageBillingType: "ONE_TIME",
  packageFeatures: [
    "Up to 10 Custom Web Pages",
    "Interactive UI/UX Mobile Experience",
    "Dynamic Blog & News Module",
    "Lead Capture Funnel & WhatsApp Bot",
    "High-Speed Edge CDN & SSL Security",
    "30 Days Post-Launch Technical Warranty",
  ],
  selectedAddons: [
    { id: "addon-1", name: "Arabic & English Dual Language", price: 800, quantity: 1 },
    { id: "addon-2", name: "WhatsApp Direct Chat & Lead Bot", price: 350, quantity: 1 },
  ],
  subTotal: 3649,
  vatAmount: 182.45,
  grandTotal: 3831.45,
  proposalNumber: "PROP-2026-0003",
  proposalDate: "17 Oct 2026",
  expectedDeliveryDate: "15 - 20 Working Days",
  serviceCategory: "Website Development",
  salesStaffName: "Next Media Team",
};

const defaultElementGroups: Record<string, string> = {
  "cover-logo": "brand",
  "cover-title": "hero",
  "cover-meta": "meta",
  "cover-footer": "footer",
  "about-image": "media",
  "about-text": "about",
  "about-services-box": "services",
  "about-footer-bar": "footer",
  "overview-content": "overview",
  "overview-process-box": "process",
  "scope-header-callouts": "summary",
  "scope-table": "table",
  "scope-footer-note": "footnote",
  "delivery-header": "header",
  "delivery-stages": "stages",
  "delivery-timeline": "footer",
};

export function TemplateLiveSlidePreview({
  section,
  slideNumber = 1,
  totalSlides = 10,
  sampleData = DEFAULT_SAMPLE_DATA,
  categoryName = "Digital Services",
  hideControls = false,
  onUpdateSection,
  isEditable = false,
}: TemplateLiveSlidePreviewProps) {
  const [useSampleData, setUseSampleData] = React.useState<boolean>(true);
  const [isCanvasEditMode, setIsCanvasEditMode] = React.useState<boolean>(true);
  const [isGroupMode, setIsGroupMode] = React.useState<boolean>(false);
  const [highlightTokens, setHighlightTokens] = React.useState<boolean>(true);
  const [selectedElementId, setSelectedElementId] = React.useState<string | null>(null);
  const [canvasZoom, setCanvasZoom] = React.useState<number>(100);
  const [isImportModalOpen, setIsImportModalOpen] = React.useState<boolean>(false);
  const [importImageUrl, setImportImageUrl] = React.useState<string>("");

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const replaceStockImageInputRef = React.useRef<HTMLInputElement>(null);

  if (!section) {
    return (
      <div className="w-full aspect-[16/9] min-h-[420px] rounded-2xl bg-[#030812] border border-[#142848] flex items-center justify-center text-slate-500 text-xs">
        Select a section to preview its live slide
      </div>
    );
  }

  const offsets = section.elementOffsets || {};

  const handleOffsetChange = (elementId: string, newOffset: { x: number; y: number }, groupId?: string) => {
    if (!onUpdateSection || !section) return;
    const currentOffsets = { ...(section.elementOffsets || {}) };

    if (isGroupMode && groupId) {
      const prevOffset = currentOffsets[elementId] || { x: 0, y: 0 };
      const dx = newOffset.x - prevOffset.x;
      const dy = newOffset.y - prevOffset.y;

      const elementGroups = section.elementGroups || defaultElementGroups;
      Object.keys(elementGroups).forEach((elId) => {
        if (elementGroups[elId] === groupId) {
          const cur = currentOffsets[elId] || { x: 0, y: 0 };
          currentOffsets[elId] = { x: cur.x + dx, y: cur.y + dy };
        }
      });
    } else {
      currentOffsets[elementId] = newOffset;
    }

    onUpdateSection({ elementOffsets: currentOffsets });
  };

  const handleGroupNudge = (groupId: string, dx: number, dy: number) => {
    if (!onUpdateSection || !section) return;
    const currentOffsets = { ...(section.elementOffsets || {}) };

    const elementGroups = section.elementGroups || defaultElementGroups;
    Object.keys(elementGroups).forEach((elId) => {
      if (elementGroups[elId] === groupId) {
        const cur = currentOffsets[elId] || { x: 0, y: 0 };
        currentOffsets[elId] = { x: cur.x + dx, y: cur.y + dy };
      }
    });

    onUpdateSection({ elementOffsets: currentOffsets });
  };

  const handleResetAllOffsets = () => {
    if (!onUpdateSection || !section) return;
    onUpdateSection({
      elementOffsets: {},
      customCanvasElements: [],
    });
    setSelectedElementId(null);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onUpdateSection || !section) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        handleAddCustomImage(dataUrl, 260);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleReplaceStockImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onUpdateSection || !section) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        onUpdateSection({ aboutImageUrl: dataUrl });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleAddCustomImage = (imageUrl: string, width = 240) => {
    if (!onUpdateSection || !section || !imageUrl) return;
    const newCustomElements = [
      ...(section.customCanvasElements || []),
      {
        id: `custom-img-${Date.now()}`,
        type: "image" as const,
        imageUrl,
        x: 30,
        y: 60,
        width,
        height: Math.round(width * 0.7),
        zIndex: (section.customCanvasElements?.length || 0) + 10,
        groupId: "custom",
      },
    ];
    onUpdateSection({ customCanvasElements: newCustomElements });
    setIsImportModalOpen(false);
    setImportImageUrl("");
  };

  const handleResizeCustomElement = (elementId: string, dWidth: number) => {
    if (!onUpdateSection || !section) return;
    const updated = (section.customCanvasElements || []).map((el) => {
      if (el.id === elementId) {
        const nextWidth = Math.max(80, Math.min(600, (el.width || 220) + dWidth));
        return { ...el, width: nextWidth };
      }
      return el;
    });
    onUpdateSection({ customCanvasElements: updated });
  };

  const handleDeleteCustomElement = (elementId: string) => {
    if (!onUpdateSection || !section) return;
    const filtered = (section.customCanvasElements || []).filter((el) => el.id !== elementId);
    onUpdateSection({ customCanvasElements: filtered });
  };

  const renderText = (rawText?: string) => {
    if (!rawText) return "";
    return useSampleData ? interpolateTokens(rawText, sampleData) : rawText;
  };

  const isWebSection = section.type.startsWith("web_");

  // ───────────────────────────────────────────────────────────────────────────
  // 5-PAGE WEB CATEGORY PRESENTATION (EXACT REFERENCE RECREATION)
  // ───────────────────────────────────────────────────────────────────────────
  if (isWebSection) {
    const webContent = (
      <div
        style={{
          transform: canvasZoom !== 100 && !hideControls ? `scale(${canvasZoom / 100})` : undefined,
          transformOrigin: "top center",
          transition: "transform 0.15s ease",
        }}
        onClick={() => setSelectedElementId(null)}
        className={`relative w-full ${
          hideControls
            ? "h-full"
            : "max-w-[640px] aspect-[1/1.414] min-h-[840px] mx-auto rounded-2xl"
        } overflow-hidden shadow-2xl flex flex-col justify-between select-none transition-all ${
          section.type === "web_cover"
            ? "bg-[#071630] text-white p-8 sm:p-12"
            : section.type === "web_project_overview"
            ? "bg-white text-slate-900"
            : "bg-white text-slate-900 p-8 sm:p-12"
        }`}
      >
        {/* Hidden File Input for Replacing Existing Stock Photos */}
        <input
          type="file"
          ref={replaceStockImageInputRef}
          accept="image/*"
          className="hidden"
          onChange={handleReplaceStockImage}
        />

        {/* RENDER ANY USER-IMPORTED CUSTOM ELEMENTS (IMAGES / GRAPHICS) */}
        {(section.customCanvasElements || []).map((el) => (
          <DraggableCanvasItem
            key={el.id}
            id={el.id}
            label={el.type === "image" ? "Imported Image" : "Custom Element"}
            groupId="custom"
            groupLabel="Custom Item"
            isEditorActive={isCanvasEditMode}
            isGroupMode={isGroupMode}
            selectedId={selectedElementId}
            onSelect={setSelectedElementId}
            offset={{ x: el.x || 0, y: el.y || 0 }}
            onOffsetChange={(id, newOffset) => {
              const updated = (section.customCanvasElements || []).map((item) =>
                item.id === id ? { ...item, x: newOffset.x, y: newOffset.y } : item
              );
              onUpdateSection?.({ customCanvasElements: updated });
            }}
            onGroupNudge={handleGroupNudge}
            className="absolute z-30"
          >
            {el.type === "image" && el.imageUrl && (
              <div className="relative group/customImg">
                <img
                  src={el.imageUrl}
                  alt="Imported visual element"
                  style={{ width: el.width || 240, height: "auto" }}
                  className="rounded-xl shadow-2xl border-2 border-sky-400/80 object-cover"
                />
                {isCanvasEditMode && (
                  <div className="absolute -top-3 -right-3 flex items-center gap-1 bg-[#071630] border border-sky-400 rounded-lg p-1 opacity-0 group-hover/customImg:opacity-100 transition-opacity shadow-xl z-50">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleResizeCustomElement(el.id, -20);
                      }}
                      className="text-slate-300 hover:text-white px-1.5 py-0.5 rounded text-[10px] font-mono hover:bg-sky-900"
                      title="Shrink image width"
                    >
                      -
                    </button>
                    <span className="text-[9px] font-mono text-cyan-300 px-1">{el.width}px</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleResizeCustomElement(el.id, 20);
                      }}
                      className="text-slate-300 hover:text-white px-1.5 py-0.5 rounded text-[10px] font-mono hover:bg-sky-900"
                      title="Enlarge image width"
                    >
                      +
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCustomElement(el.id);
                      }}
                      className="text-rose-400 hover:text-rose-200 p-1 rounded hover:bg-rose-950 border-l border-slate-700 ml-1"
                      title="Delete this imported image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </DraggableCanvasItem>
        ))}

        {/* ─── PAGE 1: WEB DEVELOPING PROPOSAL COVER ─── */}
        {section.type === "web_cover" && (
          <div className="flex flex-col justify-between h-full relative">
            {/* Top Branding (Draggable & Inline-Editable) */}
            <DraggableCanvasItem
              id="cover-logo"
              label="Next Media Logo"
              groupId="brand"
              groupLabel="Branding"
              isEditorActive={isCanvasEditMode}
              isGroupMode={isGroupMode}
              selectedId={selectedElementId}
              onSelect={setSelectedElementId}
              offset={offsets["cover-logo"]}
              onOffsetChange={handleOffsetChange}
              onGroupNudge={handleGroupNudge}
            >
              <NextMediaLogo />
              <div
                contentEditable={isCanvasEditMode}
                suppressContentEditableWarning={true}
                onBlur={(e) => onUpdateSection?.({ overline: e.currentTarget.innerText })}
                className="mt-8 text-sm font-medium text-white/90 tracking-wide outline-none hover:ring-1 hover:ring-sky-400/50 rounded px-1 transition-all"
                title="Click to edit overline text"
              >
                {section.overline || "A Division of BeFirst Media Productions"}
              </div>
            </DraggableCanvasItem>

            {/* Main Big Headline (Draggable & Inline-Editable) */}
            <DraggableCanvasItem
              id="cover-title"
              label="Cover Title"
              groupId="hero"
              groupLabel="Cover Title"
              isEditorActive={isCanvasEditMode}
              isGroupMode={isGroupMode}
              selectedId={selectedElementId}
              onSelect={setSelectedElementId}
              offset={offsets["cover-title"]}
              onOffsetChange={handleOffsetChange}
              onGroupNudge={handleGroupNudge}
              className="my-auto py-6"
            >
              <h1
                contentEditable={isCanvasEditMode}
                suppressContentEditableWarning={true}
                onBlur={(e) => onUpdateSection?.({ title: e.currentTarget.innerText })}
                className="text-5xl sm:text-6xl md:text-7xl font-light tracking-tight text-white leading-[1.02] outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1 transition-all"
                title="Click to edit headline"
              >
                Web<br />Developing<br />Proposal
              </h1>
              <div className="pt-2 text-white/80 font-mono tracking-widest text-lg">
                -------
              </div>
            </DraggableCanvasItem>

            {/* Bottom Meta & Footer (Draggable with Dynamic Tokens) */}
            <div className="space-y-4 pt-2">
              <DraggableCanvasItem
                id="cover-meta"
                label="Client Details Box"
                groupId="meta"
                groupLabel="Client Meta"
                isEditorActive={isCanvasEditMode}
                isGroupMode={isGroupMode}
                selectedId={selectedElementId}
                onSelect={setSelectedElementId}
                offset={offsets["cover-meta"]}
                onOffsetChange={handleOffsetChange}
                onGroupNudge={handleGroupNudge}
              >
                <div className="space-y-1.5 text-xs text-white">
                  <div className="font-bold text-sm text-white mb-2">Prepared for:</div>
                  <div className="flex gap-2 items-center">
                    <span className="w-32 text-slate-300 font-medium">Company:</span>
                    <DynamicTokenChip
                      token="{{companyName}}"
                      label="Company"
                      value={renderText("{{companyName}}")}
                      highlight={highlightTokens}
                    />
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className="w-32 text-slate-300 font-medium">Selected Package:</span>
                    <DynamicTokenChip
                      token="{{packageName}}"
                      label="Package"
                      value={renderText("{{packageName}}")}
                      highlight={highlightTokens}
                    />
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className="w-32 text-slate-300 font-medium">Investment:</span>
                    <DynamicTokenChip
                      token="{{packagePrice}}"
                      label="Price"
                      value={`AED ${renderText("{{packagePrice}}")}`}
                      highlight={highlightTokens}
                    />
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className="w-32 text-slate-300 font-medium">Proposal Date:</span>
                    <DynamicTokenChip
                      token="{{proposalDate}}"
                      label="Date"
                      value={renderText("{{proposalDate}}")}
                      highlight={highlightTokens}
                    />
                  </div>
                  <div className="flex gap-2 items-center">
                    <span className="w-32 text-slate-300 font-medium">Proposal No:</span>
                    <DynamicTokenChip
                      token="{{proposalNumber}}"
                      label="No"
                      value={renderText("{{proposalNumber}}")}
                      highlight={highlightTokens}
                    />
                  </div>
                </div>
              </DraggableCanvasItem>

              <DraggableCanvasItem
                id="cover-footer"
                label="Cover Footer"
                groupId="footer"
                groupLabel="Footer"
                isEditorActive={isCanvasEditMode}
                isGroupMode={isGroupMode}
                selectedId={selectedElementId}
                onSelect={setSelectedElementId}
                offset={offsets["cover-footer"]}
                onOffsetChange={handleOffsetChange}
                onGroupNudge={handleGroupNudge}
                className="flex items-center justify-end gap-3 pt-4"
              >
                <span
                  contentEditable={isCanvasEditMode}
                  suppressContentEditableWarning={true}
                  className="text-xs text-white tracking-wide font-normal outline-none hover:ring-1 hover:ring-sky-400/50 rounded px-1"
                >
                  www.nextmedia.ae
                </span>
                <ArrowRightCircleButton />
              </DraggableCanvasItem>
            </div>
          </div>
        )}

        {/* ─── PAGE 2: ABOUT NEXT MEDIA & OUR SERVICES ─── */}
        {section.type === "web_about_services" && (
          <div className="flex flex-col justify-between h-full relative">
            <div>
              {/* Top Right Desk Image (Draggable & Replaceable) */}
              <DraggableCanvasItem
                id="about-image"
                label="Workspace Photo"
                groupId="media"
                groupLabel="Workspace Media"
                isEditorActive={isCanvasEditMode}
                isGroupMode={isGroupMode}
                selectedId={selectedElementId}
                onSelect={setSelectedElementId}
                offset={offsets["about-image"]}
                onOffsetChange={handleOffsetChange}
                onGroupNudge={handleGroupNudge}
                className="w-[46%] float-right ml-5 mb-4"
              >
                <div className="relative group/aboutImg">
                  <img
                    src={section.aboutImageUrl || "/proposal-about-desk.jpg"}
                    alt="Next Media Workspace"
                    className="w-full h-44 sm:h-52 object-cover rounded-2xl shadow-md border border-slate-200"
                  />
                  {isCanvasEditMode && (
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/aboutImg:opacity-100 transition-opacity rounded-2xl flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          replaceStockImageInputRef.current?.click();
                        }}
                        className="px-2.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-[11px] font-bold shadow-lg flex items-center gap-1.5 cursor-pointer"
                        title="Upload a new workspace photo to replace this image"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>Replace Photo</span>
                      </button>
                    </div>
                  )}
                </div>
              </DraggableCanvasItem>

              {/* Left Column: About Next Media (Draggable & Inline-Editable) */}
              <DraggableCanvasItem
                id="about-text"
                label="About Next Media Copy"
                groupId="about"
                groupLabel="About Next Media"
                isEditorActive={isCanvasEditMode}
                isGroupMode={isGroupMode}
                selectedId={selectedElementId}
                onSelect={setSelectedElementId}
                offset={offsets["about-text"]}
                onOffsetChange={handleOffsetChange}
                onGroupNudge={handleGroupNudge}
              >
                <h2
                  contentEditable={isCanvasEditMode}
                  suppressContentEditableWarning={true}
                  onBlur={(e) => onUpdateSection?.({ title: e.currentTarget.innerText })}
                  className="text-4xl sm:text-5xl font-black text-slate-900 leading-[1.05] tracking-tight outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1 transition-all"
                  title="Click to edit section title"
                >
                  About<br />Next<br />Media
                </h2>

                <div className="mt-4 space-y-3 text-xs text-slate-800 leading-relaxed font-normal">
                  <p
                    contentEditable={isCanvasEditMode}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => onUpdateSection?.({ aboutText1: e.currentTarget.innerText })}
                    className="outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1 transition-all"
                    title="Click to edit paragraph 1"
                  >
                    <strong className="font-bold text-slate-950">Next Media</strong> is a Dubai–based creative and digital solutions company and a division of <strong className="font-bold text-slate-950">BeFirst Media Productions</strong>.
                  </p>
                  <p
                    contentEditable={isCanvasEditMode}
                    suppressContentEditableWarning={true}
                    onBlur={(e) => onUpdateSection?.({ aboutText2: e.currentTarget.innerText })}
                    className="outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1 transition-all"
                    title="Click to edit paragraph 2"
                  >
                    We provide businesses with integrated digital solutions covering <strong className="font-bold text-slate-950">website development</strong>, <strong className="font-bold text-slate-950">digital marketing</strong>, <strong className="font-bold text-slate-950">branding</strong>, <strong className="font-bold text-slate-950">media production</strong> and <strong className="font-bold text-slate-950">creative services</strong>.
                  </p>
                  <p
                    contentEditable={isCanvasEditMode}
                    suppressContentEditableWarning={true}
                    className="outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1 transition-all"
                    title="Click to edit closing paragraph"
                  >
                    Our approach combines strategy, creativity and technology to create digital solutions aligned with each client&apos;s business objectives.
                  </p>
                </div>
              </DraggableCanvasItem>
            </div>

            {/* Our Services Section (Draggable & List Editable) */}
            <div className="mt-4 clear-both sm:clear-none">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="hidden sm:block" />
                <DraggableCanvasItem
                  id="about-services-box"
                  label="Our Services List"
                  groupId="services"
                  groupLabel="Services Group"
                  isEditorActive={isCanvasEditMode}
                  isGroupMode={isGroupMode}
                  selectedId={selectedElementId}
                  onSelect={setSelectedElementId}
                  offset={offsets["about-services-box"]}
                  onOffsetChange={handleOffsetChange}
                  onGroupNudge={handleGroupNudge}
                >
                  <h3
                    contentEditable={isCanvasEditMode}
                    suppressContentEditableWarning={true}
                    className="text-3xl sm:text-4xl font-black text-slate-900 leading-[1.05] tracking-tight mb-3 outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1"
                    title="Click to edit Services title"
                  >
                    Our<br />Services
                  </h3>
                  <div className="border-l-2 border-slate-950 pl-4 py-0.5 space-y-1.5 text-xs font-medium text-slate-900">
                    {((section.servicesList && section.servicesList.length > 0)
                      ? section.servicesList
                      : [
                          "Website Design & Development",
                          "Digital Marketing",
                          "Social Media Management",
                          "Video Production",
                          "Photography & Videography",
                          "SEO",
                          "Branding & Creative Design",
                          "Business Digital Solutions",
                        ]
                    ).map((item, idx) => {
                      const currentServices = section.servicesList || [
                        "Website Design & Development",
                        "Digital Marketing",
                        "Social Media Management",
                        "Video Production",
                        "Photography & Videography",
                        "SEO",
                        "Branding & Creative Design",
                        "Business Digital Solutions",
                      ];
                      return (
                        <div key={idx} className="flex items-center justify-between group/serviceItem gap-2">
                          <div className="flex items-start gap-2 flex-1 min-w-0">
                            <span className="text-slate-900 font-bold leading-none mt-0.5">•</span>
                            <span
                              contentEditable={isCanvasEditMode}
                              suppressContentEditableWarning={true}
                              onBlur={(e) => {
                                const updated = [...currentServices];
                                updated[idx] = e.currentTarget.innerText;
                                onUpdateSection?.({ servicesList: updated });
                              }}
                              className="outline-none hover:ring-1 hover:ring-sky-400/50 rounded px-1 flex-1"
                              title="Click to edit service"
                            >
                              {item}
                            </span>
                          </div>
                          {isCanvasEditMode && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                const updated = currentServices.filter((_, i) => i !== idx);
                                onUpdateSection?.({ servicesList: updated });
                              }}
                              className="opacity-0 group-hover/serviceItem:opacity-100 text-rose-500 hover:text-rose-700 p-0.5 rounded cursor-pointer"
                              title="Remove service item"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}

                    {isCanvasEditMode && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          const currentServices = section.servicesList || [
                            "Website Design & Development",
                            "Digital Marketing",
                            "Social Media Management",
                            "Video Production",
                            "Photography & Videography",
                            "SEO",
                            "Branding & Creative Design",
                            "Business Digital Solutions",
                          ];
                          onUpdateSection?.({ servicesList: [...currentServices, "New Custom Digital Service"] });
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 hover:text-sky-800 pt-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Service</span>
                      </button>
                    )}
                  </div>
                </DraggableCanvasItem>
              </div>
            </div>

            {/* Bottom Dark Navy Pill Banner (Draggable) */}
            <DraggableCanvasItem
              id="about-footer-bar"
              label="Footer Pill Bar"
              groupId="footer"
              groupLabel="Footer"
              isEditorActive={isCanvasEditMode}
              isGroupMode={isGroupMode}
              selectedId={selectedElementId}
              onSelect={setSelectedElementId}
              offset={offsets["about-footer-bar"]}
              onOffsetChange={handleOffsetChange}
              onGroupNudge={handleGroupNudge}
              className="relative mt-auto pt-6"
            >
              <div className="h-14 bg-[#071630] rounded-2xl flex items-center justify-between px-6 pr-4 shadow-lg text-white">
                <span
                  contentEditable={isCanvasEditMode}
                  suppressContentEditableWarning={true}
                  className="text-xs font-normal tracking-wide outline-none hover:ring-1 hover:ring-sky-400/50 rounded px-1"
                >
                  www.nextmedia.ae
                </span>
                <ArrowRightCircleButton />
              </div>
            </DraggableCanvasItem>
          </div>
        )}

        {/* ─── PAGE 3: PROJECT OVERVIEW & 5-STEP PROCESS ─── */}
        {section.type === "web_project_overview" && (
          <div className="flex flex-col justify-between h-full relative">
            {/* Top White Section (Draggable & Objectives Editable) */}
            <div className="p-8 sm:p-12 pb-4">
              <DraggableCanvasItem
                id="overview-content"
                label="Overview & Objectives"
                groupId="overview"
                groupLabel="Overview"
                isEditorActive={isCanvasEditMode}
                isGroupMode={isGroupMode}
                selectedId={selectedElementId}
                onSelect={setSelectedElementId}
                offset={offsets["overview-content"]}
                onOffsetChange={handleOffsetChange}
                onGroupNudge={handleGroupNudge}
              >
                <h2
                  contentEditable={isCanvasEditMode}
                  suppressContentEditableWarning={true}
                  onBlur={(e) => onUpdateSection?.({ title: e.currentTarget.innerText })}
                  className="text-4xl sm:text-5xl font-black text-slate-900 leading-[1.05] tracking-tight outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1"
                  title="Click to edit title"
                >
                  Project<br />Over View
                </h2>
                <p
                  contentEditable={isCanvasEditMode}
                  suppressContentEditableWarning={true}
                  className="text-xs text-slate-800 mt-4 font-normal outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1"
                >
                  Based on the selected package, Next Media will design and develop a professional website for:
                </p>
                <div className="mt-1">
                  <DynamicTokenChip
                    token="{{companyName}}"
                    label="Client"
                    value={renderText("{{companyName}}")}
                    highlight={highlightTokens}
                  />
                </div>
                <hr className="my-3 border-slate-900" />
                <h4 className="text-xs font-bold text-slate-900 mb-2">
                  The website will be developed to:
                </h4>
                <div className="space-y-1.5 text-xs text-slate-800">
                  {((section.objectives && section.objectives.length > 0)
                    ? section.objectives
                    : [
                        "Establish a professional online presence",
                        "Present the company's services/products",
                        "Improve customer experience",
                        "Generate enquiries and leads",
                        "Provide mobile-friendly access",
                        "Build trust and credibility",
                        "Support the client's digital growth",
                      ]
                  ).map((obj, i) => {
                    const currentObjectives = section.objectives || [
                      "Establish a professional online presence",
                      "Present the company's services/products",
                      "Improve customer experience",
                      "Generate enquiries and leads",
                      "Provide mobile-friendly access",
                      "Build trust and credibility",
                      "Support the client's digital growth",
                    ];
                    return (
                      <div key={i} className="flex items-center justify-between group/objItem gap-2">
                        <div className="flex items-start gap-2 flex-1 min-w-0">
                          <span className="text-slate-900 font-bold leading-none mt-0.5">•</span>
                          <span
                            contentEditable={isCanvasEditMode}
                            suppressContentEditableWarning={true}
                            onBlur={(e) => {
                              const updated = [...currentObjectives];
                              updated[i] = e.currentTarget.innerText;
                              onUpdateSection?.({ objectives: updated });
                            }}
                            className="outline-none hover:ring-1 hover:ring-sky-400/50 rounded px-1 flex-1"
                          >
                            {renderText(obj)}
                          </span>
                        </div>
                        {isCanvasEditMode && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              const updated = currentObjectives.filter((_, idx) => idx !== i);
                              onUpdateSection?.({ objectives: updated });
                            }}
                            className="opacity-0 group-hover/objItem:opacity-100 text-rose-500 hover:text-rose-700 p-0.5 rounded cursor-pointer"
                            title="Remove objective"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    );
                  })}

                  {isCanvasEditMode && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const currentObjectives = section.objectives || [
                          "Establish a professional online presence",
                          "Present the company's services/products",
                          "Improve customer experience",
                          "Generate enquiries and leads",
                          "Provide mobile-friendly access",
                          "Build trust and credibility",
                          "Support the client's digital growth",
                        ];
                        onUpdateSection?.({ objectives: [...currentObjectives, "Accelerate digital growth and conversion"] });
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 hover:text-sky-800 pt-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Objective</span>
                    </button>
                  )}
                </div>
                <hr className="my-3 border-slate-900" />
              </DraggableCanvasItem>
            </div>

            {/* Bottom Deep Navy Section: 5-step horizontal flow (Draggable) */}
            <DraggableCanvasItem
              id="overview-process-box"
              label="5-Step Process Container"
              groupId="process"
              groupLabel="5-Step Process"
              isEditorActive={isCanvasEditMode}
              isGroupMode={isGroupMode}
              selectedId={selectedElementId}
              onSelect={setSelectedElementId}
              offset={offsets["overview-process-box"]}
              onOffsetChange={handleOffsetChange}
              onGroupNudge={handleGroupNudge}
              className="bg-[#071630] rounded-t-3xl p-6 sm:p-8 text-white mt-auto"
            >
              {/* Connected numbered circles */}
              <div className="flex items-center justify-between relative px-4 mb-6">
                <div className="absolute left-8 right-8 top-3.5 h-0.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 z-0" />
                {["01", "02", "03", "04", "05"].map((num) => (
                  <div key={num} className="relative z-10">
                    <div className="w-7 h-7 rounded-full bg-[#071630] border-2 border-cyan-400 flex items-center justify-center text-[10px] font-black text-cyan-300 shadow-md">
                      {num}
                    </div>
                  </div>
                ))}
              </div>

              {/* 5 Icons & Labels matching reference */}
              <div className="grid grid-cols-5 gap-2 text-center">
                <div>
                  <Plan3DIcon className="w-12 h-12 mx-auto drop-shadow-lg" />
                  <span className="text-xs font-bold text-white block mt-2">Plan</span>
                </div>
                <div>
                  <Design3DIcon className="w-12 h-12 mx-auto drop-shadow-lg" />
                  <span className="text-xs font-bold text-white block mt-2">Design</span>
                </div>
                <div>
                  <Develop3DIcon className="w-12 h-12 mx-auto drop-shadow-lg" />
                  <span className="text-xs font-bold text-white block mt-2">Develop</span>
                </div>
                <div>
                  <Launch3DIcon className="w-12 h-12 mx-auto drop-shadow-lg" />
                  <span className="text-xs font-bold text-white block mt-2">Launch</span>
                </div>
                <div>
                  <Test3DIcon className="w-12 h-12 mx-auto drop-shadow-lg" />
                  <span className="text-xs font-bold text-white block mt-2">Test</span>
                </div>
              </div>
            </DraggableCanvasItem>
          </div>
        )}

        {/* ─── PAGE 4: SELECTED PACKAGE & SCOPE OF WORK ─── */}
        {section.type === "web_package_scope" && (
          <div className="flex flex-col justify-between h-full relative">
            <div>
              {/* Header & Dynamic Callouts (Draggable & Inline-Editable) */}
              <DraggableCanvasItem
                id="scope-header-callouts"
                label="Package & Investment Header"
                groupId="summary"
                groupLabel="Scope Header"
                isEditorActive={isCanvasEditMode}
                isGroupMode={isGroupMode}
                selectedId={selectedElementId}
                onSelect={setSelectedElementId}
                offset={offsets["scope-header-callouts"]}
                onOffsetChange={handleOffsetChange}
                onGroupNudge={handleGroupNudge}
              >
                <h2
                  contentEditable={isCanvasEditMode}
                  suppressContentEditableWarning={true}
                  onBlur={(e) => onUpdateSection?.({ title: e.currentTarget.innerText })}
                  className="text-4xl sm:text-5xl font-black text-slate-900 leading-[1.05] tracking-tight outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1"
                  title="Click to edit title"
                >
                  Selected Package<br />&amp; Scope of Work
                </h2>
                <p className="text-xs text-slate-500 mt-2">
                  This is the dynamic CRM proposal scope page.
                </p>

                {/* Dynamic Package and Investment callout */}
                <div className="grid grid-cols-2 gap-6 my-4">
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Package:</span>
                    <div className="text-xl sm:text-2xl font-black text-[#0070f3] block tracking-tight mt-0.5">
                      <DynamicTokenChip
                        token="{{packageName}}"
                        label="CRM Package"
                        value={renderText("{{packageName}}")}
                        highlight={highlightTokens}
                      />
                    </div>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">Investment:</span>
                    <div className="text-xl sm:text-2xl font-black text-[#0070f3] block tracking-tight mt-0.5">
                      <DynamicTokenChip
                        token="{{packagePrice}}"
                        label="CRM Investment"
                        value={`AED ${renderText("{{packagePrice}}")}`}
                        highlight={highlightTokens}
                      />
                    </div>
                  </div>
                </div>
              </DraggableCanvasItem>

              {/* Exact Dark Navy Scope Table (Draggable & Row Editable) */}
              <DraggableCanvasItem
                id="scope-table"
                label="Scope Table"
                groupId="table"
                groupLabel="Scope Table"
                isEditorActive={isCanvasEditMode}
                isGroupMode={isGroupMode}
                selectedId={selectedElementId}
                onSelect={setSelectedElementId}
                offset={offsets["scope-table"]}
                onOffsetChange={handleOffsetChange}
                onGroupNudge={handleGroupNudge}
                className="rounded-xl overflow-hidden shadow-xl border border-[#071630]"
              >
                <table className="w-full text-xs text-white">
                  <thead>
                    <tr className="bg-[#071630] border-b border-slate-700">
                      <th className="py-2.5 px-4 text-center font-bold uppercase tracking-wider text-white border-r border-slate-700">
                        SCOPE
                      </th>
                      <th className="py-2.5 px-4 text-center font-bold uppercase tracking-wider text-white w-36">
                        Included
                      </th>
                      {isCanvasEditMode && <th className="py-2 px-2 w-8" />}
                    </tr>
                  </thead>
                  <tbody className="bg-[#071630] divide-y divide-slate-800">
                    {((section.packageScopeRows && section.packageScopeRows.length > 0)
                      ? section.packageScopeRows
                      : [
                          { scope: "Responsive Development", included: "✓" },
                          { scope: "Website Design", included: "✓" },
                          {
                            scope: "Number of Pages",
                            included: sampleData.packageFeatures?.length
                              ? `Up to ${sampleData.packageFeatures.length * 2} Pages`
                              : "Up to 10 Pages",
                          },
                          { scope: "Admin/CMS", included: "Yes" },
                          { scope: "Contact Form", included: "Yes" },
                          { scope: "WhatsApp Integration", included: "Yes" },
                          { scope: "Social Media Integration", included: "Yes" },
                          { scope: "Basic SEO Setup", included: "Yes" },
                          { scope: "Domain", included: "Included" },
                          { scope: "Hosting", included: "Included" },
                          { scope: "Business Email", included: "Included" },
                          { scope: "SSL", included: "Included" },
                          { scope: "Maintenance", included: "30 Days Free" },
                        ]
                    ).map((row, idx) => {
                      const currentRows = section.packageScopeRows || [
                        { scope: "Responsive Development", included: "✓" },
                        { scope: "Website Design", included: "✓" },
                        {
                          scope: "Number of Pages",
                          included: sampleData.packageFeatures?.length
                            ? `Up to ${sampleData.packageFeatures.length * 2} Pages`
                            : "Up to 10 Pages",
                        },
                        { scope: "Admin/CMS", included: "Yes" },
                        { scope: "Contact Form", included: "Yes" },
                        { scope: "WhatsApp Integration", included: "Yes" },
                        { scope: "Social Media Integration", included: "Yes" },
                        { scope: "Basic SEO Setup", included: "Yes" },
                        { scope: "Domain", included: "Included" },
                        { scope: "Hosting", included: "Included" },
                        { scope: "Business Email", included: "Included" },
                        { scope: "SSL", included: "Included" },
                        { scope: "Maintenance", included: "30 Days Free" },
                      ];
                      return (
                        <tr key={idx} className="hover:bg-[#0c224a] transition group/scopeRow">
                          <td className="py-2 px-4 text-center text-slate-100 font-medium border-r border-slate-800">
                            <span
                              contentEditable={isCanvasEditMode}
                              suppressContentEditableWarning={true}
                              onBlur={(e) => {
                                const updated = [...currentRows];
                                updated[idx] = { ...updated[idx], scope: e.currentTarget.innerText };
                                onUpdateSection?.({ packageScopeRows: updated });
                              }}
                              className="outline-none hover:ring-1 hover:ring-sky-400/50 rounded px-1"
                            >
                              {row.scope}
                            </span>
                          </td>
                          <td className="py-2 px-4 text-center text-slate-200 font-semibold font-mono">
                            <span
                              contentEditable={isCanvasEditMode}
                              suppressContentEditableWarning={true}
                              onBlur={(e) => {
                                const updated = [...currentRows];
                                updated[idx] = { ...updated[idx], included: e.currentTarget.innerText };
                                onUpdateSection?.({ packageScopeRows: updated });
                              }}
                              className="outline-none hover:ring-1 hover:ring-sky-400/50 rounded px-1"
                            >
                              {row.included}
                            </span>
                          </td>
                          {isCanvasEditMode && (
                            <td className="py-2 px-2 text-center">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const updated = currentRows.filter((_, i) => i !== idx);
                                  onUpdateSection?.({ packageScopeRows: updated });
                                }}
                                className="opacity-0 group-hover/scopeRow:opacity-100 text-rose-400 hover:text-rose-200 p-0.5 rounded cursor-pointer"
                                title="Delete row"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </td>
                          )}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                {isCanvasEditMode && (
                  <div className="bg-[#051124] p-1.5 text-center border-t border-slate-800">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        const currentRows = section.packageScopeRows || [
                          { scope: "Responsive Development", included: "✓" },
                          { scope: "Website Design", included: "✓" },
                          { scope: "Admin/CMS", included: "Yes" },
                        ];
                        onUpdateSection?.({
                          packageScopeRows: [...currentRows, { scope: "New Scope Feature", included: "Included" }],
                        });
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 hover:text-sky-200 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Scope Row</span>
                    </button>
                  </div>
                )}
              </DraggableCanvasItem>
            </div>

            {/* Bottom Pages Note (Draggable) */}
            <DraggableCanvasItem
              id="scope-footer-note"
              label="Package Footnote"
              groupId="footnote"
              groupLabel="Footnote"
              isEditorActive={isCanvasEditMode}
              isGroupMode={isGroupMode}
              selectedId={selectedElementId}
              onSelect={setSelectedElementId}
              offset={offsets["scope-footer-note"]}
              onOffsetChange={handleOffsetChange}
              onGroupNudge={handleGroupNudge}
              className="mt-4 text-[11px] text-slate-700 leading-relaxed"
            >
              <p className="font-medium text-slate-900">[CRM automatically inserts package-specific pages]</p>
              <p className="text-slate-600">
                Example: {(section.packageSpecificPages || ["Home", "About Us", "Services", "Service Details", "Contact", "Blog"]).join(", ")}
              </p>
            </DraggableCanvasItem>
          </div>
        )}

        {/* ─── PAGE 5: DEVELOPMENT & DELIVERY ROADMAP ─── */}
        {section.type === "web_development_delivery" && (
          <div className="flex flex-col justify-between h-full relative">
            <div>
              <DraggableCanvasItem
                id="delivery-header"
                label="Delivery Header"
                groupId="header"
                groupLabel="Roadmap Header"
                isEditorActive={isCanvasEditMode}
                isGroupMode={isGroupMode}
                selectedId={selectedElementId}
                onSelect={setSelectedElementId}
                offset={offsets["delivery-header"]}
                onOffsetChange={handleOffsetChange}
                onGroupNudge={handleGroupNudge}
              >
                <h2
                  contentEditable={isCanvasEditMode}
                  suppressContentEditableWarning={true}
                  onBlur={(e) => onUpdateSection?.({ title: e.currentTarget.innerText })}
                  className="text-4xl sm:text-5xl font-black text-slate-900 leading-[1.05] tracking-tight mb-6 outline-none hover:ring-1 hover:ring-sky-400/50 rounded p-1"
                  title="Click to edit title"
                >
                  Development &amp; Delivery
                </h2>
              </DraggableCanvasItem>

              {/* Phased Roadmap with Navy Bar (Draggable & Stage Editable) */}
              <DraggableCanvasItem
                id="delivery-stages"
                label="Roadmap Stages"
                groupId="stages"
                groupLabel="Roadmap Stages"
                isEditorActive={isCanvasEditMode}
                isGroupMode={isGroupMode}
                selectedId={selectedElementId}
                onSelect={setSelectedElementId}
                offset={offsets["delivery-stages"]}
                onOffsetChange={handleOffsetChange}
                onGroupNudge={handleGroupNudge}
                className="relative pl-12 space-y-4 my-2"
              >
                <div className="absolute left-6 top-2 bottom-2 w-1.5 bg-[#071630]" />

                {((section.stages && section.stages.length > 0)
                  ? section.stages
                  : [
                      {
                        id: "1",
                        stageNumber: "1",
                        title: "Requirement & Planning",
                        description: "Understanding the business, target audience and website requirements.",
                      },
                      {
                        id: "2",
                        stageNumber: "2",
                        title: "UI/UX Design",
                        description: "Creating the website structure and visual design according to the client's brand.",
                      },
                      {
                        id: "3",
                        stageNumber: "3",
                        title: "Development",
                        description: "Converting the approved design into a functional responsive website.",
                      },
                      {
                        id: "4",
                        stageNumber: "4",
                        title: "Testing",
                        description: "Testing the website across major browsers, devices and screen sizes.",
                      },
                      {
                        id: "5",
                        stageNumber: "5",
                        title: "Final Review",
                        description: "Client review and final corrections within the agreed scope.",
                      },
                      {
                        id: "6",
                        stageNumber: "6",
                        title: "Launch",
                        description: "Deployment of the completed website after final approval and payment.",
                      },
                    ]
                ).map((stage, idx) => {
                  const currentStages = section.stages || [
                    {
                      id: "1",
                      stageNumber: "1",
                      title: "Requirement & Planning",
                      description: "Understanding the business, target audience and website requirements.",
                    },
                    {
                      id: "2",
                      stageNumber: "2",
                      title: "UI/UX Design",
                      description: "Creating the website structure and visual design according to the client's brand.",
                    },
                    {
                      id: "3",
                      stageNumber: "3",
                      title: "Development",
                      description: "Converting the approved design into a functional responsive website.",
                    },
                    {
                      id: "4",
                      stageNumber: "4",
                      title: "Testing",
                      description: "Testing the website across major browsers, devices and screen sizes.",
                    },
                    {
                      id: "5",
                      stageNumber: "5",
                      title: "Final Review",
                      description: "Client review and final corrections within the agreed scope.",
                    },
                    {
                      id: "6",
                      stageNumber: "6",
                      title: "Launch",
                      description: "Deployment of the completed website after final approval and payment.",
                    },
                  ];
                  return (
                    <div key={stage.stageNumber || idx} className="relative flex items-start group/stageItem">
                      {/* Ribbon flag badge */}
                      <div className="absolute -left-12 top-0 flex items-center">
                        <div
                          contentEditable={isCanvasEditMode}
                          suppressContentEditableWarning={true}
                          onBlur={(e) => {
                            const updated = [...currentStages];
                            updated[idx] = { ...updated[idx], stageNumber: e.currentTarget.innerText };
                            onUpdateSection?.({ stages: updated });
                          }}
                          className="w-8 h-8 rounded-l-md bg-gradient-to-r from-slate-200 to-slate-300 flex items-center justify-center font-black text-slate-900 text-sm outline-none"
                        >
                          {stage.stageNumber}
                        </div>
                        <div className="w-0 h-0 border-y-8 border-y-transparent border-l-8 border-l-slate-300" />
                      </div>

                      <div className="ml-2 flex-1">
                        <div className="flex items-center justify-between">
                          <h4
                            contentEditable={isCanvasEditMode}
                            suppressContentEditableWarning={true}
                            onBlur={(e) => {
                              const updated = [...currentStages];
                              updated[idx] = { ...updated[idx], title: e.currentTarget.innerText };
                              onUpdateSection?.({ stages: updated });
                            }}
                            className="text-sm font-bold text-slate-900 leading-tight outline-none hover:ring-1 hover:ring-sky-400/50 rounded px-1"
                          >
                            {stage.title}
                          </h4>
                          {isCanvasEditMode && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                const updated = currentStages.filter((_, i) => i !== idx);
                                onUpdateSection?.({ stages: updated });
                              }}
                              className="opacity-0 group-hover/stageItem:opacity-100 text-rose-500 hover:text-rose-700 p-0.5 rounded cursor-pointer"
                              title="Delete stage"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                        <p
                          contentEditable={isCanvasEditMode}
                          suppressContentEditableWarning={true}
                          onBlur={(e) => {
                            const updated = [...currentStages];
                            updated[idx] = { ...updated[idx], description: e.currentTarget.innerText };
                            onUpdateSection?.({ stages: updated });
                          }}
                          className="text-xs text-slate-600 mt-0.5 leading-relaxed outline-none hover:ring-1 hover:ring-sky-400/50 rounded px-1"
                        >
                          {stage.description}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {isCanvasEditMode && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const currentStages = section.stages || [];
                      const nextNum = String(currentStages.length + 1);
                      onUpdateSection?.({
                        stages: [
                          ...currentStages,
                          {
                            id: `stage-${Date.now()}`,
                            stageNumber: nextNum,
                            title: `Phase ${nextNum}: New Milestone`,
                            description: "Milestone deliverable and validation within agreed roadmap scope.",
                          },
                        ],
                      });
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-600 hover:text-sky-800 pt-2 cursor-pointer ml-2"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Roadmap Stage</span>
                  </button>
                )}
              </DraggableCanvasItem>
            </div>

            {/* Estimated Timeline Section (Draggable with Dynamic Token) */}
            <DraggableCanvasItem
              id="delivery-timeline"
              label="Timeline & Conditions Box"
              groupId="footer"
              groupLabel="Timeline Box"
              isEditorActive={isCanvasEditMode}
              isGroupMode={isGroupMode}
              selectedId={selectedElementId}
              onSelect={setSelectedElementId}
              offset={offsets["delivery-timeline"]}
              onOffsetChange={handleOffsetChange}
              onGroupNudge={handleGroupNudge}
              className="mt-6 pt-4 border-t border-slate-200"
            >
              <h3 className="text-lg sm:text-xl font-bold text-[#0070f3] flex items-center gap-2">
                <span>Estimated Timeline</span>
                <DynamicTokenChip
                  token="{{expectedDeliveryDate}}"
                  label="CRM Days"
                  value={renderText("{{expectedDeliveryDate}}") || "15 - 20 Working Days"}
                  highlight={highlightTokens}
                />
              </h3>
              <p className="text-xs font-semibold text-slate-900 mt-2 mb-2">
                Working Days Timeline begins after:
              </p>
              <ul className="space-y-1 text-xs text-slate-700">
                {(section.timelineConditions || [
                  "Project confirmation",
                  "Initial payment",
                  "Required content/materials",
                  "Approvals",
                ]).map((cond, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-900 shrink-0" />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </DraggableCanvasItem>
          </div>
        )}
      </div>
    );

    if (hideControls) {
      return webContent;
    }

    return (
      <div className="flex flex-col h-full space-y-2.5">
        {/* Top Interactive Visual Editor Controls Bar */}
        <div className="flex items-center justify-between text-xs px-2 py-2 rounded-2xl bg-[#061224] border border-sky-500/30 shadow-xl flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white uppercase text-[11px] tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              {isCanvasEditMode ? "Interactive Visual Canvas" : "A4 Proposal Preview"}
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-950 text-sky-400 border border-sky-800/40 font-bold">
              Page {slideNumber} of {totalSlides}
            </span>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Visual Canvas Mode Toggle */}
            {isEditable && (
              <button
                type="button"
                onClick={() => setIsCanvasEditMode(!isCanvasEditMode)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border text-[11px] font-bold transition cursor-pointer shadow-sm ${
                  isCanvasEditMode
                    ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white border-sky-300 shadow-sky-500/40 ring-2 ring-sky-400/50"
                    : "bg-[#091830] border-[#182f54] text-slate-300 hover:text-white"
                }`}
                title="Toggle interactive drag & move positioning for elements"
              >
                <Move className="w-3.5 h-3.5 text-sky-100" />
                <span>{isCanvasEditMode ? "Exit Move Mode" : "Drag & Move Elements"}</span>
              </button>
            )}

            {/* Group Movement Mode Toggle */}
            {isEditable && isCanvasEditMode && (
              <button
                type="button"
                onClick={() => setIsGroupMode(!isGroupMode)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-[11px] font-bold transition cursor-pointer ${
                  isGroupMode
                    ? "bg-amber-500/20 border-amber-400 text-amber-300 ring-2 ring-amber-400/40 shadow-sm"
                    : "bg-[#091830] border-[#182f54] text-slate-400 hover:text-slate-200"
                }`}
                title="Toggle Group Move Mode: Dragging moves all elements in the same group together"
              >
                <Users className="w-3.5 h-3.5 text-amber-400" />
                <span>{isGroupMode ? "Group Move: ON" : "Group Move: OFF"}</span>
              </button>
            )}

            {/* Highlight Dynamic CRM Tokens Toggle */}
            <button
              type="button"
              onClick={() => setHighlightTokens(!highlightTokens)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-bold transition cursor-pointer ${
                highlightTokens
                  ? "bg-gradient-to-r from-cyan-950 to-blue-950 border-cyan-400 text-cyan-200 shadow-sm shadow-cyan-500/30 ring-1 ring-cyan-400/50"
                  : "bg-[#091830] border-[#182f54] text-slate-400 hover:text-white"
              }`}
              title="Highlight dynamic CRM database values with glowing identification badges"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>{highlightTokens ? "Tokens Identified" : "Identify Tokens"}</span>
            </button>

            {/* Add / Import Image Button */}
            {isEditable && (
              <>
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageFileUpload}
                />
                <button
                  type="button"
                  onClick={() => setIsImportModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border bg-[#091830] hover:bg-sky-950 border-[#182f54] hover:border-sky-500 text-slate-300 hover:text-sky-300 text-[11px] font-bold transition cursor-pointer"
                  title="Import and add a new image into this slide"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-sky-400" />
                  <span>+ Import Image</span>
                </button>
              </>
            )}

            {/* Reset All Moved Offsets */}
            {isEditable && section?.elementOffsets && Object.keys(section.elementOffsets).length > 0 && (
              <button
                type="button"
                onClick={handleResetAllOffsets}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border bg-rose-950/40 border-rose-800/40 text-rose-300 hover:text-white text-[11px] font-semibold transition cursor-pointer"
                title="Reset all element positions to default alignment"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Layout</span>
              </button>
            )}

            {/* Zoom Controls */}
            <div className="flex items-center bg-[#091830] border border-[#182f54] rounded-xl px-1.5 py-0.5 text-[11px] font-bold text-slate-300">
              <button
                type="button"
                onClick={() => setCanvasZoom((prev) => Math.max(70, prev - 10))}
                className="p-1 hover:text-white cursor-pointer"
                title="Zoom Out"
              >
                -
              </button>
              <span className="font-mono px-1 text-[10px] text-sky-300">{canvasZoom}%</span>
              <button
                type="button"
                onClick={() => setCanvasZoom((prev) => Math.min(130, prev + 10))}
                className="p-1 hover:text-white cursor-pointer"
                title="Zoom In"
              >
                +
              </button>
            </div>

            {/* Sample Data Toggle */}
            <button
              type="button"
              onClick={() => setUseSampleData(!useSampleData)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-bold transition cursor-pointer ${
                useSampleData
                  ? "bg-sky-500/20 border-sky-400/50 text-sky-300"
                  : "bg-[#091830] border-[#182f54] text-slate-400 hover:text-white"
              }`}
            >
              <span>{useSampleData ? "Client Data" : "Raw Tokens"}</span>
            </button>
          </div>
        </div>

        {/* ─── IMPORT IMAGE MODAL ─── */}
        {isImportModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#071630] border border-sky-500/40 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-sky-800/40 pb-3">
                <div className="flex items-center gap-2 text-white font-bold text-sm">
                  <ImageIcon className="w-4 h-4 text-sky-400" />
                  <span>Import Image to Slide Canvas</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsImportModalOpen(false)}
                  className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-300 font-semibold block mb-1.5">
                    Option 1: Upload from Computer
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      fileInputRef.current?.click();
                      setIsImportModalOpen(false);
                    }}
                    className="w-full py-3 px-4 rounded-xl border border-dashed border-sky-400/50 hover:border-sky-400 bg-sky-950/30 hover:bg-sky-950/60 text-sky-300 font-bold flex items-center justify-center gap-2 cursor-pointer transition"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Choose Image File (PNG, JPG, SVG, WebP)</span>
                  </button>
                </div>

                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-slate-700"></div>
                  <span className="flex-shrink mx-2 text-[10px] text-slate-500 uppercase font-mono">Or</span>
                  <div className="flex-grow border-t border-slate-700"></div>
                </div>

                <div>
                  <label className="text-slate-300 font-semibold block mb-1">
                    Option 2: Paste Image URL
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={importImageUrl}
                      onChange={(e) => setImportImageUrl(e.target.value)}
                      placeholder="https://... or /proposal-about-desk.jpg"
                      className="flex-1 bg-[#040e21] border border-sky-800/50 rounded-xl px-3 py-2 text-white text-xs outline-none focus:border-sky-400"
                    />
                    <button
                      type="button"
                      disabled={!importImageUrl}
                      onClick={() => handleAddCustomImage(importImageUrl)}
                      className="px-4 py-2 bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-white font-bold rounded-xl cursor-pointer"
                    >
                      Insert
                    </button>
                  </div>
                </div>

                <div className="pt-1">
                  <span className="text-[10px] text-slate-400 font-semibold block mb-1.5 uppercase">
                    Quick Stock Presets:
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddCustomImage("/proposal-about-desk.jpg")}
                      className="p-2 rounded-lg bg-[#0b1f42] hover:bg-sky-950 border border-sky-800/40 text-left text-slate-200 text-[11px] flex items-center gap-2 cursor-pointer"
                    >
                      <img src="/proposal-about-desk.jpg" className="w-8 h-8 rounded object-cover" />
                      <span className="truncate">Modern Desk</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddCustomImage("https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80")}
                      className="p-2 rounded-lg bg-[#0b1f42] hover:bg-sky-950 border border-sky-800/40 text-left text-slate-200 text-[11px] flex items-center gap-2 cursor-pointer"
                    >
                      <span className="w-8 h-8 rounded bg-sky-900 flex items-center justify-center font-bold text-xs">👥</span>
                      <span className="truncate">Creative Team</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {webContent}
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full space-y-2.5">
      {/* Top Preview Controls Bar */}
      <div className="flex items-center justify-between text-xs px-1">
        <div className="flex items-center gap-2">
          <span className="font-bold text-white uppercase text-[11px] tracking-wider">
            Live Presentation Preview
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-sky-950 text-sky-400 border border-sky-800/40">
            Slide {slideNumber} of {totalSlides}
          </span>
        </div>

        {/* Sample Data Toggle */}
        <button
          type="button"
          onClick={() => setUseSampleData(!useSampleData)}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer ${
            useSampleData
              ? "bg-sky-500/20 border-sky-400/50 text-sky-300"
              : "bg-[#091830] border-[#182f54] text-slate-400 hover:text-white"
          }`}
        >
          <Sparkles className="w-3 h-3 text-sky-400" />
          <span>{useSampleData ? "Previewing Client Data" : "Showing Raw Tokens"}</span>
        </button>
      </div>

      {/* 16:9 Aspect Ratio Slide Canvas */}
      <div className="relative w-full aspect-[16/9] min-h-[440px] rounded-2xl overflow-hidden bg-gradient-to-br from-[#051124] via-[#081836] to-[#040e1e] border border-[#162f59] shadow-2xl flex flex-col justify-between p-6 sm:p-9 text-white select-none transition-all">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 w-[50%] h-full bg-radial-gradient from-sky-500/10 via-transparent to-transparent pointer-events-none" />

        {/* Top Header Logo */}
        <div className="flex items-center justify-between border-b border-sky-500/20 pb-3 z-10 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-black tracking-wider text-white">nEXT</span>
            <span className="text-[#00a3ff] font-bold text-base">|</span>
            <span className="text-slate-300 font-bold text-[10px] sm:text-xs tracking-widest uppercase">
              befirst
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-800/40 text-cyan-300">
              {renderText(section.badgeText || categoryName)}
            </span>
            <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
              #{sampleData.proposalNumber}
            </span>
          </div>
        </div>

        {/* ─── SLIDE BODY BY SECTION TYPE ─── */}
        <div className="my-auto z-10 w-full py-2">
          {/* COVER */}
          {section.type === "cover" && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-8 space-y-2.5">
                <h1 className="font-black uppercase tracking-tight leading-tight">
                  <span className="block text-xs sm:text-sm font-extrabold tracking-[0.25em] text-sky-400 mb-1">
                    {section.overline || "A DIVISION OF"}
                  </span>
                  <span className="block text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-black text-white whitespace-nowrap">
                    {section.brandName || "BEFIRST MEDIA PRODUCTIONS"}
                  </span>
                </h1>
                <div className="pt-1">
                  <span className="text-xs sm:text-base italic font-semibold text-sky-400/90 block">
                    — {renderText(section.tagline || section.title)}
                  </span>
                </div>
              </div>

              <div className="md:col-span-4 flex justify-center">
                <div className="w-full max-w-[280px] aspect-[4/3] bg-gradient-to-br from-[#0c244d] to-[#051329] rounded-2xl border border-sky-400/40 p-4 shadow-xl flex flex-col justify-between text-center">
                  <span className="text-[9px] font-mono text-sky-300 uppercase font-bold tracking-widest">
                    {renderText(section.badgeText || "PROPOSAL SPECIFICATION")}
                  </span>
                  <div className="py-2 space-y-1">
                    <span className="inline-block px-2.5 py-0.5 bg-sky-500/20 rounded-full border border-sky-400/30 text-[9px] font-bold text-sky-300 uppercase">
                      {renderText("{{packageName}}")}
                    </span>
                    <h4 className="text-xs sm:text-sm font-black text-white truncate">
                      {renderText("{{companyName}}")}
                    </h4>
                  </div>
                  <div className="bg-[#040e21] rounded-lg p-1.5 flex justify-between text-[9px]">
                    <span className="text-slate-400">Total Investment:</span>
                    <span className="font-mono font-bold text-sky-400">
                      {renderText("{{grandTotal}}")}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* EXECUTIVE SUMMARY */}
          {section.type === "executive_summary" && (
            <div className="space-y-4 max-w-3xl mx-auto w-full">
              <div className="text-center space-y-1">
                <h2 className="text-xl sm:text-2xl font-black uppercase text-sky-400 tracking-tight">
                  {renderText(section.title)}
                </h2>
                <p className="text-[11px] sm:text-xs text-slate-300 font-medium">
                  {renderText(section.subtitle)}
                </p>
              </div>

              {section.description && (
                <div className="bg-[#0b1f42]/70 border border-sky-500/30 rounded-xl p-3.5 text-xs text-slate-200 leading-relaxed text-center">
                  {renderText(section.description)}
                </div>
              )}

              {section.objectives && section.objectives.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  {section.objectives.map((obj, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-2 rounded-lg bg-[#071733] border border-sky-800/40 text-xs text-slate-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span className="truncate">{renderText(obj)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* PACKAGE SPECIFICATION & INCLUDED FEATURES (DYNAMIC FROM DB) */}
          {section.type === "package_specification" && (
            <div className="space-y-3 max-w-4xl mx-auto w-full">
              <div className="text-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-sky-950/80 border border-sky-400/40 text-[10px] font-mono font-bold text-sky-300 uppercase tracking-wider mb-1">
                  <Package className="w-3 h-3 text-sky-400" />
                  <span>{section.packageBadgeText || "PRIMARY CONTRACTED PACKAGE"}</span>
                </div>
                <h2 className="text-lg sm:text-2xl font-black uppercase text-white tracking-tight">
                  {renderText(section.title || "PACKAGE SPECIFICATION & INCLUSIONS")}
                </h2>
                <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              </div>

              {/* Package Hero Bar */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-[#0b244d] via-[#091e42] to-[#06152f] border border-sky-400/40 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-lg font-black text-white uppercase tracking-wide">
                      {renderText("{{packageName}}")}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 border border-sky-400/30 text-[9px] font-mono font-bold uppercase">
                      {renderText("{{packageBillingType}}")}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-300">
                    {section.packageHighlight || "Enterprise Grade Solution Architecture & Implementation"}
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0 bg-[#040e21]/80 px-4 py-2 rounded-xl border border-sky-500/30">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block">
                    Core Package Price
                  </span>
                  <span className="text-xl sm:text-2xl font-black font-mono text-sky-300">
                    {renderText("{{packagePrice}}")}
                  </span>
                </div>
              </div>

              {/* Dynamic Feature Inclusions Grid */}
              {section.showPackageFeatures !== false && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between px-1">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                      Included Scope &amp; Deliverable Points ({((sampleData.packageFeatures && sampleData.packageFeatures.length > 0) ? sampleData.packageFeatures.length : 6)} Items)
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>100% Contracted Scope</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                    {((sampleData.packageFeatures && sampleData.packageFeatures.length > 0)
                      ? sampleData.packageFeatures
                      : [
                          "Responsive Multi-Device UI/UX Architecture",
                          "High-Performance Frontend & Edge Delivery",
                          "Lead Capture System & Form Notification Bot",
                          "SSL Security Certificate & Encryption",
                          "Custom Admin Management Panel",
                          "30 Days Complimentary Technical Support",
                        ]
                    ).map((feat, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2.5 p-2 rounded-xl bg-[#081b3b]/90 border border-sky-500/20 text-xs text-slate-200 hover:border-sky-400/40 transition"
                      >
                        <div className="w-4 h-4 rounded-md bg-sky-500/20 border border-sky-400/40 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-sky-400 font-bold" />
                        </div>
                        <span className="font-medium text-[11px] leading-snug line-clamp-2">
                          {renderText(feat)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SCOPE MATRIX */}
          {section.type === "scope_matrix" && (
            <div className="space-y-3 max-w-3xl mx-auto w-full">
              <div className="text-center">
                <h2 className="text-lg sm:text-2xl font-black uppercase text-sky-400 tracking-tight">
                  {renderText(section.title)}
                </h2>
                <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              </div>

              <div className="overflow-hidden rounded-xl border border-sky-500/40 shadow-xl bg-[#0a1b38]">
                <div className="grid grid-cols-12 bg-gradient-to-r from-[#0c2854] to-[#071b3b] p-2.5 text-[11px] font-black text-sky-300 border-b border-sky-500/30 uppercase tracking-wider">
                  <div className="col-span-8">DELIVERABLE SPECIFICATION</div>
                  <div className="col-span-4 text-center">STATUS</div>
                </div>
                <div className="divide-y divide-sky-500/15 text-xs max-h-48 overflow-y-auto">
                  {(section.scopeRows || []).map((row, i) => (
                    <div key={i} className="grid grid-cols-12 p-2 px-3 items-center">
                      <div className="col-span-8 font-medium text-slate-200 truncate">
                        {renderText(row.deliverable)}
                      </div>
                      <div className="col-span-4 text-center font-bold text-sky-400">
                        {renderText(row.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* DELIVERABLES GRID */}
          {section.type === "deliverables_grid" && (
            <div className="space-y-3 max-w-3xl mx-auto w-full">
              <div className="text-center">
                <h2 className="text-lg sm:text-2xl font-black uppercase text-sky-400 tracking-tight">
                  {renderText(section.title)}
                </h2>
                <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(section.deliverableItems || []).slice(0, 6).map((item, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-[#091d3d] border border-sky-500/30">
                    <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                      <span>{renderText(item.title)}</span>
                    </h5>
                    {item.description && (
                      <p className="text-[10px] text-slate-300 mt-1 line-clamp-2">
                        {renderText(item.description)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* METHODOLOGY */}
          {section.type === "methodology" && (
            <div className="space-y-3 max-w-3xl mx-auto w-full text-center">
              <div>
                <h2 className="text-lg sm:text-2xl font-black uppercase text-sky-400 tracking-tight">
                  {renderText(section.title)}
                </h2>
                <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-2">
                {(section.stages || []).slice(0, 5).map((st, i) => (
                  <div key={i} className="p-2.5 rounded-xl bg-[#081c3d] border border-sky-500/30 text-center space-y-1">
                    <span className="text-[10px] font-mono font-bold text-sky-400 block">
                      {st.stageNumber}
                    </span>
                    <h5 className="text-xs font-bold text-white truncate">{renderText(st.title)}</h5>
                    <p className="text-[9px] text-slate-300 line-clamp-2">{renderText(st.description)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TECH STACK */}
          {section.type === "tech_stack" && (
            <div className="space-y-3 max-w-3xl mx-auto w-full">
              <div className="text-center">
                <h2 className="text-lg sm:text-2xl font-black uppercase text-sky-400 tracking-tight">
                  {renderText(section.title)}
                </h2>
                <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-xl bg-[#081e42] border border-sky-500/30 space-y-1.5">
                  <span className="text-[11px] font-bold text-sky-300 block uppercase">
                    Core Technologies
                  </span>
                  {(section.technologies || []).map((t, i) => (
                    <div key={i} className="text-xs text-slate-200 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                      <span className="truncate">{renderText(t)}</span>
                    </div>
                  ))}
                </div>

                <div className="p-3 rounded-xl bg-[#081e42] border border-sky-500/30 space-y-1.5">
                  <span className="text-[11px] font-bold text-sky-300 block uppercase">
                    Cloud &amp; Infrastructure
                  </span>
                  {(section.infrastructureItems || []).map((t, i) => (
                    <div key={i} className="text-xs text-slate-200 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span className="truncate">{renderText(t)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* CUSTOM ADD-ONS BREAKDOWN (DYNAMIC DB) */}
          {section.type === "addons_breakdown" && (
            <div className="space-y-3.5 max-w-4xl mx-auto w-full">
              <div className="text-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-400/40 text-[10px] font-mono font-bold text-cyan-300 uppercase tracking-wider mb-1">
                  <Puzzle className="w-3 h-3 text-cyan-400" />
                  <span>CUSTOM MODULE ADD-ONS</span>
                </div>
                <h2 className="text-lg sm:text-2xl font-black uppercase text-white tracking-tight">
                  {renderText(section.title || "CUSTOM ADD-ONS & ENHANCEMENTS")}
                </h2>
                <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              </div>

              {sampleData.selectedAddons && sampleData.selectedAddons.length > 0 ? (
                section.addonsTableStyle === "table" ? (
                  <div className="overflow-hidden rounded-xl border border-cyan-500/40 shadow-xl bg-[#0a1b38]">
                    <div className="grid grid-cols-12 bg-gradient-to-r from-[#0c2e5a] to-[#071c3b] p-2.5 text-[11px] font-black text-cyan-300 border-b border-cyan-500/30 uppercase tracking-wider">
                      <div className="col-span-7">ADD-ON MODULE NAME</div>
                      <div className="col-span-2 text-center">QTY</div>
                      <div className="col-span-3 text-right">UNIT PRICE</div>
                    </div>
                    <div className="divide-y divide-cyan-500/15 text-xs max-h-48 overflow-y-auto">
                      {sampleData.selectedAddons.map((addon, i) => (
                        <div key={i} className="grid grid-cols-12 p-2 px-3 items-center">
                          <div className="col-span-7 font-semibold text-slate-200 truncate flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                            <span>{renderText(addon.name)}</span>
                          </div>
                          <div className="col-span-2 text-center text-slate-300 font-mono">
                            {addon.quantity || 1}
                          </div>
                          <div className="col-span-3 text-right font-mono font-bold text-cyan-300">
                            AED {(Number(addon.price) || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-2.5 bg-[#06142a] border-t border-cyan-500/30 flex justify-between items-center text-xs px-4">
                      <span className="font-bold text-slate-300">Total Add-on Enhancements:</span>
                      <span className="font-mono font-black text-cyan-300 text-sm">
                        {renderText("{{addonsTotal}}")}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-48 overflow-y-auto">
                      {sampleData.selectedAddons.map((addon, i) => (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-gradient-to-br from-[#0a2247] to-[#071733] border border-cyan-500/30 flex items-center justify-between gap-3 shadow-md"
                        >
                          <div className="space-y-0.5 truncate">
                            <span className="text-[9px] font-mono font-bold text-cyan-400 uppercase tracking-wider block">
                              OPTIONAL MODULE #{i + 1}
                            </span>
                            <h5 className="text-xs font-bold text-white truncate">{renderText(addon.name)}</h5>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-xs font-black font-mono text-cyan-300 block">
                              AED {(Number(addon.price) || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </span>
                            <span className="text-[9px] text-slate-400">Qty: {addon.quantity || 1}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-2.5 rounded-xl bg-[#040e21] border border-cyan-500/30 flex justify-between items-center text-xs px-4">
                      <span className="font-bold text-slate-300">Total Add-ons Investment:</span>
                      <span className="font-mono font-black text-cyan-300 text-sm">
                        {renderText("{{addonsTotal}}")}
                      </span>
                    </div>
                  </div>
                )
              ) : (
                <div className="p-6 rounded-2xl bg-[#071733] border border-cyan-500/20 text-center space-y-2 max-w-xl mx-auto my-auto">
                  <div className="w-9 h-9 rounded-full bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center mx-auto text-cyan-300">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                    Core Package Inclusions Only
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {renderText(section.emptyAddonsMessage || "No additional add-ons selected. All essential capabilities are fully bundled within {{packageName}}.")}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* COMMERCIALS & INVESTMENT BREAKDOWN */}
          {section.type === "pricing_commercials" && (
            <div className="space-y-3.5 max-w-4xl mx-auto w-full">
              <div className="text-center">
                <h2 className="text-lg sm:text-2xl font-black uppercase text-sky-400 tracking-tight">
                  {renderText(section.title)}
                </h2>
                <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
                {/* Left: Financial Breakdown Card */}
                <div className="sm:col-span-6 bg-gradient-to-br from-[#0c254e] via-[#091e42] to-[#06142e] rounded-2xl p-4 border border-sky-400/50 shadow-xl flex flex-col justify-between space-y-2.5">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-sky-300 uppercase tracking-widest block mb-1">
                      COMMERCIAL BREAKDOWN
                    </span>
                    <div className="flex justify-between items-center text-xs py-1 border-b border-sky-500/20">
                      <span className="text-slate-200">Base Package ({renderText("{{packageName}}")}):</span>
                      <strong className="text-white font-mono">{renderText("{{packagePrice}}")}</strong>
                    </div>

                    {section.showAddonsBreakdown !== false && sampleData.selectedAddons && sampleData.selectedAddons.length > 0 && (
                      <div className="flex justify-between items-center text-xs py-1 border-b border-sky-500/20 text-cyan-300">
                        <span>Selected Add-ons ({sampleData.selectedAddons.length}):</span>
                        <strong className="font-mono">+{renderText("{{addonsTotal}}")}</strong>
                      </div>
                    )}

                    <div className="flex justify-between items-center text-xs py-1 border-b border-sky-500/20">
                      <span className="text-slate-300">Subtotal (Excl. VAT):</span>
                      <strong className="text-slate-100 font-mono">{renderText("{{subTotal}}")}</strong>
                    </div>

                    <div className="flex justify-between items-center text-xs py-1 border-b border-sky-500/20">
                      <span className="text-slate-300">UAE VAT (5%):</span>
                      <strong className="text-slate-100 font-mono">{renderText("{{vatAmount}}")}</strong>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#040e21] border border-sky-400/40 text-center">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                      TOTAL INVESTMENT (INC. VAT)
                    </span>
                    <span className="text-2xl sm:text-3xl font-black font-mono text-sky-300 block my-0.5">
                      {section.pricingMode === "custom" && section.customPriceAmount
                        ? `AED ${section.customPriceAmount.toLocaleString()}`
                        : renderText("{{grandTotal}}")}
                    </span>
                  </div>
                </div>

                {/* Right: Payment Milestones & Commercial Terms */}
                <div className="sm:col-span-6 flex flex-col justify-between space-y-2">
                  <div className="space-y-1.5 text-xs">
                    <span className="text-[10px] font-mono font-bold text-sky-400 uppercase tracking-wider block">
                      COMMERCIAL PAYMENT SCHEDULE
                    </span>
                    <div className="p-2 rounded-xl bg-[#071733] border border-sky-800/40 flex justify-between items-center">
                      <span className="text-slate-300 font-semibold">50% Project Mobilisation:</span>
                      <strong className="text-sky-300 font-mono">{renderText("{{milestone50}}")}</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-[#071733] border border-sky-800/40 flex justify-between items-center">
                      <span className="text-slate-300 font-semibold">30% Prototype Review:</span>
                      <strong className="text-sky-300 font-mono">{renderText("{{milestone30}}")}</strong>
                    </div>
                    <div className="p-2 rounded-xl bg-[#071733] border border-sky-800/40 flex justify-between items-center">
                      <span className="text-slate-300 font-semibold">20% Final Handover &amp; Live:</span>
                      <strong className="text-sky-300 font-mono">{renderText("{{milestone20}}")}</strong>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-[#051124] border border-sky-500/20 text-[10px] text-slate-300 leading-relaxed">
                    <span className="text-sky-400 font-bold block mb-0.5">Commercial Terms:</span>
                    {renderText(section.commercialNotes || "Includes 30 days post-launch technical warranty. Deliverables handed over upon full settlement.")}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SIGNATURES */}
          {section.type === "signatures" && (
            <div className="space-y-4 max-w-2xl mx-auto w-full text-center">
              <div>
                <h2 className="text-lg sm:text-2xl font-black uppercase text-sky-400 tracking-tight">
                  {renderText(section.title)}
                </h2>
                <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              </div>

              <div className="bg-slate-50 text-slate-900 rounded-xl p-4 shadow-xl space-y-3">
                <p className="text-[10px] text-slate-600 italic">
                  {renderText(section.signatureTerms || "Mutual execution of proposal specification.")}
                </p>

                <div className="grid grid-cols-2 gap-6 text-[11px] font-bold text-slate-800 pt-2 border-t border-slate-200">
                  <div className="text-left space-y-1">
                    <span className="text-[10px] text-slate-500 block uppercase">Agency Representative</span>
                    <span className="block truncate">{renderText(section.authorisedRepresentative || "Next Media")}</span>
                    <div className="pt-2 border-b border-slate-400">Signature: </div>
                  </div>
                  <div className="text-left space-y-1">
                    <span className="text-[10px] text-slate-500 block uppercase">Client Authorisation</span>
                    <span className="block truncate">{renderText("{{clientName}}")}</span>
                    <div className="pt-2 border-b border-slate-400">Signature: </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CUSTOM CONTENT */}
          {section.type === "custom_content" && (
            <div className="space-y-3 max-w-3xl mx-auto w-full">
              <div className="text-center">
                <h2 className="text-lg sm:text-2xl font-black uppercase text-sky-400 tracking-tight">
                  {renderText(section.title)}
                </h2>
                <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              </div>

              <div className="p-4 rounded-xl bg-[#091e42] border border-sky-500/30 text-xs text-slate-200 leading-relaxed">
                {renderText(section.customBody)}
              </div>

              {section.calloutText && (
                <div className="p-2.5 rounded-lg bg-sky-950/80 border border-sky-400/50 text-sky-300 font-bold text-xs text-center">
                  {renderText(section.calloutText)}
                </div>
              )}
            </div>
          )}

          {/* FALLBACK FOR OTHER SECTION TYPES (SUPPORT / SECURITY) */}
          {(section.type === "support_sla" || section.type === "security_terms") && (
            <div className="space-y-3 max-w-3xl mx-auto w-full text-center">
              <h2 className="text-lg sm:text-2xl font-black uppercase text-sky-400 tracking-tight">
                {renderText(section.title)}
              </h2>
              <p className="text-[11px] text-slate-300">{renderText(section.subtitle)}</p>
              <div className="p-4 rounded-xl bg-[#081e42] border border-sky-500/30 text-xs text-slate-200 text-left space-y-1.5">
                {(section.supportInclusions || section.securityPoints || []).map((pt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                    <span>{renderText(pt)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Footer */}
        <div className="flex items-center justify-between border-t border-[#132c54] pt-2 text-[10px] text-slate-400 font-semibold z-10 shrink-0">
          <span>Client: {renderText("{{companyName}}")}</span>
          <span>www.nextmedia.ae</span>
        </div>
      </div>
    </div>
  );
}
